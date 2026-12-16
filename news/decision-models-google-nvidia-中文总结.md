# Google 与 NVIDIA 同日发布决策模型：不生成文本、只返回概率，判断成为独立原语

- **分类**：新闻 / 决策模型、agent 基础设施
- **机构**：Google DeepMind、NVIDIA
- **发布日期**：2026-12-15
- **收录日期**：2026-12-16
- **原文链接**：https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/
- **配图**：![Google 官方 Gemini Decision 2 benchmark 对比表](images/decision-models-google-nvidia.webp)
- **图片来源**：Google 官方 benchmark 表

## 核心结论

12 月 15 日，Google 与 NVIDIA 同日发布「决策模型」——输入材料与固定选项，输出每个选项的概率，不生成文本。Google 的 Gemini Decision 2 原生支持文本、图像、音频、视频与 PDF，单请求上限 256K token，端到端延迟 120–170 毫秒（上一代 150–250 毫秒），定价维持每百万输入 token 0.10 美元、输出不收费，AI Studio 有免费层，Gemini for business 公开预览；官方称其在 Artificial Analysis Decision Index 上以 79 分并列第一、较 Decision 1 的 66 分提升 13 分。NVIDIA 则发布首个决策模型 Nemotron 3.5 Decision：8.49B 参数开放权重（OpenMDW 1.1 等许可，BF16 约 17GB、NVFP4 约 7.09GB），128K 上下文，官方称单张 RTX PRO 6000 上每决策中位延迟约 18 毫秒；据 Artificial Analysis 测量其 Decision Index 为 66 分、托管端点平均约 98 毫秒。两家同日入场，标志「判断」正从生成模型的附带能力拆成独立的产品原语。

## 一条闭源 API、一条开放权重

两条路线的对照很清楚。Google 卖的是托管服务：同一份输入可并行承载多个问题、共享输入只计费一次，官方示例包括 1 秒内扫描 100 份 PDF 协议标出未签署件、对一段视频并行做 10 项是/否检查——合规分诊、通话路由、内容打分、重排序是其目标场景，官方称 Decisions API 上线一个月来已处理超过 300 亿次决策。NVIDIA 卖的是可自托管的开放权重，带 fast/accurate 双模式与开放后训练配方，并援引 OpenRouter 数据称 9 月中至 10 月底决策模型已占全部请求 20% 以上、仅次于文本模型。闭源拼精度与多模态，开放拼延迟、成本与数据不出域，开发者按约束选边。

## 分数不能跨表比较，置信度不是正确概率

引用这些数字时要守住两条边界。其一，指数口径不一：Google 的 79 分出自其公告引用的 Artificial Analysis Decision Index（未标注版本与模式），NVIDIA 的 66 分为 Artificial Analysis 在特定量化检查点与托管端点上的测量，官方自选对比表中的分项分数（如 MMLU-Pro 84.0、ReasonBench v2 91.8）为厂商挑选，跨表做差会得出错误排名。其二，返回的置信度不是校准过的正确概率：NVIDIA 模型卡明确警告其不能替代专用 guardrail 模型，Google 对 score 置信度的定义也更窄。决策模型适合做路由与分诊的第一道闸，关键判断仍需阈值策略与人工兜底。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 15 日，Google 发布 Gemini Decision 2（多模态、256K、120–170 毫秒、0.10 美元/百万输入 token），NVIDIA 发布开放权重 Nemotron 3.5 Decision（8.49B、约 18 毫秒本地中位延迟）。
- **为什么值得追踪**：agent 系统里大量调用本质是分类、路由与打分，用生成模型做判断既慢又贵；决策模型把这类调用压到毫秒级与近零输出成本，OpenRouter 占比数据若属实，这一层已是真实流量而非概念。
- **事实 vs 传闻/待验证**：规格、定价与开放许可为官方事实；79 分与 13 分提升为 Google 引用的第三方指数（版本/模式未标注），66 分为 Artificial Analysis 特定设置测量，两者不可直接比较；300 亿次决策与 20% 请求占比为公司自述；SAP 98.7% 等客户案例为 NVIDIA 转述。
- **后续值得更新的证据**：Artificial Analysis 同版本同模式下的统一榜单；置信度校准的独立评测；开放权重在自有标注集上的精度-延迟实测；决策 API 的真实用量与续费数据。
