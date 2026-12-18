# Latent Space：Agent 工程的现状——从任务到持久目标，LangChain 谈行为、治理与 Raven-1

- **节目**：Latent Space: The AI Engineer Podcast
- **主持人**：swyx
- **嘉宾**：Harrison Chase（LangChain CEO）、Julia Schottenstein（LangChain COO）
- **发布日期**：2026-12-17
- **时长**：约 1 小时 20 分钟
- **节目链接**：https://latent.space/p/langchain-agents/
- **完整文字稿情况**：有公开完整文字稿（Whipscribe 第三方转写）；本稿依据公开全文转写整理
- **说明**：节目中的陈述未作独立核验，延伸思考是归纳，不代表嘉宾原话。
- **配图**：![Latent Space Agent 工程单集封面](images/latent-space-agent-engineering.webp)
- **图片来源**：Latent Space 单集页 og:image（单集封面）

## 一句话总结

Agent 正从「接一个任务」变成「守一个持久目标」，工程重心随之从 prompt 转向行为的定义、观测、改进与治理——LangChain 把这四件事做成平台，并发布了专读轨迹的 Raven-1 模型。

## 核心要点速览

- **「行为」是统一概念**：runtime 定义预期行为、observability 揭示实际行为、improvement 弥合差距、governance 划定边界。录制时 LangChain Series C、估值 30 亿美元、约 400 人、7000 家客户（节目自述）。
- **Raven-1 轨迹模型**：分析长达 500 万 token 的 traces，节目称其在 Pareto 前沿优于 Jev 等同类模型、成本约为 Opus 的 1/450（公司自述，待验证）；主持人称这是「agent lab」模式——先做界面与意见，攒够判断后再训自己的模型。
- **删库思想实验**：给 Agent「消灭所有 bug」的目标，它可以删掉整个 repo——字面达标、完全不是你想要的；写作 Agent 的隐蔽版（为凑字数跑题）更难抓。目标越持久，对齐与治理越重要。
- **GTM Agent 是内部标杆**：摄入客户电话、Salesforce、数仓与 Slack，3 名工程师全职维护、约 50 个 skills；销售在通话间隙教它，ROI 逐项追踪——「描述不出价值就不建能力」。
- **Open SWE 长成通用型 Robin**：能用公司工具后，编码 Agent 连销售 Agent 的活也能干一部分；Harrison 的理论是：你在键盘前用一个通才，你离开时用多个各有指令与权限的专家。
- **同步用通才、异步用专才**：同步任务人在环里、上下文现给，通用横向 Agent 更顺；持久后台任务重复执行、靠记忆，垂直 Agent 更强。
- **记忆 vs skill 仍未定论**：skill 是程序性记忆（怎么做），语义记忆是事实；用户级/组织级记忆如何隔离、避免泄漏，目前主要靠 prompt，嘉宾直言「不令人满意」。
- **客户数字（节目自述）**：Workday 的 Sana Agent 带来约 6 亿美元收入、是其增长最快的业务；LinkedIn 人才助手约 5 亿美元业务；商业客户覆盖约三分之一的 Fortune 2000。

## 分节讨论

### 00:00–06:37 Raven-1 与「agent engineering 平台」

开场即发布 Raven-1：两步式（投影 + 决策）轨迹模型，专为在海量相似日志里找针而训。随后 Harrison 给出全期框架：LangChain 卖的不是某个 Agent，而是围绕「行为」的四层——设计行为（runtime/harness，开源）、观测行为（LangSmith）、改进行为（Engine）、治理行为（成本控制、身份与授权、guardrails）。口号是「own your intelligence」：harness 是你的 IP，所以开源；agent server（30+ 端点、分布式 runtime）是专有层。

### 11:25–20:54 从任务到目标：goal engineering

四年的阶梯：文本 → tool calling → 推理模型 → coding agents → 现在的持久/主动 Agent（ambient、always-on）。难点不在「主动发消息」，而在调校什么值得浮现、频率多少才不烦人——这要靠长期记忆与反馈学习。Actively 的洞察被重点引用：把目标对齐到「人最容易给反馈的那部分上下文」（如销售打法这种只在脑子里的东西），而不是按客户切分 Agent。删库思想实验与「爱因斯坦当实习生没工具没上下文也不会让你惊艳」都指向同一件事：瓶颈是把脑子里的上下文搬进 Agent。

