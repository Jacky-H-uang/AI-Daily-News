# Thinking Machines 发布 Inkling 2 Mini：26B 循环模型，笔记本就能跑

- **分类**：新闻 / 开源模型
- **机构**：Thinking Machines Lab
- **发布日期**：2026-11-20
- **收录日期**：2026-11-21
- **原文链接**：https://thinkingmachines.ai/news/inkling-2-mini/
- **配图**：![Inkling 2 Mini 循环模型](images/thinking-machines-inkling-2-mini.webp)

## 核心结论

Thinking Machines Lab 11 月 20 日发布 Inkling 2 Mini，一款 Apache-2.0 协议的开权重混合专家模型：总参数 264 亿、每 token 激活 34 亿，显存占用约 20GB，能在消费级笔记本与桌面 AI 设备上本地运行。它的设计很特别——24 层中中间 12 层每 token 循环跑三遍，相当于用同一套权重实现 48 层的效果。官方称其在同尺寸开权重模型中领跑多项 Agent 编码基准（DeepSWE v1.1 为 48.2%、SWE-bench Pro v2 Hard 为 77.9%），Artificial Analysis 的智力指数把它排在第 20 位，与 Qwen3.8-27B 持平，但活跃参数只有后者的约五分之一。这是继 11 月 14 日已推的 Inkling 2 Small 之后，该实验室两周内的第二款开权重模型，循环架构正在从实验变成产品线。

## 循环的代价与收益

循环（looping）是用计算换参数：中间层重复利用同一套权重，模型在不增加存储的情况下获得更深的有效深度。代价也写在 vLLM 的首日支持文章里——三循环模式下每步解码耗时约 2.55 倍，KV 缓存容量大约减半。收益则体现在效率上：Artificial Analysis 测得 Inkling 2 Mini 每项智力指数任务成本 0.59 美元、耗时 9 分钟，而 Qwen3.8-27B 为 3.53 美元、38.2 分钟，约六分之一成本、四分之一时间；但它每任务输出的 token 数比 Qwen 多约 38%。模型支持 100 万 token 上下文与图文输入，权重以 NVFP4 为主（最后四层为 MXFP8），vLLM、SGLang、transformers、llama.cpp 与 MLX 均在发布当天或前后提供支持，另有一个可变循环次数的研究检查点 TML-d24-varloop-research 供研究者探索循环次数与效果的关系。

## 事实 vs 传闻/待验证

- **发生了什么**：Thinking Machines 11 月 20 日发布开权重模型 Inkling 2 Mini（264 亿总参数、34 亿激活、约 20GB 显存、100 万 token 上下文、Apache-2.0 协议），同时发布可变循环研究检查点；Hugging Face、vLLM、SGLang 当日跟进支持。
- **为什么值得追踪**：循环架构是“小模型办大事”的新路线——用重复计算换深度，让 20GB 显存的笔记本跑出接近 27B 级旗舰开源模型的编码能力；对本地部署与个人 Agent 场景有直接意义；两周内连发两款开权重模型，说明该实验室正在把架构探索快速产品化。
- **事实 vs 传闻/待验证**：参数、架构、基准分数与许可证来自官方公告；Artificial Analysis 的独立指数排名与成本对比来自该机构实测；Hugging Face 在介绍中提醒“仍需更多验证”，基准分数不宜直接解读为全面优于同类模型；三循环的解码耗时与缓存代价来自 vLLM 的实测。
- **后续值得更新的证据**：独立评测机构对 Inkling 2 Mini 的复核分数；可变循环检查点的研究发现——循环次数与推理深度的关系；本地部署社区的实际体验（Ollama、llama.cpp 的反馈）；Inkling 2 系列是否继续扩大。
