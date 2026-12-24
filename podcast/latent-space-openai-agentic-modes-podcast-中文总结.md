# Latent Space × OpenAI VB Srivastav：用 Agent 的三种新方式——Persistent、Skydive 与 Dots

- **节目**：Latent Space
- **主持人**：Richard MacManus（本期访谈长文作者）
- **嘉宾**：Vaibhav "VB" Srivastav（OpenAI EMEA 开发者体验与社区负责人）
- **发布日期**：2026-12-23
- **时长**：官方页未标注（访谈长文形式发布）
- **节目链接**：https://latent.space/p/openai-agentic-modes/
- **完整文字稿情况**：未找到完整文字稿，本稿为简介版、内容较薄——依据 Latent Space 官方访谈长文全文（含嘉宾引语与分节）整理，非逐字稿。
- **说明**：节目中的陈述未作独立核验，延伸思考是归纳，不代表嘉宾原话。
- **配图**：![Latent Space 本期封面：VB Srivastav 与三种 Agent 模式](images/latent-space-openai-agentic-modes.webp)
- **图片来源**：Latent Space 本期官方封面图（latent.space 单集页）

## 一句话总结

OpenAI 一个月内推了三种与 Agent 交互的新模式：Persistent Mode 让单个任务在一个「巨型回合」里跑数小时到一天以上，Skydive 把 Computer Use 提速约 10 倍做同步协作，Dots 个人 Agent 则接管晨间简报、PR 盯守与日历排块——共同点是交互单位从「一问一答」变成「持续状态」。

## 核心要点速览

- **Persistent Mode 解决「早停」**：一年前模型最多专注 30–45 分钟就放弃；goal mode 靠多回合推进、回合间丢上下文，是「创可贴」。Persistent 把整个任务展开成一个 singular gigantic turn，边跑边推理进度，在 Codex 与 Responses API 可用。
- **无聊任务才是真拐点**：除了 3D 视频生成这类演示，代码迁移、代码库升级、安全审计等「boring tasks」出现明显 inflection；VB 用它从 OpenAI 开发者文档删掉 2–3 万行代码（组件抽象对齐与复用）。
- **长跑前先定义「好输出」**：视觉任务好定义（长得像 X/Y），重构、冷启动提速等要先下沉到「到底测什么、什么算好、什么算坏」，再放手；配合 AGENTS.md 护栏与 Slack/GitHub/Linear 讨论上下文。
- **Skydive 是同步模式**：语音优先的 Computer Use，约 10 倍速（节目口径；硅谷101 称 17–26 倍），底层 GPT-6.1 Terra，ChatGPT 桌面端部分付费计划可用。工程师已用它跨版本 QA、从不同用户视角看新设计——像「能聊整个代码库、同时快速执行指令的队友」。
- **Skydive 的两大 gotcha**：隐私（需直播桌面流）与成本（token 极密集）；成熟度在三者中最低，取决于 2027 年成本下降与隐私缓解。
- **Dots 的日常用法**：VB 每天早上给自己的 dot（名叫 Max）打 5 分钟电话，听过去 12–24 小时简报（合并的 PR、Slack 优先级、待回邮件），只让它起草不代发；它还维护个人站点、自动在日历找 15 分钟块排任务，并常驻盯 PR 的 CI、报错自动修——本质是 EBP/助理的活。

## 分节讨论

### Persistent Mode：从多回合到一个巨型回合

GPT-6.3 Astra 的 persistent mode（Codex 与 Responses API）允许单个任务独立工作数小时、有时超过一天，运行中持续推理任务进度。VB 称这是 agentic coding 的实质演进：旧问题是模型半小时就早停，goal mode 用预定义目标多回合推进，但回合间上下文有损；persistent 直接取消小回合。应用上他强调「无聊任务」的拐点——迁移、升级、安全审计，并给出自用案例：删掉开发者文档 2–3 万行代码。

### 长任务如何验证

