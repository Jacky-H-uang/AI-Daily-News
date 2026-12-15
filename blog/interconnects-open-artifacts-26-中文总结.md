# Interconnects《开放工件 #26》：反开源监管最凶的一周，DeepSeek、Thinking Machines 与 Qwen 4 同日逼近前沿

- **分类**：博客 / 开放权重、AI 监管、模型生态
- **机构**：Interconnects（Nathan Lambert）
- **发布日期**：2026-12-14
- **收录日期**：2026-12-15
- **原文链接**：https://www.interconnects.ai/p/latest-open-artifacts-26-new-deepseek
- **配图**：![开放权重模型与监管围堵示意图](images/interconnects-open-artifacts-26.webp)
- **图片来源**：表达本条主题的示意图

## 核心结论

Nathan Lambert 12 月 14 日的《Latest open artifacts (#26)》把一周的开放模型动态与监管动态放在同一张图里：开放权重正遭遇「几年来最大一波反开源 AI 监管」，而同一天 DeepSeek 又发布新模型、Thinking Machines 的 Inkling-2 成为非限制许可下最强的美国开放模型、Qwen 4 也已到位。他的主张是开源阵营不能只要求豁免，要主动向立法者证明开放模型可以被做得更安全。具体法案：SAFE AI Act 讨论稿拟让训练算力超过 10^26 FLOPs 的开放权重模型，其微调/改版责任回溯到原始开发者，并含强制安全框架，作者判断可能演变为经 CAISI 的许可制；TRACE Act 已正式提交众议院，拟要求从 Hugging Face/GitHub 下载开放权重需 KYC 身份核验，中国等「countries of concern」模型自动纳入。作者判断两案在本届政府下极难通过，但州层面可能跟进。

## 能力侧：开放生态没有停步

文章盘点的同周发布密度很高。DeepSeek-V4.1-Flash-1214 当天发布，作者口径为 MIT 许可、550B MoE，预计是开放模型第二/三强且体积明显更小，coding 基准追赶闭源更快、Terminal-Bench Science 等科学任务仍落后，官方称内部 RSI 任务稳步提升。Thinking Machines 的 Inkling-2-Small 为 594B-A17B 多模态、Apache 2.0；Inkling-2-Mini 26.4B-A3.4B 用 looped transformer（中间层多次运行换有效深度），还放了 base model 与 Tinker 免费层。Qwen4-35B-A3B 是 MoE 加 20B n-gram embedding，GGUF 版据称增长极快；Kimi-K3.1-Pro 仍为多数基准最强开放权重，且 Moonshot 主动从 mid-training 与 RL 两阶段剔除 cyber 数据。另有 Ricursive AI 的 Ripple-65B-Preview 与 Reflection 放出的首个 activation probe。以上参数与排名为作者口径，部分未经官方模型卡逐项核实。

## 监管侧：责任回溯与下载 KYC 是两种不同的围堵

两部法案的机制不同：SAFE AI Act 攻的是责任链——原开发者为下游微调担责，等于让发布开放权重变成无限期负债；TRACE Act 攻的是分发链——下载要实名，开放权重的匿名可得性被取消。作者的反驳路径不是「开源无害」，而是承认风险存在、拿出安全证据与治理方案去换立法空间；Kimi 主动剔除 cyber 训练数据被他当作这种自律的样本。对国内读者，另一层含义是：即便法案不过，DoD 承包商禁用 DeepSeek 的口径可能扩至全部中国模型与联邦机构，开放生态的政治风险正在定价。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 14 日，Interconnects 发表开放模型周报第 26 期，盘点 DeepSeek 新版、Inkling-2、Qwen4、Kimi-K3.1-Pro 等发布与 SAFE AI Act、TRACE Act 两部针对开放权重的法案。
- **为什么值得追踪**：这是把开放模型能力进展与监管围堵放在同一框架里看的少有长文；责任回溯与下载 KYC 若有任一落地，都会改变开放权重的发布与获取方式。
- **事实 vs 传闻/待验证**：法案文本状态与模型发布为作者核查转述；「极难通过」是作者判断；550B、594B-A17B 等参数与「第二/三强」排名为作者口径，未逐项对官方模型卡核实。
- **后续值得更新的证据**：两部法案的委员会进展与州级跟进；DeepSeek 官方对权重许可与参数的确认；Inkling-2 与 Qwen4 的第三方基准；开放阵营的安全治理方案是否成形。
