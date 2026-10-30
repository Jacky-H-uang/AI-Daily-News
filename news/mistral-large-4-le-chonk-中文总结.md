# Mistral Large 4「Le Chonk」开放权重发布：万亿参数的开源编码与网络安全旗舰

- **分类**：新闻 / 大模型发布
- **机构**：Mistral AI（法国）
- **发布日期**：2026-10-29（此前 2026-10-06 为公开预览）
- **收录日期**：2026-10-30
- **原文链接**：https://www.pymnts.com/news/artificial-intelligence/2026/mistral-touts-cyber-capabilities-chonk-ai-model/
- **配图**：![Mistral Large 4](https://www.pymnts.com/wp-content/uploads/2024/02/Mistral-AI.jpg?w=620)（图片来源：PYMNTS 报道主图，Mistral 品牌图）

## 核心结论

Mistral 于 10 月 29 日正式开放其旗舰模型 Mistral Large 4（昵称 Le Chonk）的权重，定位是可自托管的开源编码与网络安全模型：约 1 万亿总参数、约 52B 激活参数，支持文本与图像输入。它的看点不只是规模，而是把“前沿能力 + 企业可完全持有”做成卖点，同时许可证留了一个 MaaS 例外——这决定了它到底算多“开放”。

## 从预览到正式版：三周加训换来了什么

官方称正式版在预览基础上又训练了三周。公司自述的基准包括：Cognition FrontierCode 2.0 约 19.7%（自称开源最佳）、Terminal-Bench 4.0 约 41%（较预览提升约 13 个点）、Artificial Analysis Coding Agent Index 约 48%，且每任务 token 用量较竞品少约 47%。网络安全方面自称 Artificial Analysis Cyber Index 约 51%，对恶意网络请求的平均拒绝率 96.6%。

## 开放，但有保留：许可证与部署方式

权重已上 Hugging Face（Mistral-Large-4-1T-A52B），API 定价约 $0.70 / 百万输入 token、$2.10 / 百万输出 token。许可证为修改版 MIT：可使用、微调、商用，但以 Model-as-a-Service 形式转售需另获商业许可。自托管、微调与做终端产品的团队不受此限，云厂商直接卖模型服务则要谈判。

## 发生了什么、为什么值得追踪、事实与自述如何区分、后续看什么

- **发生了什么**：Mistral 发布 Large 4 开放权重，面向编码与网络安全，强调自托管与可定制。
- **为什么值得追踪**：这是欧洲实验室在开源前沿上最直接的一次反击，也是企业“不想被第三方模型断供”诉求的具象化产品；同时它把网络安全能力从辅助功能推到旗舰定位。
- **事实 vs 公司自述/待验证**：权重发布、参数规模、定价与许可证条款是可核查的事实；全部基准成绩均为 Mistral 自报，尚待独立复现。高级渗透测试变体仍只对受审核的合作伙伴开放预览，其能力边界未公开。
- **后续值得更新的证据**：独立机构的复现基准、Hugging Face 主检查点的完整上线情况、企业自托管的实际成本与安全事件记录、MaaS 许可边界的官方澄清。
