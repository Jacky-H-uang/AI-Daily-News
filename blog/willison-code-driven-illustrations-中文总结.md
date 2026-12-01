# Willison：用代码作图比专用生图模型更实用

- **分类**：博客 / AI 工具、模型能力
- **作者/机构**：Simon Willison（个人博客）
- **发布日期**：2026-11-28
- **收录日期**：2026-12-01
- **原文链接**：https://simonwillison.net/2026/nov/28/code-driven-ai-illustrations/
- **配图**：![用代码生成的鸮鹦鹉保护海报示意图](images/willison-code-driven-illustrations.webp)
- **图片来源**：示意图

## 核心结论

2026 年 11 月 28 日，Simon Willison 发表博客《Code-driven AI illustrations are more useful than images from dedicated image models》，提出一个与直觉相反的判断：2026 年下半年发布的前沿大语言模型在视觉推理与“设计”能力上远胜前辈，以至于让它们直接输出 SVG、Canvas 或 Blender 代码来作图，比用 Nano Banana、ChatGPT Images 等专用位图模型更实用。核心论据是代码图是“可编辑的”：每一个元素都能逐个修改、复用和版本控制，而位图模型只能靠文字描述反复改、改到细节还会出怪异瑕疵。他用 Gemini 4 Neon 制作的一张鸮鹦鹉（kākāpō）保护海报 SVG 作为完整实测案例，从头到尾展示了迭代过程；并指出同一逻辑已延伸到游戏资产、演示文稿与网站设计——Claude 能用代码做出视觉上过得去的 PPT 和网站，Anthropic 的 Claude Design 平台就是围绕代码驱动图片搭建的。Willison 的结论带有一个自我修正：他曾以为 Anthropic 在 Nano Banana 与 ChatGPT Images 出现后存在严重的产品短板，现在认为这不过是“苦涩的教训”（bitter lesson）的又一个变体——人们以为必须用专用模型解决的问题，最终被能力不断提升的通用文本模型顺手解决了。

## 实测案例：Gemini 4 Neon 做的鸮鹦鹉保护海报

Willison 的出发点是 Gemini 4 Neon 最近因 2D 设计能力受到关注，他决定在 AI Studio 里实测。初始提示是：“Create an SVG poster promoting the Kakapo recovery project, research details first, make the poster look really cool and give it a 1970s graphic design”（为鸮鹦鹉恢复项目做一张 SVG 海报，先查资料，做得非常酷，1970 年代平面设计风格）。迭代了几轮，部分原因是 AI Studio 不渲染 SVG，模型看不到视觉错误，只能靠他人工指出：先是让鸮鹦鹉“更写实一点，尤其是脸部（先上网搜参考图）”，然后贴图指出“这段文字装不进药丸形状，修一下”，再贴两张图说“还有这些”。他把完整对话记录导出为 Markdown 放在个人工具站上，因为找不到无需 Google 登录即可分享 AI Studio 会话的办法。

最终成品相当扎实：一张复古风格的保护海报，奶油色、深青色、橙色与黄色配色，顶部是“AOTEAROA NEW ZEALAND • TAONGA CONSERVATION”，大标题“KĀKĀPŌ”，横幅写着“RECOVERY PROGRAMME • PROTECT THE NIGHT PARROT”；中央是一只站在长着红色 rimu（红松）果实的树枝上的绿色鸮鹦鹉，背景是星空拱形上的同心橙黄圆环，弧形文字是“STRIGOPS HABROPTILUS • WORLD'S ONLY FLIGHTLESS NOCTURNAL PARROT”；橙色星形徽章写着“2026 RECORD 325 BIRDS ALIVE UP FROM 51”；下方三组数据分别是“1995 → 2026：51 TO 325，75 年人口新高”“2026 RIMU MAST：90 CHICKS，单季纪录”“PREDATOR-FREE 3 ISLANDS：WHENUA HOU • PUKENUI • TE KĀKAHU”；底部横幅是“ADOPT A KĀKĀPŌ • KEEP SANCTUARIES WILD”和“DOC TE PAPA ATAWHAI & NGĀI TAHU • DOC.GOVT.NZ/KAKAPO”。Willison 核对过：AI Studio 在制作过程中做了 Google 搜索找这些数字，他逐一核查后确认全部正确；他还特别喜欢海报里画了红色 rimu 果实，因为那对繁殖季至关重要。

## 关键正在于“一切都可编辑”

无论喜不喜欢这张海报，Willison 认为关键在于“everything is editable”——SVG 里的文字可以直接改，也可以拿到 Inkscape、Adobe Illustrator 或 Boxy SVG 里可视化编辑。这是整篇文章的论证支点：代码定义的图像天然带有结构，修改是精确到元素的，而不是对着整张位图重新描述、祈祷模型别把别处改坏。

## 不只是 SVG：代码能驱动一切图像机制

Willison 强调自己对 SVG 生成早有偏好，但这不是唯一的玩法。只要模型接上了编码智能体环境、能执行代码生成图像，任何能用磁盘文件或脚本输出表达的图像机制都可以成为目标：生成的图像文件、HTML 与 CSS、2D HTML Canvas 元素、Blender 脚本、WebGPU 着色器、PDF 等等。他点名的一个例证是最近爆发的 vibe 游戏开发：Claude Opus 5.5、GPT-6 Astra、Gemini 4 Neon 这类模型已经能完全通过写代码产出质量够用的游戏资产——3D 模型、贴图、精灵图等等；而用代码构建还意味着，调整、复用与混搭都只是“让模型再写更多代码”的事。

