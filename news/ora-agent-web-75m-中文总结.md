# Ora 出 stealth：累计融资 7500 万美元，要让网站为 AI 智能体而建

- **分类**：新闻 / 融资、Agent 基础设施
- **机构**：Ora、Sequoia Capital、Index Ventures、Bessemer Venture Partners
- **发布日期**：2026-12-02
- **收录日期**：2026-12-03
- **原文链接**：https://techcrunch.com/2026/12/02/sequoia-index-and-bessemer-back-oras-75m-bet-to-make-the-web-ready-for-ai-agents/
- **配图**：![Ora Agent Web 基建示意图](images/ora-agent-web-75m.webp)
- **图片来源**：示意图

## 核心结论

2026 年 12 月 2 日，Agent Web 基建公司 Ora 出 stealth，宣布累计融资 7500 万美元——注意这是种子轮与 A 轮两轮合计，不是单轮金额：种子轮由 Sequoia Capital 与 Index Ventures 领投，A 轮由 Bessemer Venture Partners 领投；Andrew Ng、Marc Benioff、Dharmesh Shah、Perplexity 首席执行官 Aravind Srinivas、Guillermo Rauch 等参投；投后估值 4.35 亿美元。Ora 帮企业网站适配 AI 智能体访问：先派 Agent 上网站诊断它在哪里卡住，再自动优化，让企业不必重建网站就能被 Agent 顺畅使用。公司成立于 2026 年 5 月，现 25 人（旧金山与特拉维夫），已有 MongoDB、Vercel 等数十家付费客户。Sequoia、Index、Bessemer 三家顶级基金同时下注，赌的是同一个判断：智能体时代，网站本身要被重做。

## “Agent 税”：智能体浏览人类网站要多花 45 倍 token

Ora 的核心论点是“agent tax”（智能体税）：今天的网站是为人设计的，智能体要完成任务，得像人一样打开浏览器、点来点去、逐页导航，这些额外步骤既慢又贵还不可靠。按 Ora 内部研究的说法，智能体浏览为人类设计的网站，比访问经过 Agent 优化的网站要多消耗 45 倍 token——这是公司内部研究数据，未经独立核验。Ora 的做法是让企业先在网站上部署 Agent 做诊断，找出智能体在哪里拿不到信息、完不成任务，再自动调整服务；同时持续监测进站的 Agent 流量，随模型与协议演进自动改善体验。企业也可以在 Ora 的在线工具里输入网址，得到一个 Agent 可用性评分与改进建议；据公司称，已有超过 16 万家企业多次使用该评分工具。MongoDB 是 Ora 举出的案例：合作后 AI 智能体的推荐量上升 25%，Agent 带来的注册与产品使用转化上升 270%——同样为公司自述。

## 创始团队与标准之争

联合创始人兼首席执行官 Assaf Elovic 此前联合创立了面向 Agent 的搜索引擎 Tavily（2026 年 2 月被 Nebius 收购）；另一位联合创始人 Liad Yosef 曾领导 Shopify 的智能体商务团队，联合创建了 MCP Apps 开放标准，是模型上下文协议（MCP）指导委员会成员，并主持万维网联盟（W3C）的 Agentic Web 工作组。Ora 正在与 Google、Anthropic、OpenAI 合作研究智能体如何与在线服务交互的标准，并与 Stripe、Auth0、Cloudflare 等合作建立共通规范。Elovic 对另一条热门赛道 AEO（答案引擎优化）泼了冷水，认为随着模型工具使用与推理能力的进步，“AEO 会在未来几年内消亡”——这是他的个人判断，不是事实。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 2 日，Ora 出 stealth，宣布累计融资 7500 万美元（种子轮 Sequoia 与 Index 领投、A 轮 Bessemer 领投），投后估值 4.35 亿美元；公司成立于 2026 年 5 月，现 25 人，已有 MongoDB、Vercel 等数十家付费客户；产品是诊断并自动优化网站的 Agent 访问体验。
- **为什么值得追踪**：三家顶级基金同时押注，说明“网站要为智能体重做”已从观点变成赛道。如果 Agent 流量真的成为网站流量的重要组成部分，谁定义 Agent 与网站交互的标准，谁就掌握了下一代 Web 的入口规则；Ora 的创始团队恰好站在标准制定的位置上。
- **事实 vs 传闻/待验证**：融资金额口径（累计 7500 万美元、非单轮）、领投方、估值、创始团队背景、客户名单，均出自 TechCrunch 2026-12-02 的报道，可核实。“45 倍 token”的 agent 税、MongoDB 的 25% 与 270% 提升，均为公司自述的内部数据，未经独立核验。Elovic 关于 AEO 消亡的说法是个人判断。
- **后续值得更新的证据**：Ora 是否公布经审计的客户案例数据；与 Google、Anthropic、OpenAI 的标准合作是否产出公开规范；Agent 流量在客户网站中的占比变化；下一轮融资情况。