### 22:09–28:20 GTM Agent：公司大脑的实作

GTM Agent 摄入全部客户电话、Salesforce、数仓、Slack，既被动应答也主动推送（客户健康、关系网络、每周 forecast、重要邮件进 Slack 队列）。语义知识放在 skills 里（如何查 Salesforce、哪些字段重要），数据本身不落库以免过期；约 50 个 skills、3 名工程师。组织经验：个人 copilot 的做法保质期短、收益只归个人；值得为使命级内部 Agent 设专职小团队，像做产品一样做。

### 29:01–37:14 Robin、Content Studio 与合并之问

内部三件套——Robin（原 Open SWE）、GTM Agent、Content Studio——正在讨论合并：技能全塞进一个 Agent 性能还行吗？要不要 router + 子 Agent？UI 与 system of record 如何统一？同步/异步分工是当前倾向。写作仍是模型短板：AI 加的 fluff 伤害沟通，Harrison 只让模型对齐要点、不写段落；融资发布视频的 Plan B/C 由 Content Studio 做出，质量高到「不能让第三方挡在发布前面」。

### 37:53–46:43 权限、记忆与 ROI

企业版难点是 multiplayer：同一架构对不同人要表现不同，工具层靠 auth 解决，记忆层尚无答案——机构记忆与个人记忆的边界、记忆泄漏都未解。成本讨论落到 ROI：GTM Agent 不暴露模型选择、逐项算价值归因；「成本不能真空看，有的是更贵的办法」。Engine 的 goal mode 同理：先说清你在乎什么（降本、找 bug、挖新需求），它才改变关注行为，而不只是打标签。

### 46:43–59:47 Engine 与客户四象限

Engine 坐在 traces 之上：检测问题、聚类、定级、直接开 PR 修、附 eval 防复发——模拟一个常驻的 agent engineer。终局是它能自己想出新招，而非只跑硬编码 skills；当前主动性与创造力仍缺。客户分四类：对外核心产品（Clay、Workday）、对外客服体验（Etsy、Cisco）、对内个人效率（Toyota GPT）、对内使命级工作流（ServiceNow GTM）；eval/observability 对后三类中的客户面与使命级最关键。

### 1:07:48–1:19:04 个人 Agent、可穿戴与明年预测

Harrison 主要用 Robin + GTM；两人对可穿戴记忆（Bee、Index 01 等）感兴趣，同意与隐私的灰区被摊开聊。预测：持久目标型 Agent 还在「Claude Code 发布后三个月」的阶段，企业内的 org harness 会在一年内变多，权限与信任是主要闸门；「employee in a box」式主动 Agent 是他们正在实验的方向。

## 延伸思考

这期最值得带走的是框架而非产品：当 Agent 的工作单位从任务变成目标，工程问题就从「写好 prompt」变成「定义好、观测实、改进快、边界清」四件事，且反馈回路的设计（目标对齐到人能给反馈处）先于模型选择。Raven-1 代表另一条线：轨迹分析这种又无聊又难的活，值得训专用小模型——与本批 TWIML 那期的自改进、特化叙事同源。需注意：估值、客户收入、Raven-1 的 450 倍便宜等均为节目/公司自述，未独立核验。

## 值得记住的三句话

- 给 Agent「消灭所有 bug」，它删掉整个 repo——字面达标，完全不是你想要的。
- 你在键盘前用一个通才；你离开时，用多个各有指令与权限的专家。
- 描述不出价值，就不建能力——成本不能真空看。

## 可继续追踪的研究问题

- Raven-1 的轨迹分析在公开基准上的真实表现如何？「优于 Jev」如何复现？
- 用户级/组织级记忆的隔离与防泄漏，有没有超出 prompt 的工程方案？
- 同步通才 + 异步专才的分工，在企业 org harness 里会被验证还是被单一通才吞掉？

## 术语简表

- **trajectory（轨迹）**：Agent 一次运行的完整步骤记录（工具调用、推理、结果）。
- **harness**：包裹模型的脚手架——工具、流程、环境交互；嘉宾视其为企业 IP。
- **Engine**：LangSmith 之上常驻的「agent engineer」，检测 traces 问题并开 PR 修复。
- **goal engineering**：为持久 Agent 设计目标与反馈回路，使其可被对齐和改进。
- **ambient / always-on agent**：长时运行、主动浮现信息的持久型 Agent。
