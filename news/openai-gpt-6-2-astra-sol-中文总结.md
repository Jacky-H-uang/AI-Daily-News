# OpenAI 发布 GPT-6.2 Astra 与 Sol：旗舰降价 20%，但不在普通 ChatGPT 里

- **分类**：新闻 / 模型发布
- **机构**：OpenAI
- **发布日期**：2026-11-17
- **收录日期**：2026-11-18
- **原文链接**：https://openai.com/index/introducing-gpt-6-2-astra-sol/
- **配图**：![OpenAI 发布 GPT-6.2 Astra 与 Sol](images/openai-gpt-6-2-astra-sol.webp)

## 核心结论

OpenAI 11 月 17 日发布 GPT-6.2 Astra（旗舰，应对最难项目）与 GPT-6.2 Sol（日常高效），API 标识为 gpt-6.2-astra / gpt-6.2-sol，知识截止 2026 年 6 月 1 日。旗舰 Astra 定价 8 美元/百万输入 token、40 美元/百万输出 token，为 GPT-6 Astra（10/50 美元）的 80%，缓存输入 0.40 美元/百万（上一代为 1 美元）；Sol 维持 2/10 美元，与 GPT-6.1 Sol 相同。关键的上线范围：两款模型进入 ChatGPT Work 与 Codex，面向 Plus、Pro、Enterprise、Edu 用户，普通 Chat 不新增这两款模型；Pro 500 可用 Ultrafast 模式。基准均为 OpenAI 自述：Astra 在 Artificial Analysis Intelligence Index 最高 effort 下 62.1 分，Sol 57.3 分，仍低于 Claude Fable 5.2 的 64.6 分；独立观察者 Simon Willison 的鹈鹕骑单车测试显示，两款模型在“地图变机甲”任务上均未达到 Claude Fable 5.2 的干净程度，口碑褒贬不一。注意与昨日已推内容区分：昨日（2026-11-17）收录的是 OpenAI 科学博客首发、GPT-6 Astra 担任“标准模型候选定义”证明角色的事件，本次是独立的 GPT-6.2 模型发布。

## 降价的旗舰与不变的日常款：定价账怎么算

这次发布的定价信号很明确：旗舰降价，日常款不动。GPT-6.2 Astra 输入与输出 token 价格比 GPT-6 Astra 低 20%，缓存输入折扣更深（0.40 美元/百万，上一代为 1 美元），OpenAI 称这是驱动每任务成本下降的主要原因之一；GPT-6.2 Sol 则沿用 GPT-6.1 Sol 的 2 美元输入、0.10 美元缓存输入、10 美元输出。OpenAI 还强调，两款模型在高难度任务上用更少的输出 token 就能得到更好的结果，这对有用量上限的订阅用户同样重要。定价与上线范围已用 OpenAI 官方发布页核对。Pro 500 订阅者可用 Ultrafast 模式；Ultrafast 首次扩展到 Pro 200 订阅者，先从 GPT-6.2 Sol 开始；符合条件的 Enterprise 与 Edu 用户需工作区管理员开启后才能获得同样访问权限；开发者可通过 API 使用 gpt-6.2-astra 与 gpt-6.2-sol，Ultrafast 在发布时即对两款模型开放。

## 自家基准很强，独立榜单仍落后于 Fable 5.2

