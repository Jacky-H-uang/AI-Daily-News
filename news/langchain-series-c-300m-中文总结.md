# LangChain 完成 3 亿美元 C 轮融资，估值 30 亿美元

- **分类**：新闻 / 融资、Agent 基建
- **机构**：LangChain（美国）
- **发布日期**：2026-11-13
- **收录日期**：2026-11-14
- **原文链接**：https://www.langchain.com/blog/series-c
- **配图**：![LangChain 3 亿美元 C 轮融资](images/langchain-series-c-300m.webp)

## 核心结论

LangChain 11 月 13 日宣布完成 3 亿美元 C 轮融资，投后估值 30 亿美元，由老股东 CapitalG（Alphabet 旗下成长基金）领投，新投资方 GIC 与 DFJ Growth 参与，IVP、Sapphire Ventures 等老股东跟投，Salesforce Ventures、Insight Venture Partners、QuantumLight、MongoDB Ventures 加入，Sequoia、Amplify、Benchmark 加码。公司累计融资约 4.6 亿美元，估值较 2025 年 10 月 B 轮时的 12.5 亿美元翻了一倍多。资金将用于扩张 LangSmith——其面向企业的 Agent 工程平台，并定于 11 月 20 日发布一批新的 LangSmith 功能。LangSmith 已有 7,000 多家组织在使用，客户包括 Harvey、Rippling、NVIDIA、丰田与 Salesforce。

## 从框架到“拥有自己的智能”

LangChain 的叙事已经从开源框架转向了平台：创始人 Harrison Chase 在公告中提出，Agent 将重塑经济，未来的 Agent 会是按领域区分的产品，差异化来自知识、数据与用户体验，而掌握这些系统的公司将建立持久优势。因此，每家公司都需要"拥有自己的智能"——自由选择模型、控制数据与基础设施、持续改进 Agent，同时保持大规模安全运行所需的治理。LangSmith 正是为这套主张搭建的平台，定位是与框架无关的 Agent 工程平台，覆盖 Agent 运行时、Agent 改进与 Agent 治理三个支柱。

## LangSmith 的三根支柱与客户案例

LangSmith 的三个支柱各有明确分工：Agent Runtime 提供运行 Agent 的架构与基础设施，包括 LangGraph、LangChain、LangSmith Agent Server 与沙箱，以及面向生产的全托管服务；Agent Improvement 提供可观测性与评测，并用平台内的 LangSmith Engine 自动发现错误、编写代码与提示词修复、监控生产流量回归；Agent Governance 通过 LLM 与工具网关集中管理模型预算、回退、敏感数据保护与工具访问权限。公告给出的客户案例包括：Clay 用 LangSmith 每月监控数亿次 Agent 运行；Workday 用它在组织内运行与治理 Agent，把部署一个新 Agent 的时间从五个月缩短到不到一天。

## 口径与待验证之处

- **发生了什么**：LangChain 11 月 13 日宣布完成 3 亿美元 C 轮融资，投后估值 30 亿美元，CapitalG 领投；公司累计融资约 4.6 亿美元；LangSmith 已有 7,000 多家组织使用；11 月 20 日将发布新的 LangSmith 功能。
- **为什么值得追踪**：Agent 正在从"模型调用"变成"需要运营的系统"，可观测性、评测与治理正在成为独立的生意；LangChain 是这一层最有代表性的公司，30 亿美元估值与 7,000 家组织的采用量，是衡量"Agent 基建"赛道热度的直接指标；Salesforce Ventures 与 MongoDB Ventures 的加入，也说明云厂商与数据库厂商正在把 Agent 治理当作自己的延伸战场。
- **事实 vs 公司自述/待验证**：融资金额、估值、领投方与参投方、累计融资额、7,000 家组织为公司官方公告；Clay 每月数亿次运行、Workday 部署时间从五个月缩短到一天为公司引用的客户案例，未经本稿独立核验；11 月 20 日将发布的新功能具体内容尚未公布。
- **后续值得更新的证据**：11 月 20 日 LangSmith 新功能的实际内容与定价；LangSmith 的收入与留存数据（公司未公布）；CapitalG 与云厂商股东是否带来排他性合作；Agent 治理层出现新的竞争对手或并购。
