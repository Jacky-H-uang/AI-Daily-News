# 亚马逊发布首个开放权重前沿模型 Ergo

- **分类**：新闻 / 开源模型、代码智能体、AI 芯片
- **机构**：亚马逊（Amazon Frontier Model Research）
- **发布日期**：2026-12-01
- **收录日期**：2026-12-02
- **原文链接**：https://www.geekwire.com/2026/amazon-shifts-ai-strategy-with-new-open-weights-ergo-model-and-faster-trainium3sr-system/
- **配图**：![亚马逊 Ergo 开放权重模型示意图](images/amazon-ergo.webp)
- **图片来源**：示意图

## 核心结论

2026 年 12 月 1 日，亚马逊在 AWS re:Invent 上发布 Ergo——这是亚马逊首个开放权重前沿模型，由新成立的 Frontier Model Research（FMR）团队打造，面向代码智能体和多步复杂任务。模型为 1.1T 参数的稀疏 MoE，每 token 激活 55B，上下文 1M tokens，权重已上 Hugging Face（Amazon-FMR/Ergo），可商用，vLLM 与 SGLang 首日即支持。同场发布的还有 Trainium3SR 推理系统，亚马逊称其运行 Ergo 比现有 Trainium3 快约 5 倍，Ergo Turbo 输出可达 2,200 tokens/秒。亚马逊同时宣称 Ergo 在其报告的 7 项代码基准上居美国开放权重模型首位，并在内部评测中比 Moonshot 的 Kimi K3.1 Pro 快 50%、成本低 10%——这些成绩均为亚马逊自述，第三方独立评测尚未出炉。这是亚马逊放弃与 OpenAI、Anthropic 正面拼前沿闭源模型、转而“送模型、卖速度”的战略转向。

## 1.1T 参数、每 token 只激活 55B：为长程智能体设计的 MoE

Ergo 的架构围绕“长程、多步、能验证结果的任务”设计：1.1T 总参数的稀疏 MoE，每 token 只激活 55B（256 个路由专家中取 8 个，另加 1 个共享专家），上下文 1M tokens，最大输出 128K tokens，知识截止 2026 年 6 月。模型只接受文本输入、输出文本，推理前总会先进行推理（reasoning），推理强度可调，支持工具调用、结构化输出与提示缓存。权重以 MXFP4、MXFP8 与 BF16 三种精度发布，配套容器可通过 vLLM、SGLang 运行，也可经 SageMaker 定制部署。许可方面需要注意：Ergo 是“开放权重”（open-weights）而非开源模型，遵循亚马逊自有的 Ergo Open-Weights License，允许下载、修改并用于商业产品，但许可条款与 Apache 2.0 等开源许可不同。

## Trainium3SR：把整模型塞进 SRAM，换 5 倍速度

与模型同步登场的是 Trainium3SR 推理系统：Trainium3 芯片负责读提示词，新芯片负责写答案，整模型驻留在片上 SRAM 中，省去反复访问外部显存的等待。亚马逊称这套系统运行 Ergo 比现有 Trainium3 快约 5 倍：Trainium3 单独运行 Ergo 超过 400 tokens/秒，组合系统（即 Ergo Turbo）可达 2,200 tokens/秒。Trainium3SR 目前为有限预览，未来几个月逐步放量，亚马逊还计划把更多 Bedrock 模型调优到这套系统上。需要提醒的是，2,200 tokens/秒是亚马逊在自家硬件上的自报数字，Ergo 在通用 GPU 上也能跑，但亚马逊承认达不到这个速度。Bedrock 上的定价为输入 $1/百万 tokens、输出 $3/百万 tokens（缓存输入 $0.03/百万 tokens），亚马逊称这不是限时 introductory 定价。

## 7 项代码基准“美国第一”：自报口径与内部测试

亚马逊宣称 Ergo 在其报告的 7 项代码基准上全部居美国开放权重模型首位，在全部开放权重模型中排第一或第二；同时更强调自家私有测试——取自亚马逊内部工程问题（卫星系统、Zoox 无人车、AWS、Prime Video），模型训练时从未见过这些题目。在内部评测中，亚马逊称 Ergo 超过所有测试过的开放权重模型，超过上一代 OpenAI 与 Anthropic 的闭源模型，但仍落后于它们最新一代；与 Moonshot Kimi K3.1 Pro 相比，任务完成快 50%、成本低 10%。AWS 首席 AI 与技术官 Matt Wood 还公开批评“刷榜”（bench maxing）现象，称亚马逊“不需要在所有公开基准上拿第一”。这些成绩全部来自亚马逊单方面披露，基准清单与内部测试细节均未公开，引用时必须标注为厂商自述。

## 从 Nova 到 Ergo：亚马逊换了一套打法

Ergo 的发布标志着亚马逊模型战略的转向：过去的自研 Nova 系列试图与 OpenAI、Anthropic、谷歌正面竞争前沿模型，如今 Wood 明确表示 Nova“不再是前沿模型”，但仍有数万用户、会继续提供；而 Ergo 来自 11 个月前启动的新管线，模型与芯片团队同属高级副总裁 Peter DeSantis 管辖，“模型与芯片协同设计是降成本、提速度的关键”。Wood 的另一个说法点出了市场空白：“今天并没有一个有竞争力的、美国本土的开放权重模型，而我们认为应该有一个。”背景是：高段开放权重模型多由中国实验室（Moonshot、DeepSeek）主导，美国商务部已在研究把中国 AI 实验室列入实体清单。同一天，英伟达也在 GTC Washington 宣布了 Nemotron 4 开源模型家族，Meta 则在 8 月以 Muse Glimmer 回归开放权重——美国大厂正在集体补位这一赛道。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 1 日，亚马逊在 AWS re:Invent 发布开放权重模型 Ergo（1.1T 参数、每 token 激活 55B、1M 上下文），权重已上 Hugging Face，可商用，vLLM/SGLang 首日支持；同步发布 Trainium3SR 推理系统，Bedrock 定价输入 $1/百万 tokens、输出 $3/百万 tokens。
- **为什么值得追踪**：这是亚马逊首次拿出真正的前沿级开放权重模型，且“模型+芯片”捆绑是它区别于所有对手的打法——模型免费，速度收费。如果 Trainium3SR 的速度优势在真实部署中成立，亚马逊就能把推理成本与延迟变成护城河；同时它填补了美国本土高段开放权重模型的空白，对主权、合规敏感的客户尤其有吸引力。
- **事实 vs 传闻/待验证**：发布日期与场合、参数规模、上下文长度、Hugging Face 上线、vLLM/SGLang 支持、Bedrock 定价、Trainium3SR 有限预览，均出自亚马逊官方发布与 GeekWire 现场报道，可核实。“7 项代码基准美国第一”“比 Kimi K3.1 Pro 快 50%、成本低 10%”“比 Trainium3 快约 5 倍、Ergo Turbo 2,200 tokens/秒”均为亚马逊自述，基准清单与内部测试未公开，第三方独立评测尚未出炉。Ergo 是开放权重而非开源，许可为亚马逊自有许可，不要写成开源模型。
- **后续值得更新的证据**：第三方在公开基准与真实代码任务上的独立复现；社区在自有硬件（非 Trainium）上的实测速度与成本；Trainium3SR 有限预览扩大后的实际可用性与定价；Ergo 后续版本与亚马逊承诺的“明年 re:Invent 前更多发布”。
