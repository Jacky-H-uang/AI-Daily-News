# Cloudflare 把文档抽取模型 Clairic 开源：27B 与 9B 双版本，Apache-2.0 协议上架 Hugging Face

- **分类**：新闻 / 开源模型、Agent 基础设施
- **机构**：Cloudflare（Workers AI 超级智能团队）
- **发布日期**：2026-11-18
- **收录日期**：2026-11-20
- **原文链接**：https://blog.cloudflare.com/open-clairic/
- **配图**：![Cloudflare Clairic 开源](images/cloudflare-clairic-open-weight.webp)

## 核心结论

Cloudflare 11 月 18 日宣布，文档抽取模型 Clairic 的升级版（270 亿参数）与新推出的轻量版 Clairic-flash（90 亿参数）正式开源，权重以 Apache-2.0 协议上架 Hugging Face，同时托管在 Workers AI 上。Cloudflare 在博文开头自称“Cloudflare has become a neolab”（Cloudflare 已成为一家 neo lab），并把背后的前沿研究团队重新介绍为“Workers AI 超级智能团队”——此前该团队已发布过 Clef 模型，Clairic 是其第二款作品。Clairic 的定位很具体：不做通用聊天，而是把发票、收据、合同、租赁文件这类非结构化文档读准、抽成结构化数据。官方称内部评测中图片读取错误从 207 个降至 0，但同时承认目前还没有公开的抽取基准，这组数字是自测结果，不是独立验证。

## 重新设计的架构：并行抽取与专用计算头

这次的 Clairic 不是小幅迭代，而是推倒重做。预览版之后，Cloudflare 收到大量反馈，决定把“抽取”作为唯一焦点重构架构：普通文本与数字字段改用“并行槽位自回归生成”——每个字段用已写出的 token 决定下一个 token，到达结束标记即停，所有字段在同一个 serving 批次里并行推进；针对计算、估计与抽取场景，训练了能处理估算、预测、时长、推算日期与显式算术的专用计算头。接口保持了类型化 API 的设计：每次请求仍返回置信度分数、字符跨度与概率。新的 Clairic 还能读 PDF（预览版只能读图片），一次请求最多可含 4 张图片或 PDF 页面，行项目会以“描述、数量、价格成行”的方式返回。速度方面，官方称完整 HTTP 响应大多在 1 秒以内：新鲜文本字段 p50/p95 为 358/736 毫秒，新鲜图片字段 453/976 毫秒。

## 定价与开源：只收输入 token 的钱

定价上，27B 的 Clairic 为每百万输入 token 0.24 美元，9B 的 Clairic-flash 为 0.10 美元；为平滑切换，12 月 1 日前两者均按 0.10 美元的促销价计费，12 月 1 日后 Clairic 恢复 0.24 美元。Cloudflare 延续了“System One”定价原则：只对输入 token 收费，输出 token 的生成成本由自己承担。开源方面，两个模型的完整权重都已上架 Hugging Face，开发者可以在任何地方运行，而不只是 Cloudflare 的平台。官方的算盘写得很直白：钱不在“把模型藏起来”，而在托管与大规模服务上。市场反应上，Cloudflare 股价当日收于 300.91 美元，涨 5.66%。

## 事实 vs 传闻/待验证

- **发生了什么**：Cloudflare 11 月 18 日发布升级版 Clairic（27B）与新款 Clairic-flash（9B），权重以 Apache-2.0 协议开源上架 Hugging Face，托管于 Workers AI；新增 PDF 读取，单次请求最多 4 张图片或 PDF 页；定价 0.24/0.10 美元每百万输入 token，12 月 1 日前统一 0.10 美元；研究团队以“Workers AI 超级智能团队”名义重新亮相。
- **为什么值得追踪**：文档抽取是 Agent 落地的瓶颈环节——Agent 订票、处理发票的能力取决于它读单据的准确度；一个便宜、快速、开源的专用抽取模型如果被开发者采纳为默认文档阅读器，会成为 Workers AI 难以迁移的粘性负载。同时 Cloudflare 公开以“neo lab”自居，标志着一家基础设施公司正式把“造前沿模型”当作主业来讲。
- **事实 vs 传闻/待验证**：参数规模、开源协议、定价、延迟数字与评测表格均来自 Cloudflare 官方博客；“图片读取错误 207→0”、各项评测分数均为 Cloudflare 自测，官方自己承认尚无公开抽取基准可供对照；与 Liquid AI D1.2、Scaledown Extract 的对比同样是 Cloudflare 内部评测，仅供参考；股价涨幅来自市场数据。
- **后续值得更新的证据**：开发者是否在 Hugging Face 上真正用起来、出现多少微调版本；12 月 1 日促销结束后的付费转化；独立评测者用自己的文档跑出的准确率；超级智能团队的下一款模型是否如期出现。