主持人追问：跑数小时是否意味着要更认真设计运行中的验证？VB 的回答是先定义好输出：视觉类容易，重构类要提前想清度量——冷启动省几秒、API/推理引擎优化，到底测什么、好坏边界在哪，想清后就让 Agent 自己跑。另加 AGENTS.md 指导与护栏、给它相关讨论的访问权。

### Skydive：同步工作流

Skydive 本月发布，约 10 倍速 Computer Use，语音设计但可用文本，底层 GPT-6.1 Terra（2026 年 10 月发布、为快速 computer use 而造），Mac/Windows ChatGPT 桌面端部分付费计划可用，英欧更受限。VB 的例子：让它找并删一批大文件，省去逐文件夹翻找。OpenAI 内部工程师用它探索与编排工作流（如跨版本 QA）；最闪光的是同步场景——做新设计时让它从不同用户视角看。他把 Skydive 比作能聊整个代码库又能快速执行多条指令的队友，是「always-on agent 就在你面前」的下一步。但隐私（桌面直播流）与成本（token 密集）是明显短板。

### Dots：助理 + 杂活

个人 Agent 是 2026 年大趋势（Claude Duet、Grok Bot、dots）。VB 晨间 5 分钟电话简报、只起草不代发、全天盯 Slack、个人站点汇总待审 PR/待回的人/待跟进想法、自动排日历块——这些原是 EBP 的工作。编程侧则让 Max 盯所有 PR 的 CI， standing instruction 是 CI 报错就在 PR 内修掉。

### 三种模式的定位

节目收尾判断：dots 用法仍在探索中，晨间电话值得 PR 过载的人试；persistent mode 是 2027 年 AI 工程大趋势（无论哪个 harness），关键是出发前定义好输出；Skydive 最不成熟，若成本降、隐私缓，语音+快速 computer use 会让同步工作流变常见。

## 延伸思考

三种模式其实是同一件事的三个时间尺度：Persistent 是「小时—天」的异步长跑，Skydive 是「秒级」同步共驾，Dots 是「全天常驻」的背景助理。它们共同把瓶颈从模型能力挪到人的定义能力——好输出的度量、护栏、授权边界（只起草不代发、CI 内自修）都要人先写清。对研究者而言，persistent 的「单巨型回合」与 Kradle 那期「快迭代胜过 galaxy-brain 计划」形成对照：长跑内部仍需频繁自我修正，只是修正不再经人回合中转。

## 值得记住的三句话

- Persistent mode 本质上是把整个任务展开成一个 singular gigantic turn。（嘉宾原话大意）
- 先花足够时间定义什么算好输出，然后就让 Agent 自己跑。（嘉宾原话大意）
- Skydive 像一个能聊你整个代码库、又能以极快同步方式执行指令的队友。（嘉宾原话大意）

## 可继续追踪的研究问题

- Persistent 长跑的成本/收益曲线：数小时任务的 token 消耗与成功率如何随任务类型变化，何时该中途叫停？
- 「好输出」定义能否半自动生成（从测试、指标、历史 PR 学习），还是仍是人的手艺活？
- Skydive 桌面流的隐私架构：本地过滤、区域遮罩、企业合规如何落地，成本何时降到日常可用？
- Dots 类常驻 Agent 的授权分级（起草 vs 代发、修 CI vs 合并）有没有可迁移的权限模型？

## 术语简表

- **Persistent Mode**：GPT-6.3 Astra 在 Codex/Responses API 的长跑模式，单任务一个巨型回合跑数小时至一天以上。
- **Goal Mode**：此前靠多回合朝预定义目标推进的模式，回合间丢上下文。
- **Skydive**：OpenAI 语音优先的快速 Computer Use 产品，底层 GPT-6.1 Terra。
- **Dots**：OpenAI 个人 Agent，可常驻处理简报、消息、PR 与日历。
- **AGENTS.md**：项目级 Agent 指导与护栏文件。
