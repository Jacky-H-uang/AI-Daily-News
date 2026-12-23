# Anthropic 发布 Claude Opus 5.6 与 Sonnet 5.6：同价升级，Sonnet 成免费版默认

- **分类**：新闻 / 前沿大模型
- **机构**：Anthropic
- **发布日期**：2026-12-21
- **收录日期**：2026-12-22
- **原文链接**：https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
- **配图**：![Claude Opus 5.6 与 Sonnet 5.6 发布图](images/anthropic-claude-opus-5-6-sonnet-5-6.webp)
- **图片来源**：MacRumors 2026-12-21 报道配图

## 核心结论

Anthropic 12 月 21 日同日上线 Claude Opus 5.6 与 Sonnet 5.6，价格与前代完全持平：Opus 为每百万 input/output tokens 4/20 美元，Sonnet 为 2/10 美元，API ID 为 `claude-opus-5-6` 与 `claude-sonnet-5-6`，覆盖 Claude Platform、AWS、Google Cloud 与 Microsoft Foundry。更关键的是 Sonnet 5.6 成为 claude.ai 免费版默认模型，等于把近前沿能力直接下放到所有免费账户；两模型同时进入主动式 agent 产品 Claude Duet，并支撑新的 artifact 类型 Claude 3D Builds（用描述生成可导出、可 3D 打印的模型）。12 月 21 日至 1 月 3 日，合格付费计划用量上限最高翻倍。这次发布的另一半是访问控制：Opus 5.6 无防护时被判定达到 CB-2 生物风险阈值，Anthropic 称因此推迟了公开发布以强化防护。

## 分数表：编程与综合智能的官方口径

官方 benchmark（除注明外均为各模型最高 effort 档）：FrontierCode 2.0 Main 上 Opus 5.6 为 57.6%、Sonnet 5.6 为 52.1%，对照 GPT-6.3 Astra 44.1%、Gemini 4 Neon 46.2%；AA Intelligence Index v5.1 上 Opus 65、Sonnet 59；Terminal-Bench 4.1 上 Opus 73.0%。Anthropic 的叙事重点不在单项分数，而在视觉与空间理解：读密集图表与文档、做模拟与可视化、前端工作、生成 3D 模型乃至自己写代码产出图片和视频。官方演示包括 10 分钟内在浏览器标签页里搭出可运行 Linux 桌面的虚拟电脑（五次尝试成功三次，Opus 5.5 未完成）、设计一块兼作电机的电路板、以及用鼠标键盘操作拼图与 Blender 场景。Sonnet 侧的例子更偏日常高频工作：外部测试者审计 540 页公司文档找出 94% 的预埋错误（Sonnet 5.5 为 65%），按红笔批注改模拟投行 PPT 时 1,048 处修改全部改对。需注意成本口径：官方自述 Sonnet 5.6 在 Claude Code 默认档因拉入更多工具上下文，成本约比前代高 10%，低 effort 档可压成本且仍强于 5.5。

## 同价全民升级，配上一道分类器闸门

与能力一起上线的是更严的防护：生物、网络安全、密码学与 LLM 预训练研究等请求会被分类器拦截并重定向到旧模型（生物类 Opus 5.6→Opus 5、Sonnet 5.6→Sonnet 5.5；密码学与预训练研究→Opus 5.5），Sonnet 首次被施加与 Opus 同级的生物防护。Anthropic 明说防护初期偏严、会有误伤，宁可先严后松；需要更广访问的研究者可走生命科学或网络安全验证计划。这与同日 OpenAI 把前沿模型 GPT-Ada 放进邀请制 Voyager 形成对照：Anthropic 选择「同价全民升级 + 分类器拦截敏感用途」，OpenAI 选择「按问题审批伙伴」。两种释放策略哪种误伤更小、能力扩散更可控，是接下来几个月最值得观察的行业变量。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 21 日 Anthropic 发布 Opus 5.6 与 Sonnet 5.6，同价上线全部平台，Sonnet 5.6 成为免费版默认，两模型进入 Claude Duet 并支撑 Claude 3D Builds，假期额度最高 2x。
- **为什么值得追踪**：旗舰与主力模型同价迭代、免费版默认跃升到近前沿档位，直接改变所有 Claude 用户的默认能力基线；CB-2 判定与预训练研究拦截则是前沿实验室把能力释放与访问控制绑定的标志性一步。
- **事实 vs 传闻/待验证**：发布、价格、平台、免费版默认与额度活动为官方明示、多家媒体同日报道的事实；全部 benchmark 分数、虚拟电脑/拼图等演示、CB-2 判定与防护有效性均为 Anthropic 自测或其委托评估，未经独立复现；官方承认防护初期偏严、会有误伤。
- **后续值得更新的证据**：独立 benchmark（如 AA）复测结果；防护误伤率与放宽节奏；真实工作负载下 Sonnet 5.6 的成本/质量；3D Builds 的实际使用反馈。
