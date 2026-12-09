# Meta 发布 Muse Ember 1.1：小模型更聪明还便宜 43%，但幻觉率也在上升

- **分类**：新闻 / 大模型发布
- **机构**：Meta
- **发布日期**：2026-12-08
- **收录日期**：2026-12-09
- **原文链接**：https://artificialanalysis.ai/articles/muse-ember-1-1
- **配图**：![Meta Muse Ember 1.1 示意图](images/meta-muse-ember-1-1.webp)
- **图片来源**：Artificial Analysis 报道配图

## 核心结论

Meta 12 月 8 日发布 Muse Ember 1.1，距离 Ember 1.0 发布仅约 4 周。这次升级同时做到了两件事：Artificial Analysis Intelligence Index 从 36.1 升至 40.8，每任务成本从 0.136 美元降至 0.077 美元（便宜约 43%），一举超过 Claude Haiku 5.5（36.5，0.411 美元/任务）与 GPT-6 Luna（27.9，0.152 美元/任务）；API 价格同步下调 30%，缓存降价 50%，并取消了长提示附加费。但硬币的另一面是：独立评测发现其幻觉率从 17.4% 升至 24.2%，知识仍是主要短板。便宜又聪明的“工人”模型，代价是更爱“编答案”。

## 智能与成本双杀：性价比曲线的帕累托前沿

Artificial Analysis 的数据显示，Ember 1.1（max 努力程度）在 Intelligence Index 上得分 40.8，是 30 分以上档位中最便宜的模型；GPT-6.2 Sol（low）同样得 41 分，但每任务成本 0.18 美元，是其两倍多。与自家旗舰 Muse Wonder（max，44 分，6.95 美元/任务）相比，Ember 1.1 只低 3 分，成本却只有约九十分之一。在编码 agent 基准上，Ember 1.1 在 Muse Code 中得分 46，甚至超过 Wonder 的 44 与 Ember 1.0 的 40，且每任务仅 0.08 美元——这是 Meta 把它定位为 agent 体系中“工人”小模型的底气。

## 降价与架构改进：长上下文不再三倍收费

Ember 1.0 的一个明显短板是：输入上下文超过 20 万 token 时，token 定价会翻三倍。Ember 1.1 做了架构改进，在 256K 上下文下的单位生成成本与前代在 48K 时相当。随之而来的降价是：输入 0.07 美元/百万 token（原 0.10）、缓存输入 0.002 美元（原 0.004）、输出 0.35 美元（原 0.50），且新价格适用于整个 100 万 token 上下文窗口，不再对长提示加收费用。模型已通过 Muse Code 与 Meta Model API 提供，12 月 15 日前免费使用，同时登陆 Google Cloud、Cloudflare、Oracle、OpenCode、OpenRouter、Vercel 与 Box。

## 幻觉率升至 24.2%：更聪明，也更敢“编”

Artificial Analysis 的评测指出，Ember 1.1 的知识仍是主要弱点：AA-Omniscience 准确率从 21.1% 升至 25.0%，但在同档模型中仍是最低；由于它比前代更愿意尝试回答问题，幻觉率从 17.4% 升至 24.2%。这是一个值得警惕的取舍：推理更积极、输出 token 更多（每任务从 84k 增至 96k），换来了更高的基准分与更低的单价，但事实性风险同步放大。对于把它当作 agent“工人”大规模部署的场景，幻觉率的上升意味着需要更强的外部校验与护栏。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 8 日，Meta 发布 Muse Ember 1.1，Artificial Analysis Intelligence Index 40.8（前代 36.1），每任务成本 0.077 美元（前代 0.136 美元）；API 输入 0.07 美元、缓存输入 0.002 美元、输出 0.35 美元/百万 token，降价 30%，缓存降价 50%，取消长提示附加费；12 月 15 日前免费；通过 Muse Code、Meta Model API 及多家云与聚合平台提供。
- **为什么值得追踪**：小模型正在成为 agent 规模化落地的成本决定项：Ember 1.1 以不到 Claude Haiku 5.5 五分之一的成本跑出更高分数，若幻觉问题可控，将直接冲击高频 agent 任务的模型选型；Meta 四周一次的迭代速度也显示了其在高效模型上的投入强度。
- **事实 vs 传闻/待验证**：指数分数、成本、价格与免费期均来自 Artificial Analysis 与 Neowin 的报道，可核实；幻觉率 17.4%→24.2% 与知识短板来自 Artificial Analysis 的独立评测，非 Meta 官方宣传口径，需在引用时区分。Claude Haiku 5.5 与 GPT-6 Luna 的对比分数同样来自该独立评测，而非三家厂商的官方口径。
- **后续值得更新的证据**：其他独立评测机构的复测结果，尤其是幻觉率与事实性表现；12 月 15 日免费期结束后的实际定价与用量；开发者社区在真实 agent 任务中的采用反馈；Meta 下一代 Ember 或 Wonder 的发布节奏。
