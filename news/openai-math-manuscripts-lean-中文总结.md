# OpenAI 一次放出 12 篇数学手稿，宣称证明扩展黎曼猜想、abc 猜想与 Schanuel 猜想——尚未被证明

- **分类**：新闻 / AI 数学、形式化验证
- **机构**：OpenAI
- **发布日期**：2026-12-12
- **收录日期**：2026-12-14
- **原文链接**：https://taonhu.com/blog/openai-abc-schanuel-extended-riemann-hypothesis-lean-proofs/
- **配图**：![12 篇手稿与 Lean 核查示意图](images/openai-math-manuscripts-lean.webp)
- **图片来源**：表达本条主题的示意图

## 核心结论

OpenAI 12 月 12 日 17:28 UTC 把 12 篇由「未命名内部模型」产出的数学手稿合并进公开仓库 openai/math，宣称证明了数论三大著名开放问题：任意数域上的扩展黎曼猜想（ERH，经典黎曼猜想为其特例）、带可计算常数的有效形式 abc 猜想、以及超越数论的 Schanuel 猜想。手稿附带 Lean 形式化，MIT 计算数论学家 Andrew Sutherland 当天独立重放核查：ERH 全部通过、Schanuel 九项挑战已跑检查均过、abc 四项挑战过三项。但必须强调：这不等于「黎曼猜想已被证明」。Sutherland 明言核查只证明 challenge 文件中写下的命题，命题是否等同论文宣称是另一回事；OpenAI 自己也称这批材料是 raw research data、未形式化结果可能有问题。仓库此前涉及黎曼猜想的条目与本次 12 篇手稿是相互独立的宣称，不能互相背书。

## 12 篇手稿三族：超越数论、Diophantine、ERH

超越数论一族 8 篇，核心是 OpenAI 称为 arithmetic tensor geometry 的新框架，主论文约 21 页宣称证明 Schanuel 猜想，并列出 e 与 π 代数无关、四指数猜想、实指数域一阶理论可判定等推论；同族还宣称 π、ζ(3)、ζ(5) 等代数无关、Mumford–Tate 猜想等。Diophantine 一族 3 篇，宣称 abc 的显式界 c ≤ Kε·rad(abc)^(1+ε) 且常数可计算，并涉及有效 Vojta、strong Bombieri–Lang、有效 Zilber–Pink。ERH 一族 1 篇约 145 页，宣称任意数域 Dedekind zeta 函数临界带内零点实部均为 1/2。仓库现共 748 篇手稿、379 族，约 42% 顶层结果有 Lean 形式化。发布说明承认与 Anthropic 方向重叠：Levent Alpöge 12 月 7 日称与同事用 Claude 得到 383、384 两族相关结果，但只发布了形式化命题、未发布证明；OpenAI 称希望分享自己的进路，优先权与署名之争未定。

## Lean 核查通过了什么、没通过什么

Sutherland 在 192 核机器、无网络沙箱中按固定 commit 重建代码，用 Lean 内核与独立的 lean4lean 检查器逐模块重放，确认定理只依赖 Lean 三条标准公理，并比对 challenge 命题与解。ERH：1,081 个模块、199,784 行 Lean 全部通过，经典情形用的是 Mathlib 自带的 RiemannHypothesis 定义——这一族命题与著名猜想的距离最小，因为定义短且公开可读。abc：四项挑战过三项（含经典与有效 abc，共 1,189 模块、248,201 行），第四项 MinimalFourTermException 未过 OpenAI 自家 comparator，原因是辅助类型类证明在 challenge 与解中展开方式不一致；Sutherland 认为按证明无关性这不应改变定理含义，但按发布形态它确实没过。Schanuel：九项挑战已跑检查均过，规模最大——5,993 个模块、1,410,020 行，lean4lean 全量重放耗时 1 小时 5 分钟，Lean 内核重放当时仍在运行。每份核查报告结尾都写同一句：所核查的是 challenge 文件中的命题，它们是否说出了论文宣称的内容，未被这些检查判定。Vojta、Zilber–Pink 等高维命题依赖数百行自定义定义，规格与猜想之间的缝隙远比黎曼情形宽。

## 专家反应：读不懂的证明与规格瓶颈

伦敦玛丽女王大学数论学家 Abhishek Saha 指出 ERH 论文的篇幅有误导性：它依赖另外两篇 200 多页与 100 多页的 AI 预印本，方法源自 Stepanov 方法但经 arithmetic tensor geometry 绕行，他称之为「超级智能 AI 变出来的迷幻之梦，几乎不像可辨认的人类数学」，但未表态对错。其他数学家意见分裂：有人称 Schanuel 证明「特别有意思」、短得意外；有人担心数论三十年的积累可能被证明无关；也有人批评两家实验室的发布方式。OpenAI 此前有撤稿先例（10 月一批曾在一天内撤下三篇），且其 README 称典型结果约用三小时 ChatGPT Pro 思考算力、模型被布置了约 4,000 道题——产出速度远超数学界消化速度。真正的范式信号在于：形式化验证正在成为机器产出的信任层，而瓶颈从「读证明」转移到「写对规格」。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 12 日，OpenAI 向 openai/math 合并 12 篇手稿及 Lean 形式化，宣称证明 ERH、abc 与 Schanuel 猜想；MIT 的 Sutherland 同日公布独立重放核查结果（ERH 全过、Schanuel 九项已跑检查均过、abc 过三项）。
- **为什么值得追踪**：若形式化命题与著名猜想等价成立，这是 AI 数学的里程碑；即便不成立，「可重放的形式化核查」作为机器产出信任层的范式也已成形，且与 Anthropic/Alpöge 12 月 7 日的宣称形成公开竞逐。
- **事实 vs 传闻/待验证**：手稿与 Lean 代码公开、Sutherland 核查结果为事实；「证明了猜想」是 OpenAI 宣称，未经同行评审，命题与猜想的等价性未被核查判定，abc 有一项挑战未过 comparator，Schanuel 内核重放当时未完成。切勿写成黎曼猜想已被证明；仓库中更早的黎曼相关条目与本次宣称相互独立。
- **后续值得更新的证据**：数学界对 challenge 命题与猜想等价性的审查（尤其自定义定义部分）；abc comparator 失败的修复；Schanuel 内核重放完成情况；与 Alpöge 的优先权争议如何裁定；是否有手稿被撤下或修正。
