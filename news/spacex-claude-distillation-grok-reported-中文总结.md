# 据报道：SpaceX 被指用 Claude 蒸馏训练 Grok，Anthropic 投诉后切断访问

- **分类**：新闻 / 行业动向与模型蒸馏争议
- **机构**：SpaceX / Anthropic（据《纽约时报》报道，路透社转述）
- **发布日期**：2026-12-30
- **收录日期**：2026-12-31
- **原文链接**：https://www.reuters.com/business/media-telecom/spacex-covertly-used-anthropic-ai-train-grok-new-york-times-reports-2026-12-30/
- **配图**：![Claude 与 Grok 模型蒸馏争议示意](images/spacex-claude-distillation-grok-reported.webp)
- **图片来源**：主体示意图（原文无可用配图）

## 核心结论

据《纽约时报》12 月 30 日报道、路透社转述，SpaceX 工程师曾秘密使用 Anthropic 的 Claude 等模型训练自家聊天机器人 Grok——即用一个模型的回答训练另一个模型的「蒸馏」做法，这在 Anthropic 及多数公司的服务条款中被禁止。报道称，Anthropic 高层上月向 SpaceX 领导层投诉后，SpaceX 与特斯拉员工的 Claude 访问被通知「立即禁用」，涉及数百名员工用 Anthropic 模型训练 Grok 的项目被叫停。Anthropic 与 SpaceX 均未立即回应路透社的置评请求，相关细节目前仍属媒体报道、未经当事方确认。

## 一年多的「猫鼠游戏」：从个人账号到第三方服务

报道援引现任与前任员工称，SpaceX 用 Anthropic 模型改进 Grok 已持续一年多：工程师与数据标注员对比两个聊天机器人的回答，有时直接把 Claude 的回答上传进 Grok 训练。Anthropic 今年 1 月曾切断 SpaceX 的访问，此后部分工程师改用个人账号及 Blackbox AI 等第三方服务继续获取 Claude。据报道，其中一个项目计划收集 100 万条 Claude 逐步完成编程任务的示例用于训练 Grok 的编程模型，最终在约 10 万条时停下。报道还称，特斯拉员工数日后恢复访问，部分 SpaceX 工程师也恢复，但参与 Grok 训练者被永久切断；另有知情者称 Anthropic 获得了审计 SpaceX 如何使用其模型的权利。

## 既是对手又是房东：算力合同让争议更复杂

这场争议的背景是双方深度绑定的商业关系：Anthropic 今年与 SpaceX 达成协议，使用其位于孟菲斯的 Colossus 1 数据中心全部算力（逾 22 万张英伟达处理器、新增 300 兆瓦容量）支撑 Claude Code 等需求；据 Anthropic 上市文件披露的相关协议，其到 2029 年可能向 SpaceX 支付高达 1205 亿美元的算力费用。报道发布当日，SpaceX 股价盘中跌逾 3%，Anthropic 小幅走低。马斯克此前在与 OpenAI 的诉讼中曾作证称，用其他 AI 验证自家 AI 是「行业惯例」。

## 事实 vs 传闻/待验证

- **发生了什么**：《纽约时报》12 月 30 日报道 SpaceX 秘密用 Claude 蒸馏训练 Grok、Anthropic 投诉后访问被切断且相关项目叫停；路透社转述该报道，并注明双方未立即置评。
- **为什么值得追踪**：蒸馏是前沿实验室之间最敏感的竞争手段之一，这起事件把「条款禁止、行业普遍、执法靠发现」这一灰色地带推到台前，也牵动双方千亿美元量级的算力合作。
- **事实 vs 传闻/待验证**：蒸馏行为、访问切断的时点与范围、100 万条示例项目、审计权等细节均来自匿名员工与内部文件的媒体报道，未经 Anthropic、SpaceX 或特斯拉官方确认；股价变动为公开市场数据。后续回应可能修正报道中的归因与规模描述。
- **后续值得更新的证据**：Anthropic 或 SpaceX 的正式声明；审计安排与访问恢复范围的确认；是否出现合同索赔或诉讼；其他实验室对蒸馏执法的公开表态。
