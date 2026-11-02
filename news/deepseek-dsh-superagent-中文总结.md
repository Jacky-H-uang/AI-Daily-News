# DeepSeek 开源 dsh-superagent：一个 Router 带一群 Worker 的“超级智能体”原型

- **分类**：新闻 / 开源智能体
- **机构**：DeepSeek Harness 团队
- **发布日期**：2026-10-31
- **收录日期**：2026-11-02
- **原文链接**：https://www.marktechpost.com/2026/11/01/deepseek-dsh-superagent-router-worker-coding-agent/
- **配图**：![DeepSeek 超级智能体](images/deepseek-dsh-superagent.webp)（示意图（AI 生成）：一个协调中枢分派任务给多个并行工作智能体的架构示意；文件在 drafts/2026-11-02/images/ 中，push 时需随本地 git 一并放入仓库 images/ 目录，连接器 push 不含图片文件）

## 核心结论

DeepSeek Harness 团队 10 月 31 日发表设计长文《探索超级智能体设计：走向更自主的智能体系统》，并以 MIT 协议开源了研究原型 dsh-superagent-prototype。核心思想不是换一个更强的模型，而是换一种组织方式：一个常驻 Router 负责对话与分派，多个 Worker 会话并行干活，让智能体从“一次只做一件事的聊天窗口”变成“能同时推进多项任务的团队”。但必须先说清边界：官方 README 明确写着这是“仅供参考的研究原型，不是 DeepSeek 的正式产品”，且部分长文里的设计在原型中尚未实现。

## 一个 Router、多个 Worker

原型被打包为 DeepSeek Harness 的一个 bundle，面向单个 GitHub 仓库：监听 GitHub（可选飞书群聊），经授权的成员提出请求后，Router 开一个工单（Ticket），Worker 在独立的会话与工作目录里执行，最后把结果（例如一个 pull request）回贴到原对话；一个本地网页面板只列出需要人决策的事项。Router 本身不写代码，只管全局上下文与分派，因此可以用更轻的模型；Worker 各自拥有完整工具与最强模型，彼此上下文隔离。

## 为什么值得追踪

DeepSeek 的出发点是一个注意力瓶颈：一个人通常只能同时跟进 3–5 个智能体会话，每个会话又有自己的上下文，切换成本很高。把“会话管理”从人手里收到编排层里，是智能体从单体工具走向“常驻同事”的关键一步。这与 Claude Code、Codex 的 GitHub 智能体路线正面相撞，但 DeepSeek 的打法是开源参考架构而非产品——任何团队都可以在自己的 Harness 上复现这套分工。

## 发生了什么、为什么值得追踪、事实与自述如何区分、后续看什么

- **发生了什么**：DeepSeek Harness 团队发布超级智能体设计长文并开源 MIT 协议研究原型 dsh-superagent-prototype，面向单个 GitHub 仓库的 Router–Worker 架构。
- **为什么值得追踪**：它把智能体竞争从“模型能力”推向“编排架构”，且以开源形式给出了可复现的参考实现。
- **事实 vs 公司自述/待验证**：仓库存在、MIT 协议、Router–Worker 结构是事实；长文中的仿真数字（中位完成 12.4 分钟、p95 15.7 分钟，优于单会话基线的 p95 29.5 分钟）来自 DeepSeek 自己的模拟环境（约 300 条模拟消息、约 20 个真实工作请求，每组 5 次），且以 1/4 时间缩放，并非独立实测；内部版本与公开原型并不相同。
- **后续值得更新的证据**：真实仓库任务上的代码质量与成功率、与 Claude Code / Codex 的独立对比、原型是否演进为 Harness 的正式功能。
