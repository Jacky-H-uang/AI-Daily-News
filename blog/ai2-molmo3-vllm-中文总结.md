# Ai2《把分割与无文本指向塞进 vLLM》：Molmo 3 的注意力指向头与一堆 side-channel hack

- **分类**：博客 / 视觉语言模型、视觉 grounding、推理基础设施
- **机构/作者**：Allen Institute for AI（Ai2，Christopher Clark）
- **发布日期**：2026-12-17
- **收录日期**：2026-12-19
- **原文链接**：https://huggingface.co/blog/allenai/molmo3-vllm
- **配图**：![Molmo 3 如何指向一个位置](images/ai2-molmo3-vllm.webp)
- **图片来源**：Ai2 原文图（Molmo 3 指向机制示意图）

## 核心结论

Molmo 3 不用文本写坐标（不生成「x=64.2, y=45.2」），而是用注意力式指向头与分割头直接在图像特征上选点、画 mask——架构上更优（MolmoPoint 已证明性能与学习效率都更好），但 vLLM 的流水线根本没为这种模型留位置。Ai2 的 Christopher Clark 记录了把 Molmo 3 移植进 vLLM 的全过程：一串 side-channel hack（假 token 夹带 location ID、超宽张量夹带 ViT 特征、模型字段夹带状态、借 vLLM-Omni 的 per-request 状态字典），最终以插件形式（allenai/molmo3-vllm，无需 fork）跑通，代价是 prefix caching、流水线并行、投机解码、beam search 与 FULL 编译模式全部不支持。文章结尾的反思比工程细节更值得读：基础设施对某类模型的过度优化，会反过来锁死研究者愿意考虑的模型形态——「infrastructure lock-in」。

## Molmo 3 的指向与分割：三级图像 key + 四个 grounding token

模型本体是标准 VLM（语言模型 + ViT + connector）：ViT 对每个 14×14 patch 出特征，connector 池化成覆盖 28×28 的视觉 token。指向机制建三级图像 key：patch key（每个视觉 token 的最终隐状态，28×28 区域）、subpatch key（池化前的 ViT 特征，14×14）、location key（每个 subpatch 内 16 个 3.5×3.5 区域）。词表里加四个 grounding token：指向用 `<|PATCH|>`、`<|SUBPATCH|>`、`<|LOCATION|>`，分割用 `<|MASK|>`。模型由粗到细依次发出三个指向 token，每步用该 token 的最终隐状态构造 query、与对应粒度 key 做点积注意力，选最高分 key 的索引（location ID）；后处理把 ID 换回图像坐标。分割则先发 `<|PATCH|>` 给粗锚点、再发 `<|MASK|>` 激活 mask 头，用三级 query 对同一组 key 打分求和成 mask，再缩放回原图尺寸。细节还包括用 RoPE 标记与上一个点的相对距离、以及指向何时停止/继续的特殊处理。

## 为什么难塞：vLLM 的六步流水线处处缺箭头

vLLM 处理请求是固定六步：pre_process（分词+聊天模板）→ embed_multimodal（ViT+connector）→ embed_input_ids（拼文本与视觉 embedding）→ forward（LLM 前向，KV cache）→ compute_logits → post_process（反分词出文本）。普通 VLM 没问题，但 Molmo 3 的头只多了几个参数，却让步骤间多出一堆依赖：pre_process 要保存每张图的位置映射（哪些 ViT patch 池化成哪个视觉 token、每个 patch 的像素坐标、原图尺寸）供 post_process 解码，还要把输入 grounding token 的 location ID 送到 embedding 阶段；embed_multimodal 必须把 ViT 特征往后传（建 key 与嵌 location ID 都要用）；forward 要跨解码步追踪 grounding 状态（上一步是不是 `<|PATCH|>`、选了哪个 ID），compute_logits 也要读这个状态来保证 token 顺序合法；post_process 要位置映射与原图尺寸。在普通 PyTorch Module 里这些都不难，难在 vLLM 的规整结构。

## side-channel 全家桶：假 token、超宽张量、模型字段、vLLM-Omni

