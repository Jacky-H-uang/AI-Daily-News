# Simon Willison：把 Agent 写的啰嗦 PR 描述藏进 <details> 折叠块

- **分类**：博客 / 开发实践
- **作者**：Simon Willison
- **发布日期**：2026-11-09
- **收录日期**：2026-11-11
- **原文链接**：https://simonwillison.net/2026/Nov/9/details-summary/
- **配图**：![把 Agent 写的 PR 描述藏进 details 折叠块](images/willison-details-summary-pr.webp)

## 核心结论

Simon Willison 11 月 9 日分享了一个低成本的 PR 写作习惯：他如今大部分改动都是 Claude Code 或 Codex 代开的 PR，Agent 写的 PR 描述准确又全面，却长得像 slop——读者一眼认出是 AI 写的就直接跳过，再有用的信息也白写。做法是把 Agent 的完整长文塞进 GitHub 原生支持的 `<details><summary>` 折叠块，summary 只写模型名和强度（如 "Claude Opus 5.5 Medium"），PR 顶部只留一段人工挑选的高层开场白，必要时加截图。信息一点不少，但读者先看到人类判断过的精华，再决定要不要展开细读。这篇是偏短的实践帖，不是长篇论文，胜在具体可复用：一个标签、一句话口诀，改完就能用。

## 问题在哪：Agent 的 PR 描述太好，好到没人读

Willison 说，PR 是他现在的工作单元：用 PR 把一组提交打包在一起，反复迭代直到功能完成、记录决策、最后合并。如今的编码 Agent 很擅长写 PR 描述，问题恰恰是它们写得"太好"——准确、全面，问题、详细方案、验证步骤一应俱全，信息量大到让人望而却步。

这不一定是 slop，但读起来像 slop。AI 写的 PR 一眼就能认出来，Willison 的第一反应和面对其他 AI 写作时一样："I'm not reading all of that"——不管信息多准确多有用，读者本能地觉得读它比写它还费时间，哪怕写它的人就是自己。他要的是人类编辑判断：有人花了足够长的时间想清楚，给出一段经人工认可的引言，让读者在高层面上理解这个 PR 是干什么的、值不值得继续花注意力。

## 做法：开场白在外，长文折叠在内

`<details><summary>` 是 HTML 原生元素，渲染成一个可折叠的标题（summary），点击展开后看到大段文字。GitHub Markdown 直接支持这两个标签，可以原样放进 issue 评论或 PR 描述里，GitHub 会只显示 summary 和一个展开箭头，把其余内容藏起来。

Willison 现在的用法是：

- **PR 开头只放一段精心挑选的高层说明**——人类能读到的最短文本，讲清这个 PR 是干什么的。有时他自己写，有时 Agent 的长文里其实已经藏着合适的句子，他挑出来放到前面，并向读者承诺：这段短开场白代表他的人类判断，是" definitely worth their time" 的部分。
- **有时再加一张截图**，因为图片往往是展示新功能最快的方式。
- **Agent 写的完整长文随后放进 `<details><summary>`**，summary 写模型名，常带上强度档位，例如 "Claude Opus 5.5 Medium"，毫不掩饰这是 Agent 的产出。

改完之后，他的 PR"感觉没那么 sloppy 了"：信息全都在，读者扫一眼就能拿到人工筛选过的顶部信息，眼睛不会被好几段 Agent 长文晃花，再自行决定要不要展开细读。

## 5 个真实案例：从行页面重排到 OpenAI 端点管理

Willison 给出了 5 个已经用上这个模式的真实 PR，每个都附上了他写的那段开场白：

- **datasette PR #3052：行页面改成字段纵向列表**——"行页面把单行显示成一行表格。像 GitHub `repos` 这样 46 列的宽表，会向右滚出很远，大半个页面是空白。"（附截图）
- **datasette PR #3043：分页栏显示当前页是第几行**——"跨多页的表格页现在能一眼看出自己在哪一页，顶部和底部都有导航。"（附截图）
- **datasette PR #3042：按需加载 edit-tools.js**——"`edit-tools.js`（约 220KB）会在每个表、行、数据库页面都加载，哪怕用户根本不能编辑。现在只在能编辑的用户第一次与编辑功能交互（包括把鼠标悬停在编辑链接上）时才加载。"
- **datasette-agent PR #51：`register_agent_reference_types` 插件钩子**——"让插件可以用新的 `register_agent_reference_types(datasette)` 插件钩子，给聊天输入框里的 `#` 标签添加自己的条目类型。"（即文中截图所展示的那个 PR）
- **llm PR #1838：`llm openai endpoint add/list/remove/path` 命令**——"给 `extra-openai-models.yaml` 里的记录增加管理命令，这样 OpenAI 兼容端点可以直接从命令行保存，而不用手工改 YAML。"（随后附上 `--help` 输出）

## 记忆口诀：永远说 "details-summary"

Willison 坦言自己以前总记不住两个标签的顺序：是 `<details><summary>` 还是 `<summary><details>`？他给了两个记忆技巧：

- 最直观的一点：`<summary>` 显然是"总结细节"的那一行——可点击展开的文本行；而 `<details>` 元素必须包住其余所有内容。
- 更好的办法是永远把这两个标签念作 "details-summary"：两个音节接三个音节，念起来比三音节接两音节的 "summary-details" 顺口得多。念几遍 "details-summary"，就再也不会记错顺序了。

他还顺带许了个愿：希望 GitHub 在 Markdown 编辑器里加一个插入这个结构的按钮——一来省得他在手机键盘上一个个字母敲标签，二来能让更多 GitHub 用户知道这个功能存在。

## 值得记住的点

- Agent 写的 PR 描述的问题不是不准确，而是"准确又全面"到让人直接跳过：读者一眼认出 AI 写作，第一反应就是不读。
- 解法不是删信息，而是分层：人工挑选的高层开场白放外面，Agent 的完整长文折叠进 `<details><summary>`，summary 坦白写上模型名和强度。
- 这篇是偏短的实践帖而非长篇论文，价值在于可直接照搬：一个 GitHub 原生支持的标签、一句 "details-summary" 口诀，改完当下就能用。
- 哪些是事实、哪些是作者自述：5 个 PR 案例和标签用法是可核验的事实；"PR 感觉没那么 sloppy 了""读者眼睛不会发花"这类效果描述是 Willison 的个人体验，是否适用于你的项目要自己试过才知道。
