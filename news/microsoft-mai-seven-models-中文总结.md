# 微软 Ignite 发布七款 MAI 模型：Code 2 号称以 5% 成本达到 Opus 5.5 的 96% 水平

- **分类**：新闻 / 模型发布
- **机构**：微软 / Microsoft AI
- **发布日期**：2026-11-17
- **收录日期**：2026-11-18
- **原文链接**：https://microsoft.ai/news/microsoft-ignite-2026/
- **配图**：![微软发布七款 MAI 模型](images/microsoft-mai-seven-models.webp)

## 核心结论

微软在 Ignite 2026 上一次发布七款 MAI 模型，覆盖编程、网络安全、图像、实时语音、转录与任务路由，主题只有一个：以远低于旗舰的价格提供接近旗舰的性能，让 Agent 可以 24 小时不间断地跑日常工程任务。最受关注的是编程模型 MAI Code 2：微软称它在四项日常编码基准平均上达到 GPT-6.1 Sol 编程质量的 98%（约 40% 价格）、Claude Opus 5.5 的 96%（约 5% 价格），但成本是按 50% 促销价计算的——促销结束后的真实价差需要再看。Code 2 与 Code 2 Flash 已上线 GitHub Copilot。同时发布的还有第二代自研芯片 Maia 200（已投产，微软称每瓦 token 数提升 1.7 倍）与 MAI Licensed Weights（客户可用自有数据定制前沿 MAI 模型、在自有 Azure 环境运行）。所有性能数字均为微软自述，未经独立验证；微软同时明确表示，这两款编程模型“尚未针对基础科学研究和超长时程 Agent 任务调优”。

## 七款模型一次到位：编程、安全、图像、语音各有一张牌

七款模型的分工很清晰。编程是 MAI Code 2（日常企业编码）与 MAI Code 2 Flash（高频日常任务，如代码解释、针对性修改、常规修复与快速迭代）；网络安全是 MAI Cyber 2 Flash；图像是 MAI Image 2.7 与 2.7 Flash；实时语音对话是 MAI Realtime 1；转录是 MAI Transcribe 2，支撑 Dragon Copilot Transcribe；任务路由是决策模型 Decision 1.1。微软的官方页面已核对确认了这一阵容与各模型的定位。Code 2 与 Code 2 Flash 已上线 GitHub Copilot，Code 2 Flash 还在 Microsoft Foundry 提供有限预览；Image 2.7 系列与 Realtime 1 分别通过 Microsoft Foundry 与 MAI Labs 提供。值得注意的是，微软没有把这次发布包装成“最强模型”的竞赛，而是明确按“日常任务性价比”来切分市场：Code 2 优先服务 GitHub Copilot 里每天发生的企业编码工作，而不是最难的科学研究与超长 Agent 任务。

## 性能数字的另一面：促销价与自家基准

微软给出的对比数字都很激进，但口径需要拆开看。Code 2 在 DeepSWE 1.1、Terminal Bench 2.1、SWE-Atlas、FrontierCode v1.1 四项基准平均上，达到 GPT-6.1 Sol 的 98%（约 40% 价格）、Claude Opus 5.5 的 96%（约 5% 价格），其中对 Opus 5.5 的成本对比按 50% 促销价计算；Code 2 Flash 与 GPT-6 Luna 相当（65% 价格）、与 Claude Haiku 5.5 相当（20% 价格）。Cyber 2 Flash 在 CyberGym-E2E 上为 92.3%，高于 GPT-6 Astra 的 91.5%，微软称每任务成本不到后者的 2%，上下文 100 万 token；Image 2.7 在 Artificial Analysis 图像编辑榜登顶，价格约为 GPT Image 2.6 Sunburst（max）的五分之一，文生图排名第 4；Realtime 1 起价每音频分钟 0.01 美元，微软称优于 GPT-Realtime 2.1；Decision 1.1 微软称比 GPT-6.1 Sol 快 50 倍、便宜 79 倍；Transcribe 2 支撑的 Dragon Copilot Transcribe 每月已处理 1000 万次患者诊疗 encounter，多语言错误率减半。这些数字均来自微软官方博客，基准由微软自选、自测，尚未有独立第三方复核；“每任务成本不到 2%”等说法尤其依赖微软自己的成本口径。官方页面还提到，MAI Cyber 已占 MDASH 扫描量的近 40%，且 90% 从 MAI 开始的扫描会继续使用它；Cyber 2 Flash 的输出 token 定价比 MAI Cyber 1.1 Flash 低 86%。

## 芯片与定制权重：微软在补“可控性”这块拼图

模型之外，微软同时推了两张基础设施牌。第二代自研芯片 Maia 200 已投产，微软称其每瓦 token 数提升 1.7 倍，正在运行微软最大的模型——这是微软减少对外部算力依赖、压低推理成本的关键一步。MAI Licensed Weights 则面向企业客户：拿一个前沿 MAI 模型，用自有数据定制，然后在自有 Azure 环境里运行，数据与定制成果归客户所有，微软通过 Frontier Company 协助交付并嵌入客户自己的产品与 Agent。微软在官方博客中以 AT&T 的定制模型为例，称其 5G 网络运维分析模型表现优于 GPT-6.1 Sol、成本低 50 倍。这两项的共同指向是“可控的前沿智能”：客户既不想把核心数据交给别人的模型，也不想被开源权重的来源与行为不确定性拖累。Maia 200 的 1.7 倍与 AT&T 案例均为微软自述，尚未披露独立测试细节。

## 事实 vs 传闻/待验证

- **发生了什么**：微软 11 月 17 日在 Ignite 2026 发布七款 MAI 模型（Cyber 2 Flash、Code 2、Code 2 Flash、Image 2.7、Image 2.7 Flash、Realtime 1、Transcribe 2）与决策模型 Decision 1.1；第二代自研芯片 Maia 200 已投产；推出 MAI Licensed Weights；Code 2 与 Code 2 Flash 已上线 GitHub Copilot。
- **为什么值得追踪**：这是微软第一次把“性价比”作为模型发布的主线——不是追最高分，而是让日常编码、安全巡检、图像编辑、语音与转录可以低成本规模化运行；Maia 200 与 Licensed Weights 则把竞争从模型本身延伸到芯片成本与企业可控性，值得看后续的实际采用与价格。
- **事实 vs 传闻/待验证**：七款模型的阵容、定位、上线渠道与 Maia 200 已投产来自微软官方 Ignite 博客，已用原文核对；Code 2 的 98%/96%、Cyber 2 Flash 的 92.3%、Image 2.7 登顶、Realtime 1 每分钟 0.01 美元、Decision 1.1 快 50 倍便宜 79 倍、Dragon Copilot Transcribe 每月 1000 万次 encounter 均为微软自述，未经独立验证；Code 2 对 Opus 5.5 的 5% 成本按 50% 促销价计算，促销后的价格未披露；微软明确表示两款编程模型尚未针对基础科学研究与超长时程 Agent 任务调优。
- **后续值得更新的证据**：促销价结束后的 Code 2 实际定价；独立基准（Artificial Analysis、LMArena 等）上 MAI 模型的稳定排名；GitHub Copilot 用户对 Code 2 的实际反馈；Maia 200 的独立能效测试；MAI Licensed Weights 的首批客户落地情况。
