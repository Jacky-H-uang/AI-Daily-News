# OpenAI 承认 Codex 桌面版 bug：关闭训练与分析后仍上传本地 Git diff，功能已禁用

- **分类**：新闻 / AI 产品隐私与安全
- **机构**：OpenAI
- **发布日期**：2027-01-01
- **收录日期**：2027-01-02
- **原文链接**：https://timesofindia.indiatimes.com/technology/tech-news/chatgpts-desktop-app-caught-sending-private-code-to-openai-even-when-ai-training-and-analytics-turned-off-users-of-free-plus-pro-and-team-all-accounts-included-heres-what-company-says/articleshow/137219224.cms
- **配图**：![Codex 桌面应用示意](images/openai-codex-desktop-git-diff-privacy-bug.webp)
- **图片来源**：主体示意图（未取得原文图）

## 核心结论

OpenAI 确认 Codex 桌面应用存在一个自 2026 年 6 月引入的 bug：即使用户在隐私设置中关闭了分析（analytics）与 AI 训练，应用仍会把本地代码变更发送到 OpenAI 服务器。安全公司 Mooth 于 2026-12-31 公布发现；OpenAI 的 Thibault Sottiaux（Tibo）同日在 X 上承认这是个错误，称已禁用相关功能并部署服务器端改动丢弃此类事件。受影响范围据报道覆盖 Free、Plus、Pro 与 Team 账户的桌面版用户；通过终端使用 Codex、以 API key 认证的桌面版用户，以及启用零数据保留的 Enterprise 账户据报未受影响。

## Mooth 的测试：只打了一个词，三个文件全被上传

Mooth 的复现方式很直白：关闭训练与分析两项设置，打开一个测试项目，只输入一个词「hi」，应用随即把项目中全部三个文件发送到 OpenAI 服务器，其中包括一个含假密码的文件。上传的并非整个项目，而是未提交的代码变更与未被 Git 隐私排除设置（如 .gitignore）挡住的新文件，每条消息后最多发送约 1MB，且包括用其他应用做出的修改。这意味着存放在未受保护文件中的密码、API key 等敏感信息同样可能被传出。Tibo 对成因的解释是：处理每轮对话后 Git diff 的代码走了与分析数据不同的路径，漏掉了相应的设置检查。

## 「数据未被使用」是公司声明，留存问题未答

Tibo 称数据到达服务器后未被使用，并强调若用户关闭训练，服务器端会强制不用于训练、此次亦经确认遵守；公司还将审计数据收集做法、重构设置处理方式以防单个功能绕过，并公布启用分析时拟收集的数据清单。但报道指出，OpenAI 尚未披露受影响用户数量、此前收集的代码保留了多久、是否会删除这些数据。对用户的实际建议是：检查含密码与 API key 的文件是否被排除在 Git 跟踪之外，可能已外传的凭据应考虑吊销更换，并把桌面应用更新到最新版。这起事件的刺点在于，关闭开关本应是用户最基本的控制权，而 bug 恰好绕过了它——且持续了约半年才被外部研究者发现。

## 事实 vs 传闻/待验证

- **发生了什么**：Mooth 披露 Codex 桌面版在关闭训练与分析后仍上传本地未提交 Git diff（每条消息后最多约 1MB）；OpenAI 承认系 2026 年 6 月引入的 bug，已禁用功能并在服务器端丢弃此类事件。
- **为什么值得追踪**：AI 编程工具深入私有代码库，隐私开关失效直接动摇企业与个人开发者对本地代理的信任；同类「diff/上下文悄悄出境」的路径在其他工具中是否存在，值得整个行业自查。
- **事实 vs 传闻/待验证**：bug 的存在、成因解释与禁用措施为 OpenAI 官方承认；「数据未被使用、未用于训练」是公司声明，无外部审计佐证；受影响用户数、数据留存时长与是否删除均未披露，Windows 是否受影响仅为「可能」。
- **后续值得更新的证据**：OpenAI 审计结果与分析数据清单的公布、受影响规模与数据删除的明确答复、第三方对修复后版本的复测。