逐个拆解 hack：输入 location ID 夹带进 token 序列——往 tokenizer 里加模型永不使用的假 token，如 `<|PATCH_591|>` 表示 location ID 为 591 的 `<|PATCH|>`，pre_process 改写查询、embed_input_ids 再拆回；客户端可用这种扩展 token 格式续对话，也可直接发 JSON grounding 对象由预处理器 token 化。位置映射与原图尺寸经 embed_multimodal 的任意 kwargs 传入，再靠「超宽张量」往后夹带：vLLM 以为 embed_multimodal 返回模型 embedding 宽度的张量，其实从不校验宽度、且只传给自家 embed_input_ids，于是每行塞入图像 embedding、池化前的 ViT 特征、以及重复的位置映射与图尺寸（bf16 只能精确表示 256 以内整数，整数拆成 256 进制数位逐个存）；这招与 vLLM 的图像缓存天然兼容。embed_input_ids 到 forward 之间没 hack 可用了（输出 embedding 写入预留内存、宽度必须正确），只能把数据塞进模型的一个字段、forward 紧接着取走——靠的是 vLLM 每步都先调 embed_input_ids 再调 forward。forward 的跨步状态（多请求混合 prefill/decode、顺序不定、还可能被抢占重启）靠 vLLM-Omni 的 per-request 状态字典解决；大张量默认卸载 CPU（每个 grounding token 只读几行、很便宜），也可放进独立 KV cache 组（MOLMO3_GROUNDING_STORE=kv）留在 GPU 并计入显存账。输出侧同样借 vLLM-Omni 的 OmniOutput.multimodal_outputs 把 location ID 与 mask 带到 post_process，后者解码坐标、缩放并阈值化软 mask、压成 RLE 返回。抢占重启时 vLLM 会重跑 prefill，所以每个请求的 location ID 还要留档以便重建 embedding。compute_logits 则读模型字段里上一个 grounding token、mask 掉非法后续 token。

## 限制、编码复盘与基础设施锁定

限制清单很实在：FULL 与 FULL_AND_PIECEWISE 编译模式不支持（显存预分配与 grounding 头难以兼容），prefix caching、流水线并行、投机解码、beam search 均不支持；压力测试中还顺带发现一个 vLLM 核心 bug（图像 token 可能被错误切分喂进 forward，对双向注意力图像模型是小退化、对他们是致命破坏）。编码复盘部分作者很坦白：代码几乎全由 Claude Opus 5.1 到 5.4 写、自己几乎没手写，但 Agent 有两个毛病——动不动断言某事不可能，要他提示去看其他模型怎么实现才发现已有解法；先找到一个凑合的方案就一直打补丁（输入 location ID 与 embed 侧信道都长时间耗在模型字段方案上），不够主动跳出框。结尾的 infrastructure lock-in 反思：基础设施为某类模型高度优化、API 求简，假设自然堆积且常常划算；但研究者会感受到压力——能干净塞进现有生态本身成了项目的资产，要部署/被广泛采用的项目压力更大。这不是对 vLLM 的批评（它支持的架构已经很广，Molmo 3 能以插件而非 fork 形式落地就是证明），而是提醒社区别过度押注短期可部署性、维护者尽量保留模型 API 的灵活性，免得滑向一个「非常好的局部最优」。

## 事实 vs 传闻/待验证

- **发生了什么**：Ai2 12 月 17 日在 Hugging Face 博客发表 Molmo 3 移植 vLLM 的工程复盘，插件 allenai/molmo3-vllm 开源，指向/分割头以 side-channel 方式接入 vLLM-Omni。
- **为什么值得追踪**：对做多模态/分割的人，这是「非标准输出头（点、mask）如何进主流推理引擎」的完整实战记录；对做 Agent 编程的人，作者对编码 Agent 两个失败模式的自述很有参考；infrastructure lock-in 一节是少见的、来自一线研究者的生态批评。
- **事实 vs 传闻/待验证**：这是工程报告而非基准报告——文中没有吞吐/延迟/精度/显存数字，也没有与 Transformers 路径的对照，宣称的是结构性的「塞得进去且流水线不崩」；多项 vLLM 优化不支持意味着生产性能代价未量化；插件对 vLLM 版本的兼容范围以仓库说明为准。
- **后续值得更新的证据**：vLLM 上游是否吸收这类 grounding 头的原生支持（或通用的 per-request 状态/非文本输出 API）；插件的性能数字与限制清单的缩减；其他带特殊输出头的 VLM 是否复用这套 side-channel 模式。
