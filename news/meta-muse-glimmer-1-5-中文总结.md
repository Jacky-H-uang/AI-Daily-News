# Meta 开源 Muse Glimmer 1.5：30B 本地智能体模型 Apache 2.0，单卡跑满 1M 上下文

- **分类**：新闻 / 开源模型、本地智能体
- **机构**：Meta Superintelligence Labs
- **发布日期**：2026-12-18
- **收录日期**：2026-12-21
- **原文链接**：https://research.meta.ai/blog/muse-glimmer-1-5
- **配图**：![Muse Glimmer 1.5 官方基准对比表](images/meta-muse-glimmer-1-5.webp)
- **图片来源**：Meta @AIatMeta 发布图（经 tao.media 报道转载）

## 核心结论

Meta Superintelligence Labs 12 月 18 日开源 Muse Glimmer 1.5：约 29.6B 参数的稠密多模态模型（文本、图像、视频输入），1M token 上下文，Apache 2.0 许可，在 dev.meta.ai 与 Hugging Face 提供全精度权重、INT4/NVFP4 量化版和 DFlash-2 投机解码 drafter，并同步开源本地推理包 muse-inference。官方表（xhigh 档）DeepSWE v1.1 74.1（1.0 版只有 4.4，Qwen4-35B-A3B 63.0）、AutomationBench-AA 65.0、OSWorld v2.1 32.1、VideoMME v2 66.0；4-bit KV cache 下 32GB RAM 能装满 1M 上下文，INT4 权重加 1M KV 约 22.1 GiB。这是目前「单张消费级 GPU 或一台 Mac 本地跑强编程智能体」路线里最有说服力的一次发布——权重、量化、推理引擎、宽松许可一次给齐。

## 同架构、同尺寸，增益全在后训练和部署工程

Glimmer 1.5 保留 1.0 的 52 层文本解码器架构和约 30B 尺寸（含约 1.8B 视觉编码器），原生上下文从 131,072 扩到 1,048,576，知识截止 2026 年 2 月 28 日。也就是说 DeepSWE 从 4.4 跳到 74.1 不是换了更大的底座，而是智能体与编程后训练、更长推理和本地速度优化的结果——这本身就是个信号：30B 稠密模型的编程智能体能力此前被严重低估，或者说 1.0 的后训练根本没把这块做起来。部署侧给了两套 4-bit 构建：NVFP4 面向 NVIDIA Blackwell，INT4 面向 Apple M5 及更新芯片、旧款 NVIDIA、AMD/Intel GPU 与 CPU，目标都是 24–32GB 消费级机器；32GB 的 Mac 或 RTX 5090 可装满 1M 上下文，24GB 显卡可跑 512K，或把视觉编码器卸载到 CPU 后跑满 1M。muse-inference 基于 PyTorch、ExecuTorch 与 Helion 内核，三条命令起一个带工具调用和多会话的本地 HTTP 服务；llama.cpp、ExecuTorch、vLLM、SGLang 也有支持，生态工具在发布后两天内就跟进了 Ollama 等渠道。

## 表格好看，但要读出三处口径

第一，代际对比档位不一致：1.5 用 xhigh、1.0 用 high，74.1 vs 4.4 的增益不全是模型本身，推理预算也涨了。第二，知识可靠性仍是短板：AA-Omniscience v1.1 为 -5.9（Qwen4-35B-A3B 为 2.0），HLE Diamond-AA 24.7，说明它强在「动手做事」而非「知道得多、答得准」，拿它当本地知识问答要谨慎。第三，第三方分数版本要分清：Artificial Analysis v5.1 独立分 31（40B 以下开放权重最高）与官方引用的 v5.0.2 的 34 分不是一回事，不能混用。安全侧 Meta 称内部评测拒绝了 98.3% 的网络越狱尝试、MASK 诚实度 91.4%，并在内部 scaling 框架下把残余风险评为中低才批准开源，同时警告改动权重会削弱内置防护——Apache 2.0 全量开放（BF16、两种 4-bit、drafter、视觉编码器）与这句警告放在一起，正是这次发布张力所在。

## 本地智能体的账：没有 token 账单，数据不出机器

和同周的云端模型发布对照，Glimmer 1.5 的卖点是单位经济性与隐私：常驻智能体读屏幕、读文档、调工具，状态跨重启保留，全程在自己机器上，没有按 token 计费，也没有代码和表格外发。对企业内部报告自动化、文档分流、QA 审计这类「量大、敏感、单步不难」的活，这比把数据送去云端 API 更容易过合规。代价也明确：BF16 全精度约 59GB，笔记本和单卡只能用 4-bit 版；不支持音频输入输出；多语言创意写作等开放式任务仍落后于前沿云模型。Meta 把它放在 Muse 家族里与付费托管模型并列，等于承认本地层是一个独立市场，而不是云端的降级版。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 18 日，Meta 开源 Muse Glimmer 1.5（约 29.6B 稠密多模态、1M 上下文、Apache 2.0），发布全精度与 INT4/NVFP4 量化权重、DFlash-2 drafter 和本地推理包 muse-inference。
- **为什么值得追踪**：这是本地 agent 路线目前最完整的一次交付——强编程分数、消费级硬件可跑满上下文、宽松许可可商用可微调；若独立复测成立，「智能体默认跑在本地、云端只做规划」会从口号变成可落地的架构选项。
- **事实 vs 传闻/待验证**：权重、许可、量化规格、上下文长度为可下载核验的事实；基准表为 Meta 发布且代际对比档位不同（xhigh vs high）；AA 独立分 31（v5.1）为第三方数据，与官方引用的 v5.0.2 的 34 分不可混用；本地吞吐与 22.1 GiB 占用为厂商口径，含运行时缓冲的实际占用更高。
- **后续值得更新的证据**：第三方在真实代码库上复跑 DeepSWE/AutomationBench；24GB 显卡与 32GB Mac 上的实际速度与长上下文退化曲线；llama.cpp/vLLM 原生支持落地情况；企业本地部署案例与微调生态。
