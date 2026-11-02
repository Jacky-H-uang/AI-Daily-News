# Parameter Labs：一个公开分享链接如何接管他人的 ChatGPT 账号

- **分类**：博客 / 安全长文
- **机构/作者**：Parameter Labs
- **发布日期**：2026-10-31（经 Simon Willison 10 月 31 日转述推荐）
- **收录日期**：2026-11-02
- **原文链接**：https://www.parameter.ai/labs/we-found-a-gap-at-openai
- **配图**：![ChatGPT 分享链接攻击链](https://www.parameter.ai/labs/images/openai-public-share-modified-page.png)（图片来源：Parameter Labs 原文配图，展示被篡改的 ChatGPT 页面）

## 核心结论

Parameter Labs 在 10 月发表的这篇长文，讲的是 2026 年 10 月发现并已修复的一个 ChatGPT 高危漏洞：攻击者只需发布一个普通的公开分享对话，受害者打开链接，就可能在自己的登录会话里执行攻击者控制的 JavaScript——枚举私人对话、读取从未分享给攻击者的私人内容，并以外发图片请求的方式把数据送出。OpenAI 于 10 月 26 日确认修复，定级 P1，赏金 5000 美元（Simon Willison 认为“对于这么严重的漏洞有点便宜”）。

## 攻击链：五个各自合理的设计拼在一起

链条的起点是两个看似无害的功能：图表与 HTML 预览。ChatGPT 的 HTML 预览把自定义 HTML 放在不同域名的沙箱 iframe 里，本应无法触碰主页面；但同一对话里的图表加载了 MathLive 数学库，它在主页面安装了一个虚拟键盘消息监听器——且没有校验发送方来源，还允许键盘布局中包含原始 HTML。于是沙箱里的预览通过 `postMessage` 发两条消息：替换键盘布局、弹出键盘，MathLive 便把攻击者的 HTML 用 `innerHTML` 写进主页面。

`innerHTML` 本身不执行 script 标签，但攻击者插入了一个不带 sandbox 属性的 `srcdoc` iframe：由于它由主页面创建，浏览器赋予它 chatgpt.com 的身份。最后一步是绕过内容安全策略（CSP）：CSP 禁止内联脚本，但放行了 YouTube；YouTube 的 oEmbed 端点会把 callback 参数原样反射回 JavaScript 响应，攻击者借此拿到执行权。从此，代码就以受害者的登录身份调用 ChatGPT 的后端 API。

## 从实验室到“一个链接就够了”

研究团队最初的版本还需要受害者先接入攻击者控制的 ChatGPT 应用，不够真实。突破在于把两个部件放进同一个普通公开对话：一个真实图表初始化 MathLive，一个后续的 HTML 预览发送消息——分享链接完整保留了整条链。自动预览版本里，受害者打开链接即中招，研究团队在不同账号、硬刷新后三次复现，弹窗约 4.5 秒后出现。

## 发生了什么、为什么值得追踪、事实与自述如何区分、后续看什么

- **发生了什么**：Parameter Labs 披露一条 ChatGPT 沙箱逃逸链：公开分享链接可在受害者登录会话中执行任意 JavaScript 并读取私人对话；OpenAI 10 月 26 日修复，定级 P1。
- **为什么值得追踪**：它揭示的不是某个低级错误，而是“功能组合风险”：预览隔离、图表、消息通信、CSP、分享功能各自都合理，拼在一起却打开了缺口——这正是智能体与富交互产品最常见的失效模式。
- **事实 vs 作者观点/待验证**：攻击链、时间线与修复确认来自 Parameter Labs 的复现记录与 OpenAI 的确认；“CSP 只能是备份防线而非唯一屏障”等属于作者的防御建议；赏金金额的评价来自 Simon Willison 的个人看法。
- **后续值得更新的证据**：OpenAI 是否公开更完整的修复说明、其他厂商的 HTML 预览 / artifacts 实现是否做过同类排查、MathLive 上游是否收紧了消息来源校验。
