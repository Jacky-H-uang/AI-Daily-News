# Hugging Face 推出 ARD 1.0 与 Banyan：让 agent 先找到数据，再去源头取数

- **分类**：博客 / Agent 基础设施
- **机构**：Hugging Face
- **发布日期**：2026-12-30
- **收录日期**：2027-01-02
- **原文链接**：https://huggingface.co/blog/agentic-resource-discovery
- **配图**：![Hugging Face 办公室](images/huggingface-agentic-resource-discovery-banyan.webp)
- **图片来源**：Hugging Face 办公室照片

## 核心结论

Hugging Face 宣布 Agentic Resource Discovery（ARD）到达 1.0，并上线建在其上的数据发现服务 Banyan。思路是把「找工具、找技能」的那套运行时发现机制扩展到数据：agent 不再把成千上万个工具说明塞进上下文，也不用硬编码每个数据源，而是先检索到描述变量的目录条目，再直达发布方 API 取实时数字。Banyan 目前覆盖 12.5 万个以上公开变量，来自 SEC、世界银行、Eurostat、美国人口普查等发布方。

## ARD 1.0 稳定了什么：目录、词表与联邦

ARD 1.0 把协议收敛为三块：一是统一的 AI Catalog 条目模型（`ai-catalog.json`），带发布方绑定的标识与信任清单，记录贡献者身份、来源与合规声明；二是用 JSON-LD 开放词表承载领域元数据，注册表可索引过滤而不必改核心规范；三是内置联邦，注册表提供 HTTP `POST /search` 基线，可跨上游服务联邦查询并保留来源归属、把凭据限定在各自边界内。因为条目按媒体类型键控，同一发现层既能浮现 MCP 服务器与 Agent Skill，也能浮现数据集。

## OKF 描述数据本身，Banyan 只存「说明书」不存表

与 ARD 配套的 Open Knowledge Format（OKF）负责描述数据：变量测什么、单位与注意事项、来自哪里、如何查询，用 Markdown 加 frontmatter 写成模型易读的「变量卡」。Banyan 不复制底层表格，只索引这些说明；agent 拿到确切概念名、URL 模板与口径陷阱后，直接调用 SEC EDGAR、世界银行等原始发布方。原文示例中，agent 无需预置任何连接器，就查清了 Apple 2023 财年研发支出与西班牙全国研发支出的对比。同一协议也适用于私有目录：企业可在防火墙内自建 ARD 端点，联邦查询公开注册表，私有数据不离开自家仓库。

## 评测数字亮眼，但出自 Hugging Face 自家测试

在 Hugging Face 自己的评测中（18 道多步公开数据题、每模型五轮、每种设置 720 次尝试），接入实时发现后平均墙钟时间下降 65%（130.8 秒降至 45.9 秒），agent 上下文与输出 token 下降 56%，平均推理成本下降 50%，且各模型准确率持平或提升。机制上这说得通：省掉的是模型反复试探陌生 schema 的轮次，小模型受益尤其明显。Banyan 的 MCP 端点可直接接入、无需 API key，12.5 万变量的索引跑在一个标准 CPU Space 上。

## 事实 vs 传闻/待验证

- **发生了什么**：ARD 协议发布 1.0，Banyan 数据发现服务在 Hugging Face 上线并与既有 Discover 端点联邦，覆盖 12.5 万+ 公开变量。
- **为什么值得追踪**：这是把 agent 的「能力发现」从工具层推进到数据层的标准化尝试；OKF 变量卡加直达源头的模式，可能成为数据型 agent 的默认接法。
- **事实 vs 传闻/待验证**：协议结构、变量规模、MCP 端点无需 key 为官方发布内容；65%/56%/50% 的效率提升来自 Hugging Face 自家评测（18 题规模），未经第三方复现，推广到其他任务分布时需打折。
- **后续值得更新的证据**：第三方在更大题集上的复现结果；是否有其他注册表实现 ARD 1.0 并与 Banyan 联邦；私有目录部署的真实案例。
