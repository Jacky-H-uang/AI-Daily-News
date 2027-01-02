# 硅谷初创 Apodex 发布科学发现模型 Flash 1.0：200B MoE 激活约 7B，定价对标 DeepSeek

- **分类**：新闻 / AI 创业公司与模型发布
- **机构**：Apodex
- **发布日期**：2027-01-01
- **收录日期**：2027-01-02
- **原文链接**：https://www.prnewswire.com/news-releases/introducing-apodex-flash-1-0--the-first-foundation-model-of-2027--born-in-silicon-valley-and-built-for-scientific-discovery-302977212.html
- **配图**：![Apodex 公司视觉图](images/apodex-flash-1-science-model.webp)
- **图片来源**：PR Newswire 新闻稿配图

## 核心结论

硅谷 AI 公司 Apodex 于 2027-01-01 通过 PR Newswire 发布基础模型 Apodex Flash 1.0，自称「2027 年第一个基础模型」，定位科学发现：MoE 架构总参数 200B、解码时每 token 激活约 7B，从零训练，经 Apodex API 提供。定价与 DeepSeek V4.1 Flash 2026-12-29 公布的 API 费率完全对齐——未缓存输入每百万 token 0.15 美元、缓存输入 0.003 美元、输出 0.60 美元，且全天统一价、无高峰加价，公司称这得益于每 token 仅激活约 7B 参数。公司称九个月内组建了 100 多人的研究与工程团队、自建 GPU 集群并完成从零训练，在 Redwood City、西雅图与新加坡设有办公室。

## 分数来自强化学习之前的版本

新闻稿中最醒目的成绩是 FrontierPhysics（物理学家设计的智能体研究任务）4.00%，为其对比的六种配置中最高，高于 DeepSeek V4.1 Flash 1214 Max 的 3.10%；Terminal-Bench 4.1 得分 43.00%，高于 DeepSeek V4.1 Flash 1017 Max 的 32.32%；Artificial Analysis 智能指数 31 分，接近后者的 31.37。但关键限定写在稿件里：这些分数全部来自 Artificial Analysis 对 SFT 之后、强化学习之前早期版本的初步测试，正式发布的版本已完成强化学习，其真实分数尚未公布——因此这组数字只能当作 RL 增益的基线，不能当作发布版成绩。横向看也不占优：同一张表里 DeepSeek 1214 Max 的 AA 指数为 39.57、Amazon Ergo 为 35.07、Mistral 5 Nano 为 33.52，均高于 Apodex 的 31；Apodex 是对比中第二小的模型（其余配置 95B 至 1.1T），卖点在参数效率而非绝对分数。公司表示将发布完整结果与方法的技术报告。

## 为科学工作流而训：可执行研究环境与 TRACES

Apodex 的差异化叙事在训练方式：为生命科学、物理、地球科学与数学构建了数百万个可执行研究环境，把科学方法贯穿预训练、中期训练与后训练，并以自研 TRACES 框架评估模型使用工具、纠正错误、权衡竞争假设、跟随证据与识别自身结论边界的能力。目标场景是给科学家当研究助手——查文献、提出并检验假设、写与调试代码、分析数据、核验结论，例如追踪某条方程到实现它的代码、重跑计算并标出分歧点。这一「AI for Science 专用基础模型 + 对标 DeepSeek 的低价 API」打法，是 2027 年初 neo lab 创业的一个样本：不与前沿通用模型拼规模，而是拼垂直场景与单位成本。

## 事实 vs 传闻/待验证

- **发生了什么**：Apodex 发布从零训练的科学发现模型 Flash 1.0（200B 总参数、约 7B 激活），API 定价 0.15/0.60 美元每百万输入/输出 token，与 DeepSeek V4.1 Flash 费率对齐。
- **为什么值得追踪**：以极低激活参数对标 DeepSeek 定价、专攻科学研究工作流，代表 neo lab 从通用规模竞赛转向垂直场景与成本效率；FrontierPhysics 居首若能在发布版复现，说明专用训练环境确有增益。
- **事实 vs 传闻/待验证**：发布、规格与定价为公司公告；全部基准分数来自 RL 之前的早期版本且为初步结果，发布版（已完成 RL）无公开分数，AA 指数 31 在对比表中并不领先，团队规模与训练细节为公司自述，技术报告尚未发布。
- **后续值得更新的证据**：发布版的独立评测分数、技术报告中的方法与完整结果、真实科研团队的使用反馈、API 的可用区域与稳定性。
