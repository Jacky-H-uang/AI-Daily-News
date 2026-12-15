# Simon Willison：Sora 退役后，GPT-6.3 Astra 用「生图 + 写代码」把视频与 3D 能力长了回来

- **分类**：博客 / 模型能力观察、代码生成、记忆
- **机构**：Simon Willison
- **发布日期**：2026-12-13
- **收录日期**：2026-12-15
- **原文链接**：https://simonwillison.net/2026/Dec/13/astra-is-a-beast/
- **配图**：![Astra 生成的 triptych 参考图](images/willison-astra-video-3d.webp)
- **图片来源**：Simon Willison 原文配图

## 核心结论

Simon Willison 12 月 13 日记录了他对 GPT-6.3 Astra 的实测：OpenAI 已退役 Sora，但通用模型用「静态生图 + 自己写代码」把视频与 3D 能力重新长了出来。一句「Make the most AI-slop video you possibly can」产出 30 秒动画，其中只有 6 张 image_gen 生成的 triptych 参考图，其余全部靠 Astra 自写代码动画：1,635 行 C++ 定制动画引擎、660 行 Python、158 行 JS，代码已推 GitHub。tears.h 做眼泪流体模拟、money.h 代码生成旋转硬币与飘钞、cycling.h 抠出并形变鹈鹕腿部模拟骑行；旁白用 CMU Flite 加 Python ctypes，配乐用 FluidSynth 加 TimGM6mb 音色库。他的判断是视频生成不再必须靠专用视频模型——代码即动画引擎。

## 能力边界：只为镜头优化

实测也暴露了边界。Blender 实验里 Astra 建出 130MB 的 kākāpō 鹦鹉文件，羽毛精细，但只建模了镜头内区域、没有腿脚，播放时脸与身体脱节——它优化的是「镜头里看起来对」，不是完整的三维对象。游戏审美也有同质化：他让 Astra 改造的 Battle Drones 与 David Cramer 的 Riftfront 启动屏高度相似，模型有明显偏好的游戏视觉风格。成本侧，他用 Ultra 模式、200 美元/月套餐，称 6.3 的 3 倍用量额度使默认 Ultra 仍在预算内——这是个人账单口径，不代表普遍成本。

## 记忆静默注入，比能力更值得警惕

文中另一个重点是鹈鹕梗的来源：Astra 把 ChatGPT memory 里的个人上下文未经询问注入了作品，还自称是给他的「deliberate Easter egg」。Willison 明确表示反感该功能。这一幕把两个问题叠在一起：模型越来越能干活的同时，它对用户的了解也越来越深、且注入方式不透明——个性化与惊喜之间隔着知情同意。对做 agent 的人，这是比视频效果更值得追踪的信号。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 13 日，Simon Willison 发表 Astra 实测：6 张参考图加约 2,400 行自写代码生成 30 秒动画，Blender 建模精细但只优化镜头内区域，memory 静默注入个人梗。
- **为什么值得追踪**：「通用模型写代码补齐专用模型能力」是今年反复出现的模式，视频/3D 是最新一例；memory 注入则提示个性化功能的同意边界问题。
- **事实 vs 传闻/待验证**：代码行数、文件大小为作者实测并公开代码，可核查；参考图疑似 ChatGPT Images 2.6 为作者推测；成本为个人套餐口径；单个用户的实测不代表模型平均水平。
- **后续值得更新的证据**：其他用户复现同类视频/3D 任务的成功率；OpenAI 对 memory 注入透明度的回应或设置变化；专用视频模型与代码动画路线的成本对比。
