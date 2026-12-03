# AWS 首次让 Claude 走进客户自有数据中心

- **分类**：新闻 / 云计算、企业 AI、模型部署
- **机构**：AWS、Anthropic
- **发布日期**：2026-12-02
- **收录日期**：2026-12-03
- **原文链接**：https://techcrunch.com/2026/12/02/aws-is-making-anthropic-claude-available-on-premises-for-the-first-time/
- **配图**：![Claude 走进客户自有数据中心示意图](images/aws-claude-onprem.webp)
- **图片来源**：示意图

## 核心结论

2026 年 12 月 2 日，AWS 与 Anthropic 在 re:Invent 上宣布，企业客户首次可以在自有数据中心内运行 Claude。部署通过 AWS AI Factories（AWS 在客户机房内安装并运营的专用系统）与 Bedrock 提供，覆盖 Claude Opus、Sonnet、Haiku，部分区域还有 Fable；Claude Code 与聊天应用也可部署在同一系统上。首批客户包括土耳其银行 Akbank 与巴西法律科技公司 Forlex，巴西石油巨头 Petrobras 正在评估。同步推出的还有 Claude Managed Agents for Bedrock 预览版（14 个区域），供企业在 AWS 治理与计费体系内运行长周期 Agent。这是 Claude 首次脱离公有云落地本地部署，瞄准的是银行、政府等数据不能出境的客户——也是 AWS 与微软、Google 争夺受监管行业的关键一步。资金面是背景而非本次新宣布的内容：今年 4 月双方扩大合作时，亚马逊追加 50 亿美元投资（累计 130 亿美元），Anthropic 则承诺未来十年在 AWS 花费超 1000 亿美元。

## 数据不出境：Nitro v7 的隔离是 Claude 敢进机房的前提

闭源前沿模型进客户机房，卡点从来不是算力，而是信任：提示词、输出与上传文件会不会被模型厂商或云厂商看到。AWS 这次的答案是新一代自研芯片 Nitro v7——它在硬件层面隔离工作负载，使客户数据（包括提示词、输出与文件上传）既不能被模型提供方也不能被 AWS 访问。TechCrunch 指出，这正是 Anthropic 首次同意 Claude 本地部署的原因之一。AWS 高管的说法是，客户既想要“所有的 AI”，又想要安全与隐私，而本地部署还能在硬件离人更近时降低延迟。AI Factories 的模式是客户提供场地与电力，亚马逊提供并运营其余一切，包括 Trainium 芯片与英伟达 GPU、网络、存储与数据库。

## 受监管行业的争夺：三家云厂商都在把模型送进机房

这不是 AWS 一家的动作，而是一场集体转向：Google 已在 2025 年 8 月让 Gemini 模型可部署于客户数据中心，微软也在今年早些时候开始允许部分客户在自有场地运行大模型。差别在于，Claude 是目前最受企业青睐的闭源模型之一，此前只能通过公有云调用；现在它第一次能进到对数据主权最敏感的组织内部。Anthropic 也有自己的算盘：越来越多企业出于成本、隐私或本地部署的考虑转向开放权重模型，Claude 通过 AI Factories 进入这些客户的数据中心，等于把闭源模型送到了它原本到不了的地方。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 2 日，AWS 与 Anthropic 在 re:Invent 宣布 Claude 可通过 AWS AI Factories 与 Bedrock 在客户自有数据中心运行，覆盖 Opus、Sonnet、Haiku（部分区域含 Fable），Claude Code 与聊天应用可同机部署；首批客户为 Akbank 与 Forlex，Petrobras 在评估；Claude Managed Agents for Bedrock 预览版上线 14 个区域。
- **为什么值得追踪**：这是前沿闭源模型本地部署的标志性一步——数据主权曾是受监管行业用不上最强模型的最后一道墙，Claude 进机房意味着这道墙正在被绕过。同时它也是 AWS–Anthropic 绑定的深化：模型、芯片与云服务被打包成一套“不出境”的方案卖给银行与政府。
- **事实 vs 传闻/待验证**：本地部署的发布日期、覆盖模型、首批客户、Managed Agents 预览版范围，均出自 TechCrunch 与 GeekWire 2026-12-02 的报道，可核实。50 亿美元追加投资与超 1000 亿美元 AWS 花费承诺是双方 2026 年 4 月扩大合作时宣布的背景，不是本次 re:Invent 的新消息，不要混淆。Nitro v7 的隔离效果为 AWS 的说法，尚未有第三方独立审计；“首次”的表述以 AWS/Anthropic 官方口径为准。
- **后续值得更新的证据**：Petrobras 等评估中的客户是否正式签约；更多受监管行业客户的落地情况；Google 与微软在本地部署上的跟进动作；Nitro v7 隔离能力的独立验证。
