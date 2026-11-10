# Meta 发布 Muse Ember：最便宜的轻量 Agent 模型，十美分跑一百万 token

- **分类**：新闻 / 大模型发布
- **机构**：Meta Superintelligence Lab（美国）
- **发布日期**：2026-11-09
- **收录日期**：2026-11-10
- **原文链接**：https://techcrunch.com/2026/11/09/meta-releases-muse-ember-a-new-lightweight-model-for-agent-execution/
- **配图**：![Muse Ember](images/meta-muse-ember.webp)

## 核心结论

Meta Superintelligence Lab 11 月 9 日发布 Muse Ember（muse-ember-1.0），称其为 Muse 家族最小、最经济的模型，专为智能体每天重复的高频工作设计：工具调用、编码子任务、路由、抽取与长文档解析。定价每百万输入 token 0.10 美元、每百万输出 token 0.50 美元，当天上线 Meta Model API 与 Muse Code。Meta 特别强调"每任务成本"：用 Artificial Analysis 的综合评分说明，Ember 比 Anthropic Haiku 与 OpenAI Luna 等竞品更便宜、也更聪明。这是模型竞争的风向变化：比拼的重点从"最强"转向"每任务最便宜"。

## 为重复劳动而生：轻量模型的定位

Ember 的定位非常明确：不争旗舰，只做智能体流水线里跑量最大的那一环。工具调用、编码子任务、路由分发、信息抽取、长文档解析——这些任务单次都不难，但一天要跑成千上万次，成本与延迟才是瓶颈。Meta 的打法是大小模型搭配：重型模型定规则，轻型模型去执行。用 Meta 自己的话说，"Muse Wonder plans, Muse Ember handles the volume"（Wonder 负责规划，Ember 负责跑量）。Ember 支持文本、图像、音频与视频输入，智能体可以直接读截图、图表、扫描文档，或处理语音备忘、会议录音与视频，不必再为每种输入另配模型。

## 价格锚点：比旗舰便宜一个数量级

每百万输入 token 0.10 美元的定价，让 Ember 与 DeepSeek V4.1 Flash、GLM 5.3 Flash 等开源竞品处在同一成本带，而按 Artificial Analysis 综合评分，它在智能上又压过同级对手。TechCrunch 的解读是：Ember 是 Muse 品牌下发布的第四款模型，此前有 4 月的中量版 Spark、8 月的开源孪生版 Glimmer、10 月的旗舰 Wonder，以及 9 月上线后反响超出预期的消费级产品 Muse Agent（本月刚推出 Spaces 与视频聊天等新功能）。从产品线看，Meta 正在补齐"旗舰—中量—轻量—开源"的完整矩阵，Ember 是其中负责把智能体成本打下来的关键一块。

## 口径与待验证之处

- **发生了什么**：Meta 11 月 9 日发布 Muse Ember，定价 0.10/0.50 美元每百万 token，上线 Meta Model API 与 Muse Code，支持多模态输入。
- **为什么值得追踪**：智能体规模化部署的胜负手正在从"模型多强"变成"每任务多便宜"；Ember 把这一指标推到新的低位，且与 Wonder 形成"规划—执行"的大小搭配。
- **事实 vs 公司自述/待验证**：发布、定价、上线渠道与多模态输入为事实（TechCrunch 报道）；"比 Haiku 与 Luna 更便宜且更聪明"引自 Artificial Analysis 综合评分，属第三方基准但评分方法与任务构成未经本稿独立核验；Meta 称 Ember 是"首个由 Muse Wonder Full 训练出的模型"之说未见于本次核实的报道，未予采信。
- **后续值得更新的证据**：Ember 在真实智能体流水线中的每任务成本与延迟实测；与 Haiku、Luna 在同任务上的独立对比；Muse Code 中的实际采用情况。