## 与专用位图模型的对比：位图的四处短板

大多数 AI 图像生成工具直接输出位图：Stable Diffusion、DALL-E、Midjourney 是早期代表；过去约 15 个月出现了 LLM 驱动的变体，如 Google 的 Nano Banana 和 OpenAI 的 ChatGPT Images。Willison 承认这些新模型在编辑已有图像、保留细节方面已经很能干，可以多轮对话迭代而不至于乱成一团。但它们仍有局限：放大看细节会出现怪异瑕疵；文字是模型直接输出的形状，不像真实字体排版系统那样有保证的一致性；而且本质上是“扁平的”——可以用文字描述改动、可以在图上画标注说明改动，但无法直接抓住单个元素或图层精确操控。而代码生成的图像能解决所有这些问题。Willison 也加了一个更新说明：写完文章后他发现这一领域已有他不知道的创新，例如 Ideogram 4.0 声称可通过结构化 JSON 提示实现“边界框布局控制”（bounding-box layout control）。

## 适用边界：写实照片仍是专用模型的领地

Willison 没有把话说满：如果要生成照片级写实图像，专用图像模型仍有其位置。但对他关心的绝大多数用途——解释性图表、可编辑的海报设计、UI 组件、可视化、游戏资产——代码驱动的图像在他看来是更好的选择。这条边界划得很清楚：代码图的优势在结构化、可编辑、可复用的场景；像素级写实仍属位图模型。

## 自我修正：Anthropic 的“产品短板”并不存在

文章结尾是一段坦诚的自我修正。Nano Banana 和 ChatGPT Images 出现后，Willison 曾以为 Anthropic 面临严重的产品短板：OpenAI 和 Google 都有出色的图像生成模型作为产品套件的一部分，甚至还有生成视频模型——Google 至今仍有 Veo 和现在的 Omni，OpenAI 则已下线 Sora；而商业世界仍在 PowerPoint 上运转，卖企业合同时，拥有出色的图像生成模型在他看来是许多客户期待的功能。但现在 Claude 可以很顺手地做出视觉上过得去的演示文稿和网站设计，Anthropic 的 Claude Design 提供了一个完整的设计系统平台——全都建立在代码驱动图片之上。这让他想起“苦涩的教训”：他曾确信必须用专用图像模型才能服务客户的设计问题，结果文本输出的 LLM 能力不断提升，直到能通过写代码处理视觉设计。

## 事实 vs 待验证/作者主张

- **发生了什么**：Simon Willison 于 2026 年 11 月 28 日发表博客，用 Gemini 4 Neon 在 AI Studio 中制作鸮鹦鹉保护海报 SVG 作为实测案例，论证代码驱动作图（SVG、Canvas、Blender 脚本等）比 Nano Banana、ChatGPT Images 等专用位图模型更实用，因为代码图可逐元素编辑、复用和版本控制；文中点名 Claude Opus 5.5、GPT-6 Astra、Gemini 4 Neon 三款模型，并以 Claude Design 为例说明 Anthropic 并无产品短板。
- **为什么值得读**：这是 2026 年下半年前沿模型“视觉设计能力跃升”最具体的实测记录之一：它不只给结论，还公开了完整迭代提示与对话记录、海报上的每一处数据都经作者逐一核对；同时它修正了一个流行判断——专用生图模型并非不可或缺，通用 LLM 写代码正在吃掉一部分设计工作流。
- **事实 vs 作者主张**：海报提示词、迭代过程、数据核对结果（325 只、51 只、90 只雏鸟等数字经作者核查属实）均来自原文；“代码驱动图片是更好的选择”“Anthropic 没有产品短板”“这是苦涩的教训的又一变体”是作者的判断与解读；海报上的种群数字是作者转述 AI Studio 搜索结果并称已核对，本稿未作独立验证。
- **后续值得追踪的证据**：Ideogram 4.0 的边界框布局控制等位图模型的结构化编辑能力能否缩小与代码图的差距；更多前沿模型在代码作图上的实测对比；Claude Design 这类代码驱动设计平台的实际采用情况。

## 核对说明

- **发布日期**：原文页面标注 2026 年 11 月 28 日，与任务简报一致；该日期比 2026-12-01 的推送窗口早一天，本稿已在元信息块与正文中如实标注。
- **模型点名**：原文在游戏资产一段点名 Claude Opus 5.5、GPT-6 Astra、Gemini 4 Neon 三款模型，本稿如实转述；三款模型的具体发布时间与能力细节未在原文中展开，本稿未作补充。
- **海报数据**：海报上的数字（2026 年 325 只、1995 年 51 只、90 只雏鸟单季纪录、三个无捕食者岛屿）均来自原文对图片的描述与作者“已核对全部正确”的说明，本稿未独立验证这些种群数据的原始来源。
- **时间线表述**：原文称“过去约 15 个月”出现 LLM 驱动的位图模型变体，本稿如实转述，未换算为具体起始月份。
- **Sora 表述**：原文称 OpenAI“sunset Sora”（已下线 Sora），本稿如实转述，未独立验证该产品的当前状态。
- **篇幅**：原文全文约 1000 词以上、有完整实测过程，与任务简报描述一致；本稿基于通读全文撰写，未凭简介拼凑。
