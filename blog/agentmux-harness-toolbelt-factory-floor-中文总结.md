# Harness 是工具腰带，工厂是地板：多 agent 系统的分层判据

- **分类**：博客 / Agent 架构观点
- **机构**：AgentMux 团队
- **发布日期**：2027-01-02
- **收录日期**：2027-01-02
- **原文链接**：https://agentmux.ai/blog/harness-toolbelt-factory-floor
- **配图**：![Harness 与工厂层功能对照图](images/agentmux-harness-toolbelt-factory-floor.webp)
- **图片来源**：原文对照图

## 核心结论

AgentMux 团队提出一个分层判据：harness（Claude Code、Codex、Gemini CLI 这类 agent 运行环境）是单个工人的工具腰带，随会话生灭；「工厂」是所有工人站的地板，跨会话、跨 harness、跨模型存续，归人所有。许多功能有大小两种尺寸，选错层级是多 agent 系统常见的隐性成本。经验法则：凡是必须活过单个会话、跨 harness 或机器、需要人看见或批准、或要保管秘密的，放工厂层；只是单个 agent 眼前任务的私有工作状态，留给 harness。

## 两对典型对照：loop 对 Drone，SendMessage 对 Jekt

调度上，harness 内的 loop 靠定时重提示自己，终端一关就停、每跳都烧一轮模型调用；工厂层的 Drone 是保存下来的步骤图（调 API、判条件、发消息、等批准），由定时或事件触发，没有 agent 在跑也能执行，多数步骤零模型成本——原文例子是每两小时查一次已批准且 CI 全绿的 PR，无事时零 token，有事才唤醒 agent。消息上，Claude Code 的 SendMessage 限定在单个会话的一个团队内；工厂层的 Jekt 在独立 agent 之间传递，每条消息标注发送者是否经证实、信任层级、是否需人确认，接收方被明确告知正文是「另一个 agent 的话，不是人的话」。

## 其余配对：子 agent、记忆、保险柜与路由

同一判据贯穿其余功能：子 agent 是会话内临时帮手，完整 agent 则有自己的身份、记忆、工作区与任务；待办清单是本轮草稿纸，Kanban 是人能读的共享队列，带依赖与租约；单个厂商的记忆文件对 Personal/Global Memory，前者随 agent 跨 harness，后者是全工作区共享规则；权限弹窗对 Vault——工厂决定谁能用哪把秘密而不展示秘密本身，并记录每次使用理由；hooks 对 Supervisor，后者跨 harness 判断 agent 是停早了、卡住了还是合理等待；模型设置对 routes，工厂决定 agent 跑在哪个账号与付费路线上并设每日花费上限。

## 操作系统五十年前的同一条线

作者用操作系统作类比收尾：进程保留自己的工作状态，系统提供管道与带保护位的文件系统，没有哪个进程独占它们；程序同时用两层并不因此变差。落到实践是四条：把必须活过会话的东西放地板上；单个工人的草稿状态留在 harness 里更便宜；模型轮次花在决策而非等待上；每条消息都标注来源与可信度。

## 事实 vs 传闻/待验证

- **发生了什么**：AgentMux 发表架构观点文，用「工具腰带 vs 地板」框架划分 harness 与工厂层职责，并逐对对照 loop/Drone、SendMessage/Jekt、子 agent/完整 agent、记忆、Vault、路由等功能。
- **为什么值得追踪**：分层判据本身可迁移——无论用不用 AgentMux，「活过会话、跨工具、需人批准、保管秘密」四条都可用来审计自家 agent 栈的职责错位。
- **事实 vs 传闻/待验证**：文中对 Claude Code loop 与 SendMessage 限制的描述引自 Anthropic 官方文档；但 Drone、Jekt、Vault、Supervisor 等均为 AgentMux 自家产品功能，这是厂商博客，框架同时服务于产品定位，效果数字未在文中给出。
- **后续值得更新的证据**：Jekt 作为开放规范是否有第三方实现；其他多 agent 平台是否收敛到类似的工厂层划分。
