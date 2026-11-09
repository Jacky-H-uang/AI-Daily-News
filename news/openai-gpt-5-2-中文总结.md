# OpenAI 发布 GPT-5.2：GDPval 首次追平人类专家，同日还推出了 GPT-5.2-Codex

- **分类**：新闻 / 大模型发布
- **机构**：OpenAI（美国）
- **发布日期**：2026-11-09
- **收录日期**：2026-11-09
- **原文链接**：https://openai.com/index/introducing-gpt-5-2/
- **配图**：![GPT-5.2](images/openai-gpt-5-2.webp)

## 核心结论

OpenAI 11 月 9 日发布 GPT-5.2 系列，分 Instant、Thinking、Pro 三档，即日起先向付费 ChatGPT 用户推送，API 同步上线。官方口径的核心数字是 GDPval：GPT-5.2 Thinking 在 44 个职业的真实知识工作任务上，70.9% 的情况下达到或超过人类专家水平——这是 OpenAI 模型第一次在该基准上追平专家，而 GPT-5 只有 38.8%。编码方面 SWE-Bench Pro 55.6% 刷新纪录。同日发布的 GPT-5.2-Codex 是面向 Codex 的智能体编码特化版，在 SWE-Bench Pro 与 Terminal-Bench 2.0 上同为最强，网络安全能力为 OpenAI 迄今最强，但仍未达到其内部框架的“High”级别。

## GDPval 70.9%：第一次“达到专家水平”

GDPval 是 OpenAI 自设的基准：覆盖 44 个职业的真实知识工作任务，由专家评委把模型产出与行业专家的产出直接比较，胜或平即计分。GPT-5.2 Thinking 拿到 70.9%，GPT-5 为 38.8%；Fortune 引用的对照数字是 Anthropic Claude Opus 4.5 为 59.6%、Google Gemini 3 Pro 为 53.3%。OpenAI 称这是其模型第一次在该测试上达到或超过人类专家水平，并强调产出速度约为专家的 11 倍、成本不到 1%。但要注意：GDPval 是 OpenAI 自家出题、自家判卷的内部曲线，评委标准与任务取舍都由 OpenAI 定义，尚无独立复核。

## 编码与长上下文：SWE-Bench Pro 55.6%，幻觉减少约 38%

编码方面，GPT-5.2 Thinking 在 SWE-Bench Pro 上得 55.6%，高于 GPT-5.1 的 50.8%，且比 Gemini 3 Pro 高出 12 个百分点以上（Fortune 口径）；SWE-bench Verified 达 80%。科学推理方面，GPT-5.2 Pro 在 GPQA Diamond 上 93.2%，Thinking 在 FrontierMath Tier 1–3 上 40.3%，ARC-AGI 也有提升。长上下文上，256k 版本的 MRCRv2 测试接近满分，并新增 /compact 端点以扩展工具驱动工作流的有效记忆。OpenAI 还称，在去标识化的 ChatGPT 查询中，Thinking 出现错误的回答比 GPT-5.1 少 30%。早期合作方 Windsurf、JetBrains、Warp 反馈调试更可靠、前端任务更强。

## 同日发布的 GPT-5.2-Codex：编码特化版与网络安全

GPT-5.2-Codex 是 GPT-5.2 针对 Codex 进一步优化的版本，侧重长时程工作（上下文压缩）、大型代码改动（重构与迁移）、Windows 环境，以及明显更强的网络安全能力。它在 SWE-Bench Pro 与 Terminal-Bench 2.0 上均为最强。OpenAI 明确表示，该模型尚未达到其 Preparedness Framework 下的“High”级别网络能力，但正在为未来越过该阈值做部署准备；同时面向经审核的防御性网络安全专业人士与机构，试点邀约制的更宽松模型访问。官方博客还提到一个实例：一位安全工程师用 GPT-5.1-Codex-Max 复现并研究了 React2Shell 漏洞（CVE-2025-55182）。

## 价格、可用性与“code red”背景

API 定价为每百万输入 token 1.75 美元、每百万输出 token 14 美元，缓存输入打一折，较 GPT-5.1 的 1.25/10 美元涨价约 40%；ChatGPT 订阅价不变。ChatGPT 中的 GPT-5.1 将在“旧模型”中保留三个月后下线；API 中的 GPT-5.1、GPT-5、GPT-4.1 暂无退役计划。模型由微软 Azure 算力、英伟达 H100/H200/GB200 NVL72 训练。发布时机正值 Altman 此前因 Gemini 3 Pro 而宣布“code red”之后，应用 CEO Fidji Simo 对媒体表示该模型已开发数月、并非针对 Gemini 的仓促回应，内部代号为“Garlic”，发布前一天 Altman 还发了一段做蒜香菜的视频预热。

## 口径与待验证之处

- **发生了什么**：OpenAI 11 月 9 日发布 GPT-5.2（Instant/Thinking/Pro）与 GPT-5.2-Codex，付费 ChatGPT 用户即日起陆续可用，API 同步上线。
- **为什么值得追踪**：这是 Gemini 3 Pro 发布后 OpenAI 的正面回应，也是其模型第一次在 GDPval 上追平人类专家；编码特化版同步发布，显示 OpenAI 把“长时程智能体编码”与“网络安全能力”当作同一代产品的两个正面。
- **事实 vs 公司自述/待验证**：发布、三档划分、定价与 API 名称为事实；GDPval、SWE-Bench Pro、GPQA 等全部成绩均为 OpenAI 官方自测，无独立复核；官方公告中没有与 Gemini 3 的直接对比（InfoWorld 指出这一缺失）；“幻觉减少 38%”为 OpenAI 内部统计口径。
- **后续值得更新的证据**：第三方基准复核（尤其是 GDPval 的独立版本与 SWE-Bench Pro 的独立跑分）；GPT-5.2-Codex 在真实长时程编码任务中的表现；免费用户何时可用；GPT-5.2-Codex 的 API 上线时间。
