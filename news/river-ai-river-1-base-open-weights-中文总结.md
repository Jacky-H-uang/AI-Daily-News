# River AI 四人 60 天训出 2.66T 开放权重基座 River-1-Base，Perplexity 数小时后宣布在其上后训练

- **分类**：新闻 / 开源大模型
- **机构**：River AI
- **发布日期**：2026-12-31
- **收录日期**：2027-01-02
- **原文链接**：https://www.kaupr.io/en/news/river-ai-builds-an-open-value-chain-against-the-ai-giants
- **配图**：![River AI 创始人 Igor Babuschkin](images/river-ai-river-1-base-open-weights.webp)
- **图片来源**：Igor Babuschkin 照片（报道配图）

## 核心结论

xAI 联合创始人 Igor Babuschkin 创办的 River AI 于 2026-12-31 发布开源权重基座模型 River-1-Base：总参数 2.66T、每 token 激活 52.8B、原生上下文 1,048,576 token，权重已上 Hugging Face，体积约 5.32TB。公司称该模型由 4 人团队约 60 天端到端建成，在自建数据中心 Kepler 的 2,304 张 NVIDIA GB300 上以 15.42T token 预训练，约耗 138 万 GPU 小时，按每小时 5.45 美元的示例市场价折算约 750 万美元。发布数小时后，Perplexity CEO Aravind Srinivas 宣布将在其上做后训练并上线 Perplexity Computer——这是「开放价值链」叙事的第一个具体注脚。

## 规格与自报基准：赢过 33T token 的 DeepSeek 基座

River-1-Base 是 MoE 架构，稀疏度约 50 倍，定位是严格的预训练基座而非指令微调的对话模型，面向想自有权重、做私有后训练的团队。公司在同一评测框架、贪心解码下与训练了 33T token 的 DeepSeek-V4-Pro-Base 做基座对基座对比，自报多项领先：SWE-bench Verified Func（执行型、232 题子集）59.91% 对 44.40%，MATH 4-shot 82.18% 对 71.24%，GPQA Diamond Base 57.07% 对 51.52%。公司还披露持续 MFU 57.3%、24 小时滚动 goodput 97.7%。这些数字若成立，意味着用约一半预训练算力达到了更强的基座能力，直接挑战「前沿模型必须靠千亿美元资本开支」的投资逻辑；但全部基准均为公司自测、无独立复现，且 SWE-bench 数字来自 232 题子集，不能与标准 agentic SWE-bench Verified 榜单直接比较。

## 开放的边界：许可证要求衍生模型保留 River 之名

权重虽可自由下载，许可证附带条件：任何下游衍生模型必须在名称中清晰保留「River」，并有类似 SaaS 使用条款的限制（如禁止绕过安全机制）。这使它处在「全开放」与「全封闭」之间的条件式开放地带。推理成本也不低：2.66T 总参数意味着部署仍需昂贵硬件，训练便宜不等于运行便宜。背景上，River AI 2026 年 8 月刚完成 11 亿美元融资，主打「个人 AI」；四个月内自建数据中心、自训模型、开放 API 并迎来 Perplexity 接入，被多位评论者读作美国对中国开源模型（DeepSeek、Qwen、Kimi）领先局面的回应，战略投资者 NVIDIA 也公开道贺。

## 事实 vs 传闻/待验证

- **发生了什么**：River AI 发布 2.66T 开源权重基座 River-1-Base（激活 52.8B、1M 上下文），权重上 Hugging Face；Perplexity 宣布将在其上后训练并集成进 Perplexity Computer。
- **为什么值得追踪**：四人 60 天、约 750 万美元算力估算若属实，将动摇「前沿能力只能靠巨额资本开支」的共识，并为美国开源阵营提供可与中国开源模型正面对标的基座；Perplexity 的接入是开放价值链能否成立的早期实证。
- **事实 vs 传闻/待验证**：参数、上下文、许可证条款与权重体积可查证；训练成本、MFU、Kepler 60 天建成、2 亿美元 ARR 及全部基准分数均为公司自报，未经独立核验，基准为基座对基座自测且 SWE-bench 用 232 题子集。
- **后续值得更新的证据**：第三方独立评测与复现、指令微调版的表现与推理成本、Perplexity 后训练版本的实际效果、许可证条件在商业衍生中的执行口径。