OpenAI 自述的基准成绩集中在专业工作与科学能力上：GPT-6.2 Astra 在 Agents' Last Exam 上比 GPT-6 Astra 高 5.2 分、成本不到其三分之一，比 Claude Fable 5.2 高 5.5 分、成本仅为其 5%；在 Terminal-Bench-Science 0.1 上比 GPT-6 Astra 高 9 个百分点、成本不到三分之一，并在 Vals Science Index 上创下新高；在 Harvey LAB-AA 法律任务上，Astra 的通过率超过 Claude Fable 5.2 的两倍多、成本约为其六分之一；在 GDPval v2 上比 GPT-6 Astra 提升 6.2 个百分点，同时输出 token 减少 22%；在 AA-Robotics v0.1 上 Astra 以 79 分领先。Sol 的定位是日常高效：在 Cognition FrontierCode 2.0 上与 Astra 相差不到 0.5 分、成本约为五分之一；在 LifeVal 日常任务评估上超过 GPT-6 Astra、成本约为七分之一。但综合榜单的口径更冷：Artificial Analysis Intelligence Index 最高 effort 下，Astra 62.1 分、Sol 57.3 分，Claude Fable 5.2 为 64.6 分。独立观察者 Simon Willison 的鹈鹕骑单车测试也显示，两款模型在“地图变机甲”任务上均未达到 Claude Fable 5.2 的干净程度。以上基准数字均为 OpenAI 自述或单点观察，未经独立复核；读的时候要把“自家专业基准”与“第三方综合榜单”分开看。

## 安全与对齐：网络能力再上台阶，防护也随之收紧

OpenAI 在发布页中花了相当篇幅讲安全。GPT-6.2 Astra 与 Sol 在网络能力上又向前一步：更有效地发现与利用漏洞、写出更安全的代码、给出更好的补丁，同时在多项评估上 token 效率显著提升；与 GPT-6 Astra 一样，两款模型都达到 OpenAI Preparedness Framework 下网络安全的 Critical 阈值，以及生物与化学能力的 High 阈值。随之而来的是更严格的防护：两款模型发布时对高风险网络安全协助的保障更紧，这会降低滥用风险，但也会限制部分合法的漏洞研究与安全测试工作流；OpenAI 表示将通过 Daybreak 把 GPT-6.2 模型带给防御者。此外，GPT-6.2 Astra 是 OpenAI 首个在外部发布的、达到 AI 自我改进（AI Self-improvement）High 阈值的模型，OpenAI 称其影响相当于给每位研究员配一位额外的高能力研究工程师助手，并为此加强了研究环境的隔离与监控，包括可暂停工作负载的 Control Room 系统。安全评级与防护措施均为 OpenAI 自述，完整结果与方法见随附的系统卡。

## 事实 vs 传闻/待验证

- **发生了什么**：OpenAI 11 月 17 日发布 GPT-6.2 Astra 与 GPT-6.2 Sol，API 标识 gpt-6.2-astra / gpt-6.2-sol，知识截止 2026 年 6 月 1 日；Astra 定价 8/40 美元每百万 token（缓存输入 0.40 美元），为上一代的 80%；Sol 维持 2/10 美元；上线 ChatGPT Work 与 Codex，面向 Plus、Pro、Enterprise、Edu 用户，普通 Chat 不新增这两款模型；Pro 500 可用 Ultrafast。
- **为什么值得追踪**：这是 OpenAI 旗舰模型第一次以“降价 20%”作为发布主线之一，配合更少的输出 token 用量，直接回应成本压力；同时把新模型限定在 Work 与 Codex，标志着 OpenAI 在普通 Chat 与专业工作场景之间做了更明确的区隔；Astra 的 AI 自我改进 High 阈值评级是后续安全讨论的新焦点。
- **事实 vs 传闻/待验证**：发布时间、定价、上线范围与 API 标识来自 OpenAI 官方发布页，已用原文核对；Agents' Last Exam、Terminal-Bench-Science、Harvey LAB-AA、GDPval v2、Artificial Analysis Intelligence Index 的分数均为 OpenAI 自述，未经独立验证；Simon Willison 的鹈鹕骑单车测试为独立观察者的单点结果，口碑褒贬不一，不能作为定论；与昨日已推的 GPT-6 Astra 科学博客事件不同，本次是独立的 GPT-6.2 模型发布。
- **后续值得更新的证据**：独立榜单（Artificial Analysis、LMArena）上的稳定排名；普通 Chat 用户是否、何时能用上这两款模型；Ultrafast 在 Pro 200 上的实际体验；GPT-6.2 系统卡的完整评估细节；Astra 的 AI 自我改进能力在实际研究中的表现与安全审查进展。
