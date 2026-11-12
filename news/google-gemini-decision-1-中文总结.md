# Google 发布 Gemini Decision 1：只给答案不写字的决策模型

- **分类**：新闻 / 大模型发布
- **机构**：Google（美国）
- **发布日期**：2026-11-11
- **收录日期**：2026-11-12
- **原文链接**：https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/
- **配图**：![Google Gemini Decision 1](images/google-gemini-decision-1.webp)

## 核心结论

Google 11 月 11 日发布 Gemini Decision 1，这是一个只输出结构化答案、不生成自然语言文本的决策模型，通过 Decisions API 提供。一次调用最多可回答 1000 个问题，输入上限 256K tokens，定价为每百万输入 token 0.10 美元、输出 0 美元。Google 称，在 16K 上下文内，端到端延迟为 150–250 毫秒，且几乎不随问题数量变化。该模型已在 Notebook、Stitch 和 Search 等 Google 内部产品中使用。值得注意的是，Google 并非首家推出此类产品的公司——Jev、OpenAI、Microsoft 的同类产品在前，Decision 1 是 Google 对"决策即服务"这一新赛道的跟进。基准成绩为 Google 自述：在 Artificial Analysis 的 Decision Index 上得 66 分。

## 只给答案不写字：决策模型的定位

Gemini Decision 1 的核心区别在于输出形态：它不写自然语言，只返回结构化答案。这一设计针对的是需要批量判断、分类、打分、筛选的场景——模型把推理留在内部，只把结论交给调用方。一次调用最多回答 1000 个问题，输入上限 256K tokens，定价每百万输入 token 0.10 美元、输出 0 美元。低价与批量并行，瞄准的是高频、大批量的决策调用，而不是单次深度对话。

## 延迟几乎不随问题数变化：速度是卖点

Google 给出的延迟数字是端到端 150–250 毫秒，且在 16K 上下文内延迟几乎不随问题数量变化。需要注意这一表述的适用范围是 16K 上下文内，不应写成在 256K 输入上限下也一样。批量问题数增加而延迟基本不变，意味着并行决策的边际成本很低，这正是决策类 API 与通用聊天模型在工程形态上的分水岭。

## 已在内部产品落地：从自用到对外开放

Decision 1 并非只停留在发布阶段：Google 称该模型已在 Notebook、Stitch 和 Search 等内部产品中使用。内部落地在先、对外开放 API 在后，说明模型已在真实产品流量中跑过一轮。另一方面，Jev、OpenAI、Microsoft 的同类产品已经在前，Google 此番入场更多是补齐产品线，而非开辟全新品类；竞争的焦点将落在批量决策的准确率、延迟与价格上。

## 口径与待验证之处

- **发生了什么**：Google 11 月 11 日发布 Gemini Decision 1，通过 Decisions API 提供；一次调用最多回答 1000 个问题，输入上限 256K tokens，定价每百万输入 token 0.10 美元、输出 0 美元；Google 称在 16K 上下文内端到端延迟 150–250 毫秒且几乎不随问题数变化；该模型已在 Notebook、Stitch 和 Search 等 Google 内部产品中使用。
- **为什么值得追踪**：决策模型把"批量判断"从通用聊天模型中拆出来，成为独立的产品形态；低价与批量并行可能改变分类、打分、筛选类任务的成本结构；Jev、OpenAI、Microsoft 的同类产品在前，Google 的入场将推动这一赛道的基准与价格竞争。
- **事实 vs 公司自述/待验证**：发布、API 形态、问题数与输入上限、定价、内部使用情况为事实（Google 官方博客）；端到端 150–250 毫秒、延迟几乎不随问题数变化、Artificial Analysis Decision Index 66 分为 Google 自述/引用的基准结果，未经本稿独立核验；16K 上下文内的延迟表述不应外推至 256K 输入上限。
- **后续值得更新的证据**：Decision 1 在真实批量决策任务中的独立实测准确率与延迟；与 Jev、OpenAI、Microsoft 同类产品的同口径对比；开发者在 Notebook、Stitch、Search 之外的实际采用情况。
