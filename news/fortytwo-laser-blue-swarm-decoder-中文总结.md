# 初创公司 Fortytwo 发布 Laser Blue：多个 DeepSeek 实例并行互评，宣称机器学习研究胜过前沿模型

- **分类**：新闻 / AI 创业公司
- **机构**：Fortytwo
- **发布日期**：2026-12-23
- **收录日期**：2026-12-25
- **原文链接**：https://siliconangle.com/2026/12/23/fortytwo-launches-laser-blue-says-it-beats-frontier-models-at-machine-learning-research/
- **配图**：![Fortytwo 官方图](images/fortytwo-laser-blue-swarm-decoder.webp)
- **图片来源**：SiliconANGLE 报道所附 Fortytwo 官方图

## 核心结论

群智能推理初创公司 Fortytwo（办公室在加州 Mountain View 与阿布扎比，2025 年 3 月完成 230 万美元 pre-seed）12 月 23 日发布首款通用模型 Laser Blue，宣称在机器学习研究任务上胜过前沿模型。它不是从零训练的新基座：核心是自研 Swarm Decoder，协调多个 DeepSeek V4.1 Flash 1214（开源权重）实例并行探索下一步、互相评估提案，再实时合并成一条推理链——一种新的 test-time scaling：让模型在生成时自我 steer，而不是只靠想得更久。Laser Blue 已通过 OpenAI 兼容 API 上线，企业也可本地部署；定位软件开发、工作流自动化、深度研究与科学问题求解。

## 卖点是 token 效率：早抓错误，少走弯路

联合创始人兼 CTO Vlad Larin 的论点是：推理模型最大的浪费是花 token 从自己的错误里恢复，「复杂任务上早抓一个错误能省几千 token」。Fortytwo 在 100 多个端到端软件开发任务上自测（以项目自带测试验证），每成功任务的 token 用量（含输入）最高比基座模型低 90%，自称 token 效率最高 10 倍。CEO Ivan Nikitin 则把叙事拉到「AI 研究正在用 AI 做，谁的研究能力模型最强谁定节奏」，并批评大实验室把最强研究能力留在内部。GPU 内核优化 KernelBench 上，Laser Blue 在「goal mode」下自称 CUDA 与 Mega 两项均为对比中最高，API 花费估计每任务不到 5 美元、比 Claude Sonnet 5.5 低约 90%。

## 脚注比标题重要：对比口径不对称

SiliconANGLE 明确点出：Laser Blue 用的是多轮代码精炼后的最佳成绩，前沿模型用的是公开榜单上无精炼轮次的分数——口径不对称，「胜过前沿模型」要打折看。全部数字为厂商自测，无独立评测，精确分数未完整公布。对小团队而言，这仍是一个值得追踪的路线样本：用开源基座 + 群协调层在推理时换效率，而不是拼预训练规模；但含金量要等第三方同口径复测。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 23 日 Fortytwo 发布 Laser Blue（Swarm Decoder 协调多个 DeepSeek V4.1 Flash 实例），OpenAI 兼容 API 上线、可本地部署；公司 2025 年 3 月融过 230 万美元 pre-seed。
- **为什么值得追踪**：neo lab/小初创用开源权重 + 推理时群协调挑战前沿模型，是「效率路线」对「规模路线」的又一注；阿布扎比 + 硅谷双办公室也契合海湾 AI 资本的布局。
- **事实 vs 传闻/待验证**：发布、架构思路与上线方式为事实；90% token 节省、KernelBench 最高分、每任务 <5 美元均为厂商自测，且 KernelBench 对比口径不对称（goal mode 精炼 vs 对手公开分数），未独立验证。
- **后续值得更新的证据**：第三方同口径基准（尤其 ML 研究与内核优化）；真实客户与定价透明度；是否开源 Swarm Decoder 或权重；新一轮融资。
