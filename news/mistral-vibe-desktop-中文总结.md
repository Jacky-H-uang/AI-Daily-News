# Mistral 发布 Vibe Desktop：本地与云端 Agent 同进一个桌面应用，欧洲开发者三个月 Pro 免费

- **分类**：新闻 / 产品发布、编程 Agent
- **机构**：Mistral AI
- **发布日期**：2026-11-18
- **收录日期**：2026-11-20
- **原文链接**：https://alphasignal.ai/news/mistral-ships-vibe-desktop-to-challenge-anthropic-and-openai-on-macos
- **配图**：![Mistral Vibe Desktop](images/mistral-vibe-desktop.webp)

## 核心结论

Mistral 11 月 18 日在 X 上宣布推出 Vibe Desktop——Vibe 编程助手与工作助手的官方桌面应用，支持 macOS 与 Windows，Linux 版标注为“即将推出”。这是 Vibe 继网页版、命令行工具与手机应用之后的第四个入口：它把 Vibe CLI 的本地执行能力与 Vibe Code Web 的云端沙箱会话装进同一个应用，开发者可以同时派多个 Agent 并行干活、用 Git worktree 隔离各自的改动、在一个窗口里并排查看、审 diff、跟进 PR。默认模型是 Mistral 刚开源的万亿参数大模型 Large 4（昵称 Le Chonk）。欧洲开发者可用优惠码 LECHONK 免费试用三个月 Vibe Pro（原价每月 14.99 美元），首批名额 11 月 17 日当天即被领完，Mistral 随后补货。同一天，Mistral CEO Arthur Mensch 在 Semafor 的一场活动上表示，公司正在筹备欧洲 IPO，但不会在今年进行。

## 一个应用里的本地与云端

Vibe Desktop 的核心卖点是“本地与云端并行”。本地会话直接跑在本机代码库上；云端会话跑在 Mistral 的沙箱里；两者可以在同一个应用里并排管理。Git worktree 集成是关键设计：多个 Agent 各自在独立的工作树里改不同分支，互不产生合并冲突。IDE 集成通过 Agent Communication Protocol（ACP）覆盖 VS Code、JetBrains 与 Zed；MCP 支持连接 GitHub、GitLab、Jira、Slack、邮箱、日历等 100 多个平台。Vibe 本身是 Mistral 原来的助手 Le Chat 改名后的产品：Work 模式做研究、文档与多步骤办公任务，Code 模式写代码、跑测试、部署并生成回归测试与异步 PR。桌面版不需要单独安装 CLI，但与 CLI 共享引擎与会话记录。定价保持不变：免费版有限额，Pro 每月 14.99 美元，Team 每用户每月 24.99 美元。

## 事实 vs 传闻/待验证

- **发生了什么**：Mistral 11 月 18 日发布 Vibe Desktop（macOS 与 Windows，Linux 待定），整合本地 CLI 执行与云端沙箱会话，支持 Git worktree 并行任务、ACP 协议的 IDE 集成与 100+ MCP 连接；欧洲开发者凭码 LECHONK 可免费试用三个月 Pro；CEO 同日表示正在筹备欧洲 IPO，但不在今年。
- **为什么值得追踪**：编程 Agent 的竞争正在从“模型谁更强”转向“谁的开发环境更完整”——Claude Code、Codex 之后，Mistral 把助手、CLI、网页与桌面打通，押注的是“一个入口管全部 Agent 会话”的工作流；同时这是 Mistral 在 Anthropic 上市同周发出的产品信号，欧洲本土大模型公司的存在感正在从模型层延伸到应用层。
- **事实 vs 传闻/待验证**：发布日期、平台支持、功能描述与优惠码均来自 Mistral 官方 X 帖与多家媒体报道；“默认模型为 Large 4”来自媒体报道，未见 Mistral 官方在桌面版发布中明确写出；Windows 版下载按钮据报道仍显示“即将推出”，实际可用性有待核实；Vibe CLI 的 5,422 个 GitHub star 数为 11 月 18 日的快照；欧洲 IPO 的说法来自 CEO 在公开活动上的表态，无具体时间表。
- **后续值得更新的证据**：Linux 版的上线时间；Vibe Desktop 的实际体验与稳定性反馈；LECHONK 优惠的领取情况与转化；Mistral 欧洲 IPO 的进一步消息。
