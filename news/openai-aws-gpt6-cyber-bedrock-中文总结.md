# OpenAI 与 AWS 扩大合作：GPT-6 Cyber 上架 Bedrock，附 2500 万美元额度

- **分类**：新闻 / AI 安全、企业 AI、云计算
- **机构**：OpenAI、AWS
- **发布日期**：2026-12-01
- **收录日期**：2026-12-03
- **原文链接**：https://www.thehindubusinessline.com/info-tech/openai-aws-expand-partnership-to-strengthen-cyber-security/article71767817.ece
- **配图**：![OpenAI 安全模型上架 AWS Bedrock 示意图](images/openai-aws-gpt6-cyber-bedrock.webp)
- **图片来源**：示意图

## 核心结论

2026 年 12 月 1 日，OpenAI 与 AWS 在 re:Invent 主题演讲上宣布扩大合作：OpenAI 的安全专用模型 GPT-6 Cyber 正式上架 Amazon Bedrock，面向符合条件的 AWS 客户开放；即将推出的 GPT-6.2 Cyber 也计划在 OpenAI 与 Bedrock 双平台同步发布。OpenAI 首席执行官 Sam Altman 表示，目标是今后所有安全模型都在两个平台同一天发布。OpenAI 同时出资最高 2500 万美元 AWS 额度，关键服务行业客户每家最高可得 5 万美元，用于发现软件漏洞、验证防御。双方还宣布联合前沿部署工程（FDE）计划，工程师直接进驻企业客户，帮助把 AI 应用部署到其 AWS 环境中。这是 OpenAI 前沿模型加速“多云化”的又一步：Bedrock 正在成为其安全模型的受控分发渠道。需要注意：GPT-6 Cyber 本身此前已通过 OpenAI 的 Daybreak 安全产品线推出（本仓库此前已收录），这次的新进展是它进入 AWS 的分发与计费体系，而非模型首发。

## 安全模型从聊天产品转向企业攻防基础设施

GPT-6 Cyber 的定位不是通用聊天模型，而是帮助授权安全团队在严格边界内发现、验证并修复软件漏洞的专用模型。Altman 的说法是，新模型不仅擅长找弱点，更擅长“从发现弱点迅速走到想出修复办法并部署”，这是他眼中值得乐观的一面。已点名的早期用户包括 JPMorgan Chase，另有 AlphaSense、Amgen、Autodesk 与 Box 在 Bedrock 上使用 OpenAI 模型。AWS 首席执行官 Matt Garman 在主题演讲中强调了 Bedrock 的数据隐私承诺：数据不出客户的 VPC，模型提供方看不到，默认情况下连 AWS 运维人员也无法访问——“没有其他主流推理服务商能做出这样的承诺”。联合 FDE 计划则是把双方工程师与客户团队拼在一起，在客户的代码与 AWS 环境里把应用真正跑起来，Altman 称早期团队已取得“非常有前景的结果”。

## OpenAI 的算力账：Graviton 提效，Agent 训练规模翻 10 倍

合作之外，Altman 与 Garman 还披露了 OpenAI 自身在 AWS 上的运行情况：OpenAI 称在 Graviton4 上运行 Apache Spark 作业的性价比提升了 20%，而 AWS 基础设施帮助其 Agent 训练规模在过去一年扩大至多 10 倍。这一细节值得留意：OpenAI 一边把模型卖进更多云，一边自己也是 AWS 算力的大用户——“多云分发”与“算力依赖”是同一枚硬币的两面。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 1 日，OpenAI 与 AWS 在 re:Invent 宣布扩大合作，GPT-6 Cyber 上架 Amazon Bedrock，面向符合条件的客户开放；GPT-6.2 Cyber 计划双平台同步发布；OpenAI 出资最高 2500 万美元 AWS 额度，关键服务行业客户每家最高 5 万美元；双方宣布联合前沿部署工程计划；JPMorgan Chase 已在 Bedrock 上使用 OpenAI 的安全模型。
- **为什么值得追踪**：安全模型正在从实验室里的红队工具变成企业攻防的基础设施，而 Bedrock 的受控分发（数据不出 VPC、统一计费）恰好是银行、医疗等受监管客户能接受的形态。OpenAI 把最敏感的一类模型交给 AWS 分发，也说明前沿实验室的“多云化”已从通用模型延伸到垂直安全模型。
- **事实 vs 传闻/待验证**：发布日期与场合、2500 万美元额度、每家 5 万美元、GPT-6.2 Cyber 同步发布计划、FDE 计划、JPMorgan Chase 等客户，均出自 The Hindu BusinessLine 2026-12-02 的报道，可核实。GPT-6.2 Cyber 尚未发布，性能与发布时间均未公布，不要写成已发布。GPT-6 Cyber 此前已通过 Daybreak 产品线推出，本次是分发渠道的扩展。额度计划的具体申领条件与截止日期未见于该报道，不要自行补充。
- **后续值得更新的证据**：GPT-6.2 Cyber 的正式发布时间与基准分数；2500 万美元额度的实际申领与使用情况；更多受监管行业客户在 Bedrock 上采用 OpenAI 安全模型的消息；OpenAI 是否把更多模型类别交给 AWS 分发。
