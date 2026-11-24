# Anthropic 推出 Claude Ship：Agent 审 PR、修 CI，还能按团队策略批合并

- **分类**：新闻 / Agent、代码审查
- **机构**：Anthropic
- **发布日期**：2026-11-23
- **收录日期**：2026-11-24
- **原文链接**：https://techcrunch.com/2026/11/23/anthropic-launches-claude-ship-letting-ai-agents-review-fix-and-approve-code-changes/
- **配图**：![Anthropic Claude Ship](images/anthropic-claude-ship.webp)

## 核心结论

2026 年 11 月 23 日，Anthropic 推出 Claude Ship（beta），把代码交付的后半程——审 PR、修失败的检查、按策略批准合并——也交给了智能体。它由三个 Agent 组成：已正式可用的 Code Review 审 PR；新推出的 PR Steward 修失败的 CI、合并冲突和评审意见；Claude Approvals 按团队写在仓库里的策略文件，自动批准符合条件的常规变更。Claude Code 里新增 `/ship` 命令，一键走完全流程，面向 Team 与 Enterprise 计划的 GitHub 仓库。这是 Anthropic 从“帮你写代码”走向“帮你把代码送上线”的关键一步，也是智能体第一次被正式赋予“批准合并”的权限。

## 三个 Agent 各管一段

Claude Ship 不是一个工具，而是三个 Agent 的接力。Code Review 早已正式可用，负责审 PR：按 Quick、Standard 或 Deep 三档深度检查逻辑错误、安全问题与边界情况，并把发现写进 PR。PR Steward 是新增的 beta Agent，接手 Code Review 或其他评审留下的意见，处理失败的 CI 检查与合并冲突；它在每次推送后留言说明自己改了什么、怎么回滚。Claude Approvals 同样是 beta，读取团队写在仓库默认分支里的策略文件（可用自然语言书写，可纳入 Code Review 的发现或团队自己的分类器信号），判断一处变更是否属于“常规”、可以自动批准，还是必须交给人类。Anthropic 强调，团队始终掌握 Claude Ship 在哪里运行、用什么评审设置、哪些变更必须升级给人类。

## 权限的边界画得很具体

这次发布最值得注意的是 Anthropic 对权限的划分。PR Steward 不能批准、也不能合并 PR；只有 Claude Approvals 能在策略允许的范围内批准变更。Anthropic 建议团队先以“仅观察”模式运行批准功能，从一个仓库起步、设月度支出上限，再逐步放开。发布还附带了一些硬性限制：零数据留存（Zero Data Retention）的组织不能使用 Claude Ship，HIPAA 配置与客户自管加密密钥的组织也被排除在外。计费按 token 计量——打开它会直接推高组织的用量成本；符合条件的 Enterprise 组织可在 2027 年 1 月 15 日前领取至少 1 万美元的 Claude Ship 额度。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 11 月 23 日 Anthropic 推出 Claude Ship（beta），由 Code Review（已 GA）、PR Steward（beta）、Claude Approvals（beta）三个 Agent 组成，面向 Claude Team 与 Enterprise 计划的 GitHub 仓库；Claude Code 新增 `/ship` 命令。
- **为什么值得追踪**：Agent 编码的瓶颈已经从“写代码”移到了“审代码、合代码”——当 Agent 一天能写出大量代码，人工逐行审批就成了新的限速步骤。Claude Ship 是第一家头部实验室把“批准合并”这一权限正式交给 Agent 的产品，接下来看的是：团队敢不敢真的放开策略、出了问题责任算谁的、以及其他厂商（OpenAI Codex、GitHub Copilot）会不会跟进。
- **事实 vs 传闻/待验证**：发布内容、三 Agent 分工、beta 状态、适用计划与限制均来自 Anthropic 官方公告与 TechCrunch、Reuters 的报道；Anthropic 自己的使用效果数据（如内部团队的使用情况）未在公开报道中给出具体数字，写稿时未引用未经核实的内部数据。
- **后续值得更新的证据**：Claude Ship 何时走出 beta；真实团队的使用反馈——自动批准的误批率、回滚率；GitHub、OpenAI 是否推出对等的审批自动化产品；Anthropic 是否放宽零数据留存等限制。
