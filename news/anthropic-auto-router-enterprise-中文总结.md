# Anthropic 为部分 Claude Enterprise 组织测试 Auto 模型路由：不用再手动选模型

- **分类**：新闻 / 企业 AI、模型路由
- **机构**：Anthropic
- **发布日期**：2026-12-07
- **收录日期**：2026-12-09
- **原文链接**：https://www.testingcatalog.com/anthropic-tests-auto-router-for-claude-enterprise-in-private-beta/
- **配图**：![Anthropic Auto 路由示意图](images/anthropic-auto-router-enterprise.webp)
- **图片来源**：示意图

## 核心结论

Anthropic 12 月 7 日起为部分 Claude Enterprise 组织测试 Auto 模型路由（私人内测）。Auto 读取新对话的首条消息，自动在 Opus 5.5、Sonnet 5.5、Haiku 5.5 之间选择最合适的模型，还可选努力程度；不收路由费，按选中模型正常计价；Anthropic 称测试中总体支出大致持平。值得注意的是，Anthropic 明确表示不保证会更广泛推出——这是一次有保留的试探，而非既定的产品路线。

## 路由规则：复杂任务走 Opus，日常走 Sonnet，短任务走 Haiku

根据 Anthropic 帮助中心文章与隐藏页面信息，分流规则大致是：多步骤或高风险任务（如视觉设计与幻灯片、编码与数据分析）走最强的 Opus 5.5；日常写作与文档（起草、标记、合同、财务会计、数学统计、工具操作、联网查询、图片/视频/PDF 编辑）走 Sonnet 5.5；短任务（数据提取、简短摘要、打标签、改错别字、培训材料、聊天）走最轻的 Haiku 5.5。路由表以 11 月 17 日版本为准，内测期间可能调整。如果 Claude 无法识别任务类型，对话会从成员的常用模型开始；成员仍可随时手动切换到任何有权限的模型。

## 成本与权限：不收路由费，但会改写原有权限

Auto 不收路由费，对话按被选中模型的正常价格计费。Anthropic 称，在测试中各组织的总体支出大致持平，但因组织而异：原本倾向选小模型的组织可能略微多花钱；具体取决于工作组合——Auto 选了比用户平时更大的模型时成本上升，选了更小的则下降。权限方面值得注意：开启 Auto 后，成员无需原有角色授权即可获得全部三个模型，Auto 会覆盖其模型与努力程度授权；Fable 与 Claude Code 保持原有授权不变，模型集合不可配置。管理员可在“组织设置 → 模型”中为整个组织或自定义角色开启，并在分析中查看 Auto 模型页面；开启 Efficient mode 的角色无法使用 Auto。

## 适用范围与不确定性：仅统一版 Claude，不含 Claude Code

Auto 仅适用于统一版 Claude，不适用于独立的 Cowork 与聊天产品，也不适用于 Claude Code。为保持提示缓存，对话通常会停留在 Auto 选定的模型上，只有在成员切换模型、缓存过期或对话压缩时才会更换。Anthropic 明确表示 Auto 可能不会更广泛推出——这意味着它目前更像一次受控实验，而非面向所有 Enterprise 客户的既定功能。TestingCatalog 的分析还指出，Anthropic 是否为此专门训练了一个决策模型仍是推测：路由可能只是廉价的分类步骤，也可能是一次优化过的 Claude 调用。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 7 日起，Anthropic 为部分 Claude Enterprise 组织测试 Auto 模型路由（私人内测）；Auto 读取新对话首条消息，在 Opus 5.5、Sonnet 5.5、Haiku 5.5 之间自动选择并可选努力程度；不收路由费，按选中模型正常计价；仅适用于统一版 Claude，不适用于 Claude Code；Anthropic 明确表示不保证会更广泛推出。
- **为什么值得追踪**：模型路由是企业 AI 成本控制的关键一环：Cursor、GitHub Copilot 等竞品已在用路由分类器，Anthropic 跟进意味着“选模型”正从用户负担变成平台能力；若 Auto 证明能持平甚至降低成本，可能改变企业采购与配额的设计方式。
- **事实 vs 传闻/待验证**：内测范围、路由规则、计费方式与适用边界来自 Anthropic 帮助中心文章与隐藏页面信息，经 TestingCatalog 报道，可核实；“总体支出大致持平”为 Anthropic 在测试中的自述，且其自身承认因组织而异。关于 Anthropic 是否训练了专门的决策模型，TestingCatalog 明确标注为推测，不宜当作事实。
- **后续值得更新的证据**：Anthropic 是否宣布扩大内测或正式推出；参与内测组织的实际成本变化数据；路由准确率与用户手动切换频率；与 Cursor、GitHub Copilot 等路由方案的效果对比。
