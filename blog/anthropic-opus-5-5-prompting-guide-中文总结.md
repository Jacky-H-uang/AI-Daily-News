# Anthropic：Opus 5.5 提示词指南——别再让它“使劲想”了

- **分类**：博客 / 模型使用、提示词
- **机构**：Anthropic（美国）
- **发布日期**：2026-11-12
- **收录日期**：2026-11-16
- **原文链接**：https://techtoheart.com/anthropic-says-your-old-claude-prompts-are-slowing-opus-5-5-down/
- **配图**：![Anthropic Opus 5.5 提示词指南](images/anthropic-opus-5-5-prompting-guide.webp)

## 核心结论

Anthropic 11 月 12 日发布了 Claude Opus 5.5 的官方使用指南，核心只有一句话：别再教模型怎么思考了，把力气花在说清楚要做什么上。Opus 5.5 已成为 Pro、Max、Ultra 与 Team 付费档位的默认模型，推理始终开启、并会按任务与 effort 档位自动调节深度；Anthropic 明确建议删掉“think hard”“think carefully”“step by step”这类旧式提示词，从 Medium 档起步，只在任务真正复杂或高风险时才上调。指南的背景是提示词范式的代际切换：2023–2024 年靠手写思维链，2026 年初引入自适应思考与 effort 控制，9 月 Opus 5.5 发布，11 月中旬默认化——Anthropic 等于官方宣布，上一代提示词习惯已经从“技巧”变成了“负担”。（本稿依据第三方对 Anthropic 指南的转述与解读整理，Anthropic 原文链接未在公开转述中完整给出，引用时以 Anthropic 官方发布为准。）

## 从“链式思考”到“内置推理”的转身

旧式提示词的问题，Anthropic 的解释很直白：它们让模型同时干两份活——解决问题，和表演一套“展示思考过程”的仪式。“think hard”这类指令会拖慢首个有用 token 的出现（模型要先处理一层额外的元指令），浪费 token 制造验证循环（反复检查、复述检查），却不增加任务本身的信息。Opus 5.5 的变化在于推理已经内建：它总是在回复前思考，并自己决定思考多深。Anthropic 的建议因此是反直觉的：提示词越短、越像一份交办单，效果越好。需要区分的是，这不是说“提示词不重要了”，而是说提示词的价值从“怎么想”转移到了“做什么、做到什么程度、什么时候停下来问我”。

## 四段式提示词公式：任务、完成标准、叫停条件、附件

指南给出的标准结构是四段式：Task（说清楚要建什么、分析什么、调试什么）、Done looks like（格式、受众、长度与成功标准）、Stop and ask if（哪一两个条件需要人工确认或信息缺失）、Attachments（上传原始材料而非转述）。一个好提示词的例子是：“把附上的产品简报改成发布备忘录；一页、面向高管、包含受众、价值主张、风险与下一步；定价或合规细节含糊时停下来问我；以 deck 与 CSV 为唯一事实来源。”对密集输入，指南建议直接贴截图、PDF 与 CSV，而不是把数字重新打进提示词——既省 token，又保留了原始结构。团队层面，指南建议把这套模板沉淀为共享规范，把品牌规则与文风要求放进 Claude Mods 或项目指令，而不是塞进每条提示词。

## Medium 起步，何时升级：effort 档位的使用手册

Anthropic 建议大多数工作从 Medium 起步：起草、分析、常规编程任务都先用 Medium；只有任务真正需要更多内部 deliberation 时才上调。High 档的触发信号是“Medium 给出了像样的答案，但不够可信”——比如反复跳过依赖、 gloss over 约束、产出看起来精致但经不起审查；X-High 则留给极少数高风险场景，如法律或金融边缘案例、安全敏感决策。需要提醒的是，高档位更贵，且不一定更好——Anthropic 的原话是，高档位“并不总能带来更好的结果”。据第三方转述，Anthropic 称 Opus 5.5 在 Medium 档的表现已可与上一代 Opus 5 的高档表现相当（具体口径以 Anthropic 原文为准）。同一周，Anthropic 的 Addy Osmani 还在 claude.dev 发布了选型指南《Which Claude model should you build with?》：大多数工作从 Opus 5.5（Medium）起步，Fable 5.2 只留给最难的技术项目与长时间无人值守任务，子 Agent 尽量放在更便宜的模型上——effort 是比换模型更精细的成本控制手段。

## 事实 vs 解读/待验证

- **发生了什么**：Anthropic 11 月 12 日发布 Opus 5.5 使用指南（七条提示词习惯），建议删掉旧式推理提示词、从 Medium 档起步；Opus 5.5 已成为 Pro、Max、Ultra、Team 的默认模型；Addy Osmani 11 月 9 日发布四模型选型指南。
- **为什么值得追踪**：这是大模型厂商第一次以官方指南的形式宣告“提示词工程”的旧范式过期——对每天用 Claude Code 与 Claude 工作的团队来说，提示词库、共享指令与团队规范都需要重审；Medium 优先的默认值也直接关系到 token 成本与响应速度。本仓库 11 月 11 日收录的 Anthropic 智能体记忆博客与本指南同属“怎么用好 Claude”系列，放在一起读更完整。
- **事实 vs 解读/待验证**：指南发布日期、七条习惯、四段式结构、Medium 默认、Opus 5.5 默认化与 $4/$20 每百万 token 定价，均来自 Anthropic 官方口径与第三方转述；“Medium 媲美上一代高档表现”为第三方转述的说法，未见到 Anthropic 原文逐字表述；“删掉旧提示词能省 token、提速”是 Anthropic 的主张与第三方解读的结合，实际收益因任务而异，未经本稿独立验证。
- **后续值得更新的证据**：Anthropic 是否公开 Medium 与 High 档的对照评测数据；Claude Code 用户对新提示词范式的实测反馈；其他厂商（OpenAI、Google）是否发布类似的“新提示词规范”。
