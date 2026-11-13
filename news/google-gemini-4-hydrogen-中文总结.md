# 谷歌发布 Gemini 4 Hydrogen：快模型，主打编程与 Agent 工作流

- **分类**：新闻 / 大模型发布
- **机构**：Google DeepMind（美国）
- **发布日期**：2026-11-12
- **收录日期**：2026-11-13
- **原文链接**：https://blog.google/intl/en-in/products/introducing-gemini-4-hydrogen/
- **配图**：![谷歌 Gemini 4 Hydrogen](images/google-gemini-4-hydrogen.webp)

## 核心结论

Google DeepMind 11 月 12 日发布 Gemini 4 家族新成员 Hydrogen，定位高速执行模型，面向日常编程和多步 Agent 工作流。发布当天起，Hydrogen 在 Google AI Studio 全档、Gemini API、Gemini 应用、Google Search、Gemini for Business 全量上线，付费 Pro/Ultra 用户可在 Antigravity 中使用。定价为每百万输入 token 1.50 美元、输出 7.50 美元，100 万 token 上下文全程统一定价。Google 称，Hydrogen 在 Artificial Analysis Intelligence Index 上默认 high 档得 51 分、xhigh 档 54 分，超过更大的 Gemini 4 Argon（50 分）；任务完成速度比 Gemini 3.8 Flash 快 2.5 倍，Terminal-Bench 4.1 得分从 18.2% 升至 57%。Antigravity 同步推出 Orchestrator，可在同一会话内动态切换 Carbon 与 Hydrogen。这是 Gemini 4 家族 6 周内推出的第 3 个模型，与 11 月 11 日的 Gemini 4 Carbon、11 月 12 日的 Gemini Decision 1 是不同的模型。基准分数与速度均为官方自述，未经独立核验。

## 快模型定位：执行引擎而非深度推理

Hydrogen 的定位与 Carbon、Argon 形成分工：Carbon 与 Argon 负责深度、长程推理，Hydrogen 负责快速执行。Google 称，开发团队在实际工作中既需要前沿模型做架构判断、拆解疑难 bug，也需要一个快速、有纪律的执行模型来写代码、跑测试、验证改动，Hydrogen 就是为后者而生。它既可以独立承担日常工作，也可以与 Carbon、Argon 搭配，作为多模型工作流里的高效执行引擎。这一分工把"快"本身做成了产品卖点，而不是单纯的大模型降级版。

## 全量上线与统一定价

Hydrogen 发布即全量上线，覆盖开发者、企业与消费者三条线：开发者可在 Gemini API 与 AI Studio 使用，付费 Pro/Ultra 用户可在 Antigravity 中使用；企业可通过 Gemini for Business 的 API 或模型下拉菜单部署，也可在 Google Sheets 中使用；普通用户则在 Gemini 应用与 Google Search 中直接用到。定价上，100 万 token 上下文全程统一为每百万输入 token 1.50 美元、输出 7.50 美元，没有按上下文长度分档加价，这对长上下文的 Agent 任务是一个明确的成本信号。

## Orchestrator：同一会话内自动切换模型

Antigravity 同步推出的 Orchestrator，让多模型协作自动发生：它在同一会话内根据任务阶段动态切换模型，例如由 Carbon 统筹、Hydrogen 驱动工作与验证 Agent，在隔离工作区并行构建和测试改动。Google 称，在 Terminal-Bench 4.0 上，Orchestrator 达到接近 Carbon 的任务成功率，同时平均少用 24% 的配额、快 19% 完成。这一数字为 Google 自述。Orchestrator 的意义在于，模型选型从"一次选定"变成了运行时的动态决策，开发者不再需要在会话开始前就定死用哪个模型。

## 口径与待验证之处

- **发生了什么**：Google DeepMind 11 月 12 日发布 Gemini 4 Hydrogen，定位高速执行模型，面向日常编程与多步 Agent 任务；当天起在 Google AI Studio 全档、Gemini API、Gemini 应用、Google Search、Gemini for Business 全量上线，付费 Pro/Ultra 用户可在 Antigravity 中使用；定价每百万输入 token 1.50 美元、输出 7.50 美元，100 万 token 上下文全程统一定价；Antigravity 同步推出 Orchestrator，可在同一会话内动态切换 Carbon 与 Hydrogen。
- **为什么值得追踪**：这是 Gemini 4 家族 6 周内的第 3 个模型，Google 正在把模型家族按"深度推理—快速执行—决策输出"拆成多条产品线；快模型叠加 Orchestrator 的动态切换，可能改变 Agent 工作流的成本与速度结构；Hydrogen 全量铺开到 Search 与 Gemini 应用，意味着普通用户很快会在日常产品里直接感受到它。
- **事实 vs 公司自述/待验证**：发布、上线范围、定价、上下文长度、Orchestrator 的推出为事实（Google 官方博客）；Artificial Analysis Intelligence Index 51 分（xhigh 档 54 分）超过 Argon 的 50 分、比 3.8 Flash 快 2.5 倍、Terminal-Bench 4.1 从 18.2% 升至 57%、Orchestrator 少用 24% 配额且快 19%、Agent Arena 第 5 名、HLE-Diamond 58.8% 等均为 Google 自述或引用的基准结果，未经本稿独立核验。
- **后续值得更新的证据**：Hydrogen 在真实编程与 Agent 任务中的独立实测速度与准确率；与同档竞品的同口径对比；Orchestrator 在实际开发工作流中的采用情况与成本节省是否兑现；6 周内连推 3 个模型后，Gemini 4 家族的后续定价与产品线调整。
