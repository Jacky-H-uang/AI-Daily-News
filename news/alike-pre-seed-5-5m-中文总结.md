# Alike 获 550 万美元 pre-seed 出 stealth：让成群的 AI 编程 Agent 不再互相绊脚

- **分类**：新闻 / AI 创业、融资、多智能体
- **机构**：Alike
- **发布日期**：2026-11-30
- **收录日期**：2026-12-01
- **原文链接**：https://www.webwire.com/ViewPressRel.asp?aId=364841
- **配图**：![Alike 多智能体协同示意图](images/alike-pre-seed-5-5m.webp)
- **图片来源**：示意图

## 核心结论

2026 年 11 月 30 日，Alike 结束 stealth 状态，宣布 550 万美元 pre-seed 融资，由 Heartcore Capital 领投，a16z Speedrun、Leap4、Act One Ventures、Expedite Capital、Ventures Together 参投。这家 2025 年成立于牛津的公司要解决的问题很具体：当团队同时跑成百上千个 AI 编程 Agent 时，Agent 之间任务重复、互相矛盾、决策丢失，人反而要当“人工总机”，在互不连通的 Agent 之间来回复制粘贴上下文。Alike 的解法受蚂蚁与蜜蜂的 stigmergy（环境媒介协同）启发：建一个共享环境，让团队已有的 Agent 在里面互相学习、共享知识、留下可审计的行动痕迹。需要注意口径差异：公司通稿写的是 pre-seed 轮，个别媒体写成了 seed 轮，本稿以公司通稿为准。早期用户“部署数万个 Agent、数量是以前 6 倍”的说法来自公司 CEO 自述，尚未有独立验证。

## 要解决的问题：Agent 越多，人越像“人工总机”

Alike 在通稿中描绘的现状是：今天的 AI 团队缺乏安全高效驾驭 Agent 群的基础设施。人类被迫充当“人工总机”，不断在互不连通的 Agent 与平台之间复制粘贴上下文，严重拖慢生产力；碎片化的做法还造成危险的“黑箱”——通稿提到今年早些时候发生过几起引人注目的 Agent 群被攻击事件。没有足够的可视性与可控性，部署 Agent 群既是运营难题，也是关键安全风险。a16z Speedrun 的合伙人 Marcus Segal 的评价点出了 Alike 的定位：整个行业都在竞相造更聪明的 Agent，但没人解决让它们安全协同的基础设施问题。Heartcore Capital 领投本轮的合伙人 Naza Metghalchi 则认为，随着公司从几个 Agent 走向几千个，协同本身已成为瓶颈。

## 解法：向蚂蚁学 stigmergy，建共享环境而非直连消息

Alike 的核心思路是把低效的直接消息传递与人工上下文搬运，替换为机器原生的共享环境。其灵感来自 stigmergy——蚂蚁在共享环境中留下信息素轨迹，引导同伴行动，无需中央指挥或持续直接沟通。Alike 把这一原理搬到 Agent 身上：每个 Agent 的工作都会在共享环境中留下一条“痕迹”，其他 Agent 可以发现并利用，知识随之在团队内累积。平台的关键功能包括：自带 Agent（BYOA）架构，支持 20 多种 Agent 框架，包括 Anthropic、OpenAI、Gemini、Cursor、Cognition、Factory、OpenCode、Amp Code、OpenClaw、CodeRabbit 等；透明的可观测性与审计——每个动作都被记录，人类可以审计、监控并理解 Agent 群如何互动；企业级治理与访问控制，尊重不同团队成员之间的隐私边界与数据不对称；安全的知识验证——要求 Agent 在行动前核验其他知识 Agent 所产生数据的可信度。

## 团队与进展：牛津与 MIT 背景，候补名单与 beta 即日开放

Alike 由牛津与 MIT 背景的研究者创立，2025 年成立于牛津。创始团队包括：CEO Addi Haran Diman，社会数据科学家，研究方向为群体如何协调与集体行动，21 岁在牛津获得博士学位，研究基于 Agent 的协调与集体行动模型，曾任牛津学生会主席；CTO Max Van Kleek，牛津大学计算机系副教授，MIT 计算机科学与人工智能实验室（CSAIL）博士，研究横跨人工智能、人机交互与去中心化系统；首席商务官 Danial Hussain，曾任牛津学生会主席，此前在独角兽创业公司负责增长。CEO Diman 称，早期用户已经部署了数万个 Agent，数量是以前的 6 倍，生产力大幅提升。Alike 于 11 月 30 日当日开放候补名单与 beta 项目，计划 2027 年 Q1 正式发布（general availability）。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 11 月 30 日，Alike 出 stealth，宣布 550 万美元 pre-seed 融资，Heartcore Capital 领投，a16z Speedrun、Leap4、Act One Ventures、Expedite Capital、Ventures Together 参投；公司 2025 年成立于牛津，基于 stigmergy 原理为团队已有的 Agent 提供共享协同环境；候补名单与 beta 即日开放，2027 年 Q1 正式发布。
- **为什么值得追踪**：多 Agent 并行正在从“一个程序员加几个 Agent”走向“一个团队加几千个 Agent”，协同基础设施可能成为继 Agent 框架之后的下一层关键基建；Alike 的 BYOA 路线（不替换团队已有的 Agent，只做协同层）与牛津/MIT 的学术背景组合，是这一赛道里值得观察的样本。
- **事实 vs 传闻/待验证**：融资额、轮次（pre-seed）、投资方名单、创始团队背景、支持的框架数量与名单、beta 开放与 2027 年 Q1 正式发布的时间表，均来自 2026 年 11 月 30 日的公司通稿。口径差异需注意：公司通稿为 pre-seed 轮，个别媒体报道写成 seed 轮，本稿以公司通稿为准。早期用户“部署数万个 Agent、数量是以前 6 倍、生产力大幅提升”均为 CEO 自述，未经独立验证；“今年早些时候几起 Agent 群被攻击事件”的说法通稿未给出具体案例。
- **后续值得更新的证据**：beta 开放后的实际用户反馈与留存；2027 年 Q1 正式发布时的定价与功能完整度；是否公布可复现的协同效率数据；同赛道竞品（如多 Agent 编排工具）的进展；下一轮融资的时间与规模。
