# Google Research《用 Gemini 发现数学证明》：Cogentic 多 Agent 系统啃下八个几十年老问题

- **分类**：博客 / AI 数学、多 Agent 系统、形式化验证
- **机构/作者**：Google Research（Aranyak Mehta 代表 Cogentic 团队）
- **发布日期**：2026-12-18
- **收录日期**：2026-12-19
- **原文链接**：https://research.google/blog/mathematical-proof-discovery-with-gemini
- **配图**：![Cogentic 整数分解论文 GitHub 仓库页](images/google-cogentic-math-proofs.webp)
- **图片来源**：Cogentic 研究论文 GitHub 仓库页截图（google-research/cogentic_research_papers）

## 核心结论

Google Research 汇总了过去几个月用 Gemini（4 Argon / Carbon / Neon）与多 Agent 系统 Cogentic 在理论计算机与纯数学上取得的一批结果：八个方向、多个是几十年未动的界——整数分解的可证运行时间从 1992 年起卡在 L_N[1/2]，Cogentic 给出第一个达到 L_N[1/3] 指数的已证算法（与数域筛法的启发式时间对齐，尽管实际远慢于现有方法）；双人博弈近似纳什均衡的多项式时间保证从 1/3（近期约 0.31）推进到 1/5，是近 20 年最大改进；1964 年 Harary 图边重构猜想的密度门槛从 Ω(n log n) 条边降到线性量级（1000n）。这些结果要么经人类专家验证，要么在 Lean 4 中端到端机器检验。文章的真正主角是方法论：单次生成的灵光不够，证明发现需要像研究组一样分工的多 Agent 编排。

## 八个结果速览：数论、博弈、学习理论各有突破

数论两项：Cohen–Lenstra 启发式（1984 年提出、几乎无一被证）与数论学家 Carlo Pagano 合作，证明了自 1971 年以来第一个新的精确情形，把关键平均量（5-torsion）钉在恰好 2，并界定 3-torsion 的变化范围；整数分解与离散对数除上面的 L_N[1/3] 外，还给出第一个亚指数确定性算法 L_N[3/4]，并打破小特征有限域离散对数 12 年的理论壁垒（n^O(log n) → n^{o(log n)}）。

博弈与算法经济学两项：近似纳什均衡 1/3 → 1/5（如上）；虚拟博弈（fictitious play，1951 年 Robinson 证明收敛）自 Karlin 1959 年猜想以来收敛速度未定，Cogentic 证明收敛随博弈规模急剧恶化、需要指数级更多轮次——与 Abernethy、Lazarsfeld、Wibisono 的同期工作并发。

学习理论/组合/复杂性四项：Erdős–Hajnal 猜想对所有路径成立（此前连 5 点路径 P5 都是 2023 年才解；Gemini 先证 P6、经 Jung 与 Lee 验证，推进一般情形时得知 Tung H. Nguyen 已证所有路径，Cogentic 独立证出全部 Pk，外加蜘蛛、鸟、锯齿、扫帚与小树）；图边重构 Ω(n log n) → 1000n（如上）；log-rank 猜想（Lovász 与 Saks 1988 年提出）突破平方根壁垒，指数从 √r 改进到 r^{1/2−ε}（此前 Lovett 2014/2016 达 O(√r log r)、Sudakov 与 Tomon 2023 年收紧到 O(√r)）；VC 类多项式样本压缩从 O(d²·2^d) 降到近二次的 O(d² log² d)，解决 Floyd–Warmuth 1995 年猜想的多项式版本——样本压缩的提出者 Warmuth 与前一结果作者 Moran 都在 Google 任职并参与了阐述。

## Cogentic 怎么工作：像研究组一样分工

Cogentic 是此前论文《Cogentic: Multi-Agent Orchestration for Automated Proof Discovery》介绍的多 Agent harness：只给问题陈述，专职 Agent 负责发现、对抗性压力测试、精炼与形式化研究级证明。设计出发点是模仿人类研究组——分工给互补角色，而不是让单个 Agent 包办一切：并行探索竞争性猜想、用反例检验有希望的引理、记录死胡同及原因、把已验证的垫脚石逐步拼成完整证明。Google 说这套系统几个月里从「作者自己领域里久攻不下的窄问题」进展到打破数论、组合、博弈与学习理论里几十年的壁垒。

## 三条学术规范：形式验证、可读阐述、署名信用

文章用一节讲「维护数学标准」，这也是它区别于一般能力宣传的地方：其一，能形式化就形式化——自然语言发现配 Lean 4 自动形式化，消灭隐蔽缺口、让验证机械化；其二，人类可读的阐述——机器检验证书只保证正确，数学靠理解推进，所以 Cogentic 产出的论文本身可读，还与领域专家合写符合社区标准的阐述（首波结果即由专家逐歩验证并补齐框架）；其三，清晰的学术署名——系统独立重发现或跟进同期人类工作时（如 Nguyen 的 Erdős–Hajnal 路径证明、虚拟博弈与确定性分解的并发结果），直接与作者沟通并明确致谢先行工作。Cogentic 团队为 Yang Cai、Vineet Gupta、Yanchen Jiang、Christopher Liaw、Aranyak Mehta、Grigoris Velegkas、Di Wang。

## 事实 vs 传闻/待验证

- **发生了什么**：Google Research 12 月 18 日发文汇总 Cogentic + Gemini 近几个月在八个数学/理论计算机问题上的进展，并说明其多 Agent 编排与验证规范；结果目录在项目网站持续更新。
- **为什么值得追踪**：这是「Agent 系统做研究级数学」目前最成体系的一次公开汇报，且验证路径（专家验证或 Lean 4 全形式化）比一般 AI 数学宣称扎实；对做 Agent 编排的人，Cogentic 的分工模式（发现/对抗验证/形式化分离）是可迁移的模板。
- **事实 vs 传闻/待验证**：均为 Google 自报，配套论文多为预印本、未经同行评审；「专家验证或 Lean 检验」逐项对应关系需看各论文，博客未逐条标注哪项走哪条路径；整数分解等结果是理论指数改进、实际远慢于现有方法，不构成密码学现实威胁；并发/重发现情形已在文中声明，但优先权最终由社区判定。
- **后续值得更新的证据**：各结果论文的同行评审与 Lean 形式化公开进度；独立数学家对证明的复核意见；Cogentic 方法在数学之外的可验证领域（如程序验证、芯片设计）的迁移。
