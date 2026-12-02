# 英伟达发布 Nemotron 4 开源模型家族

- **分类**：新闻 / 开源模型、企业 AI、机器人
- **机构**：英伟达（NVIDIA）
- **发布日期**：2026-12-01
- **收录日期**：2026-12-02
- **原文链接**：https://www.globenewswire.com/news-release/2026/12/01/3412678/0/en/nvidia-open-models-advance-frontier-for-enterprises-and-industries.html
- **配图**：![英伟达 Nemotron 4 开源模型家族示意图](images/nvidia-nemotron-4.webp)
- **图片来源**：示意图

## 核心结论

2026 年 12 月 1 日，英伟达在 GTC Washington 宣布扩展开源模型阵容，核心是新的 Nemotron 4 开源模型家族：首款 Nemotron 4 Super 将于 2027 年初发布，英伟达称其在代码、数学、多语言基准上 token 吞吐最高提升 5 倍——这是官方宣称，未披露具体基准对照。同批发布的还有 8B 参数的决策模型 Nemotron 3.5 Decision（12 月中旬上线）、模型风险评估框架 Model Risk Bench，以及面向机器人、自动驾驶、数字生物学与表格数据的 GR00T 2、Alpamayo 2 Edge、CodonFM 5B 与 Kumo。需要注意：GR00T 2 本身已于 2026 年 11 月 10 日在 CoRL 发布时单独报道过，本次是它作为英伟达开源模型整体布局的一部分再次打包发布，并非 GR00T 2 首发。与亚马逊同日发布 Ergo 相呼应，美国两大算力巨头在同一天加码开放权重赛道。

## Nemotron 4 Super：为长程智能体准备的新架构

Nemotron 4 是面向长程代码与知识工作智能体的开源多模态模型家族，覆盖复杂规划、专业工作流与高频常规任务，支持企业用自有数据后训练、本地部署。英伟达称新架构让智能体在上下文增长时仍保持高速，并提升单 GPU 的并发服务能力；Nemotron 4 Super 将率先登场，其后还有 Ultra 与 Lightning 两个尺寸。官方宣称 Super 在代码、数学、多语言基准上吞吐最高提升 5 倍，但新闻稿未说明对照基线是上一代 Nemotron 还是同级竞品，也未公布具体基准分数，因此“5 倍”目前只能作为官方宣称引用。合作伙伴方面，CrowdStrike、微软、Rockwell Automation 与 Salesforce 报告称，用自有数据后训练 Nemotron 模型后准确率最高提升 60%、推理最高快 3 倍——同样是合作方报告，未经独立验证。Nemotron Coalition 新增 ReversingLabs、Veracode 等网络安全伙伴，以及 Mistral、NAVER、Nous Research、Perplexity 等原有成员，共同贡献数据与领域专长。

## Nemotron 3.5 Decision 与 Model Risk Bench：决策模型与风险框架

Nemotron 3.5 Decision 是 Nemotron 家族首个决策模型，8B 参数，计划 12 月中旬发布。它定位为“系统中的判断者”：在定义好的选项集合中快速准确地做选择——分类文档或工单、选择调用哪个模型或工具、判断拟议动作是否符合既定标准，并在复杂决策上决定何时升级给更大模型或人工。模型同样开放权重、可后训练，面向对延迟与成本敏感的企业应用。Model Risk Bench 则是新推出的模型风险评估框架，汇集英伟达、微软、思科、Hugging Face、MITRE、Scale AI 等多方贡献，覆盖网络安全、数据保护、内容、人类-AI 交互与偏见等维度，帮助企业评估并缓解模型风险；Artificial Analysis 也将其 Safety Index 对齐到新发布的企业模型风险管理分类体系。

## GR00T 2、Alpamayo 2 Edge、CodonFM 5B、Kumo：一次打包的行业模型

本次发布的行业模型覆盖四个方向。机器人方向是 GR00T 2——基于 NVIDIA Cosmos 的开放世界动作模型，能从人类视频与演示中学习灵巧操作并跨机器人本体迁移，可连续执行数分钟的多步操作；英伟达称在推理智能体的配合下，组装三种不同玩具的成功率至少达 97%（无推理智能体时为 71–84%），Nexuni、富士康、西门子正在测试。需要说明的是，GR00T 2 已于 2026 年 11 月 10 日在 CoRL 发布时单独报道过，本次为打包再发布，早期访问即将开放。自动驾驶与物理 AI 方向是 2B 参数的 Alpamayo 2 Edge，现已上线，让工业车辆、人形机器人、移动机器人与四足机器人实现自主导航，卡特彼勒、Windmill AI、Serve Robotics 等正在应用。数字生物学方向是与 Arc Institute 合作的 CodonFM 5B，现已通过 BioNeMo 提供，较上一代 1B 版本规模扩大 5 倍，用于发现沉默突变背后的癌症驱动因素等。表格数据方向是 Kumo 系列（含新的 Kumo Transaction 基础模型），DoorDash、Expedia、PayPal 已在用其做欺诈检测、推荐与需求预测。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 1 日，英伟达在 GTC Washington 宣布 Nemotron 4 开源模型家族（Super 2027 年初首发，其后有 Ultra 与 Lightning）、8B 决策模型 Nemotron 3.5 Decision（12 月中旬）、Model Risk Bench 风险评估框架，以及 GR00T 2、Alpamayo 2 Edge、CodonFM 5B、Kumo 等行业模型；Nemotron Coalition 新增 ReversingLabs、Veracode 等网络安全伙伴。
- **为什么值得追踪**：英伟达正在把开源模型从单一旗舰扩展成覆盖企业智能体、机器人、自动驾驶、生物学与金融风控的完整矩阵，且全部支持本地部署与自有数据后训练——这是它“卖芯片之外再卖生态”的关键一步。与亚马逊 Ergo 同日发布，也意味着开放权重已成为美国大厂的共同战略。
- **事实 vs 传闻/待验证**：发布日期与场合、各模型名称与发布时间表（Super 2027 年初、Decision 12 月中旬、CodonFM 5B 与 Alpamayo 2 Edge 已上线、Kumo 本周上线、GR00T 2 早期访问即将开放）、Coalition 新成员，均出自英伟达官方新闻稿，可核实。“吞吐最高提升 5 倍”“合作伙伴准确率最高提升 60%、推理最高快 3 倍”“玩具组装成功率至少 97%”均为英伟达或合作方自述，未披露对照基线与完整评估细节，未经独立验证。GR00T 2 并非本次首发，此前已于 2026 年 11 月 10 日在 CoRL 发布，不要写成首发。
- **后续值得更新的证据**：Nemotron 4 Super 2027 年初正式发布后的公开基准分数与独立评测；Nemotron 3.5 Decision 12 月中旬上线后的实际表现；GR00T 2 早期访问开放后的社区实测；Model Risk Bench 被企业的实际采用情况。
