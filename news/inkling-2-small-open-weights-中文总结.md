# Thinking Machines 开放 Inkling 2 Small 权重：594B 参数，Apache 2.0

- **分类**：新闻 / 开源权重
- **机构**：Thinking Machines Lab（美国）
- **发布日期**：2026-11-12
- **收录日期**：2026-11-14
- **原文链接**：https://thinkingmachines.ai/news/inkling-2-small/
- **配图**：![Thinking Machines Inkling 2 Small 权重上线](images/inkling-2-small-open-weights.webp)

## 核心结论

Thinking Machines Lab 11 月 12 日把 Inkling 2 Small 的完整权重放上 Hugging Face，采用 Apache 2.0 许可证，兑现了发布时"下周开源"的承诺。本仓库 11 月 7 日已报该模型 11 月 5 日的发布（当时仅限 Tinker 平台托管使用，权重待外部安全测试后放出）；本次是该条目的后续进展：权重正式上线。模型为 594B 总参数、每 token 激活 17B 的混合专家（MoE）架构，48 层解码器，每 token 路由到 384 个专家中的 8 个，支持图像输入，上下文窗口最高 100 万 token，在 Artificial Analysis Intelligence Index 上得 31 分。权重以 NVFP4 与 MXFP8 两种量化格式提供，共 25 个 safetensors 文件。发布一周内上线，恰好踩在承诺的时间表上。

## 权重上线之后能怎么用

权重上线把 Inkling 2 Small 从"只能在 Tinker 上用"变成了"可以自己跑、自己改"。托管 API 随之扩围：Together、NVIDIA、Fireworks、Baseten、Nebius、Modal 与 Cloudflare 均可调用，Tinker 上的价格为每百万 token 预填充 0.30 美元、采样 1.00 美元；服务与训练集成覆盖 vLLM、SGLang、Unsloth 与 TokenSpeed，后训练支持 Miles、SkyRL 与 Snowflake Cortex Training。自己部署的门槛不低：模型卡注明，推荐的 NVFP4 检查点需要至少 500GB 的聚合显存，不是笔记本能跑的体量。实验室自家的对比表显示，该模型在 DesignArena 的游戏开发（1424 分）与 3D 设计（1457 分）榜单上领先，但落后于 DeepSeek-V4。

## 口径与待验证之处

- **发生了什么**：Thinking Machines 11 月 12 日在 Hugging Face 发布 Inkling 2 Small 完整权重，Apache 2.0 许可，NVFP4 与 MXFP8 两种格式；托管 API 扩至 7 家提供方；服务与训练集成同步上线。模型本身于 11 月 5 日发布，本仓库 11 月 7 日已报，本次为权重上线的后续进展。
- **为什么值得追踪**：这是目前 Artificial Analysis 指数上得分最高的非中国开源权重模型（31 分，与 Gemini 3.8 Flash 高努力档持平），也是 Mira Murati 团队第二代模型的首次真正开放；Apache 2.0 许可允许商用自托管，对想摆脱 API 锁定的团队有实际意义；权重上线一周即兑现，也为"先托管、后开源"的发布节奏提供了一个可参照的样本。
- **事实 vs 公司自述/待验证**：权重上线时间、许可证、格式、参数规模、上下文长度、托管价格为实验室公告与模型卡内容；Intelligence Index 31 分为 Artificial Analysis 的独立评测；实验室自家对比表上的 DesignArena 分数与"游戏开发第一"的说法为实验室自述；实验室未公布它作为延期理由的外部安全测试结果——测试做了，但结论没有公开。
- **后续值得更新的证据**：外部安全测试结果是否补发；社区的独立实测（真实任务上的速度与质量，而非实验室分数）；NVFP4 与 MXFP8 两个检查点的实际部署反馈；是否有团队基于该权重做出值得注意的微调或产品。
