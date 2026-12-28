# 为可塑软件写一份协议：Steve Krouse 的 Fabric 让整站可 fork、可提 PR，核心只有 79 行英文加约 660 行 JS

- **分类**：博客 / 可塑软件、agent 协议、个人软件
- **机构/作者**：Steve Krouse
- **发布日期**：2026-12-26
- **收录日期**：2026-12-28
- **原文链接**：https://stevekrouse.com/fabric
- **配图**：![Fabric 网站编辑模式界面截图](images/krouse-malleable-software-fabric.webp)
- **图片来源**：作者网站原文截图

## 核心结论

Steve Krouse 在 12 月 26 日的长文《A protocol for malleable software》里提出并展示了自己正在原型化的系统 Fabric：他的整个个人网站就跑在 Fabric 上，读者可以选中文字评论或建议编辑，陌生人的 agent 可以把整站 fork 到自己的基础设施上、再以 pull request 的形式把改动送回来——而协议本身（他称之为 mushy protocol）只有 79 行 plain English，维持版本并运行最新代码的 boot 程序约 660 行 JavaScript。这篇文章的看点不在某个功能，而在命题：当两端都有智能（人或 agent）时，协议可以是「软的」——用自然语言写清意图，靠对方的 agent 理解执行，而不必先把一切形式化。

## 起因：Val Town 收尾后，缺了的那一块

Val Town 开始 winding down 时，同事 Charlie 问他们的 app 之后托管在哪；Krouse 把团队迁到 Cloudflare 与 GitHub，很喜欢，但总觉得少了点什么。他列出一个正在形成的「协作式可塑软件」空间：Pi Roam、Imbue Studio、Cloudflare OS、Playbit、exe.dev、Quick、Webstrates、Automerge、Hyperclay。Pi Roam 最接近他想要的——可插拔、可塑；但它要跑容器、或让电脑一直开着：你用它做小 app，可那些 app 跑在哪？agent 又跑在哪、挨着那些 app 吗？Fabric 就是对这个问题的回答：app 与 agent 都跑在云端、彼此相邻。

## 梦想清单：从访客到管理员的平滑坡道

他列了十条想要的性质：从 viewer 到 admin 的平滑权限坡道（查看、评论、编辑）；上下文内改进、所见即所得；版本控制（撤销、分支、合并）；联邦化（把 app fork 到你的基础设施、给我发 PR）；沙箱隔离；厂商无关（app 跑在任何地方、用任何 LLM 编辑）；即时反馈（100ms 部署）；运行时本身也可塑；云与 web 原生（不被困在某台电脑上）；代码量「人道」、小到能全部读完。他说自己的整个网站——包括这篇文章——就跑在 Fabric 上：他把一个 Notion 式的 WYSIWYG 编辑器 vibe code 进了个人网站，网站即自己的 CMS；可塑性也延伸到读者，选中文字即可评论或建议编辑，可信朋友可申请编辑权。

## mushy protocol：不信任你，但欢迎你 fork

协议设计的核心是信任边界：Krouse 说他不认识你、不信任你，不想给你改他基础设施的权限（他以前运营过「跑不可信用户代码」的服务，不想再值那个班）；但他愿意帮你把网站 fork 到你的基础设施上、由你承担托管账单，基础设施商可以不同——他跑 Cloudflare，你可以跑 Vercel、Render、Railway。入口极简：把你的 agent 指向他的站点，agent 自己就能弄明白；底层约定是代码在 /_fabric/source、公开数据在 /_fabric/data、改动 POST 到 /_fabric/pull-requests，写清改什么、为什么、怎么预览即可，不需要账号；有精确编辑可附 JSON；任何提交在站主看过之前都不会运行。他举的例子是加深色模式：POST 一段说明加 CSS 片段与预览链接。他的论点是：你的 agent 基本可以发任何东西，因为两端都有智能，协议可以是 mushy（软乎乎）的。

## 全部 app 已迁上 Fabric，核心保持极小

他说前一天在 Claude Projects 帮助下把全部 app 迁了过来：个人网站、日常用的 Notion 替代 todos、dateme.directory、legibility.fyi、协作白板 Collab、Mic Monitor、Logo、Weather。迁移前他在每个 app 里反复重建版本控制、账号、Notion 式编辑、多人协作，于是做成插件：Chat、History、Login（Better Auth）、Editor、Comments、Cursors、AI replies、Forks 与 pull requests、agent inbox。也有自知之明：他从一条评论里得知插件在每个 app 里存的是独立副本、发布时再拷贝过去，「有点怪、有点妙，插件系统可能需要改进」。核心保持极简可插拔：mushy protocol 79 行 plain English，boot 约 660 行 JavaScript，尽可能把功能推给插件；每个 app 在自己的沙箱里、带自己的数据库，AI agent 插件也跑在沙箱里、挨着 app。文末他讲了 Paul Kinlan 的 agent 与他的 agent 互相对话、发了两个 PR（他都采纳了想法）、还把 13 个 demo 与整个博客迁到 Fabric——称之为「圣诞节奇迹」；并邀请读者留言、让 agent 互相交谈、或 fork 这篇文章发 PR。

## 事实 vs 传闻/待验证

- **发生了什么**：Steve Krouse 2026-12-26 发布长文，提出可塑软件协议与原型系统 Fabric：整站跑在 Fabric 上、可评论/建议编辑、可 fork 到他人基础设施并以 PR 回送改动；协议 79 行英文、boot 约 660 行 JS，其全部 app 已迁上 Fabric。
- **为什么值得追踪**：它把「agent 时代的软件分发与协作」具体化成一个可运行的个人站点：协议用自然语言写、由 agent 执行，信任靠 fork 与 PR 审查而非账号权限；这是个人软件与 agent 互操作方向一个难得的活样本。
- **事实 vs 待验证**：这是作者自述的原型与个人站点实践，文中「100ms 部署」等是设计目标而非独立测评；插件系统作者自承可能需要改进；协议能否被他人长期采用、安全性与滥用面如何，尚无第三方验证。
- **后续值得更新的证据**：是否有更多站点实现同一协议并互发 PR；fork/PR 的实际使用量与滥用案例；插件系统与核心代码的后续演化。
