# Google 发布 Gemini 4 Live 与 Live Translate：实时语音延迟降至 0.39 秒

- **分类**：新闻 / 实时语音模型、翻译
- **机构**：Google（Google DeepMind）
- **发布日期**：2026-12-02
- **收录日期**：2026-12-03
- **原文链接**：https://9to5google.com/2026/12/02/gemini-4-live/
- **配图**：![Google Gemini 4 Live 实时语音示意图](images/google-gemini-4-live.webp)
- **图片来源**：示意图

## 核心结论

2026 年 12 月 2 日，Google 发布 Gemini 4 Live 与 Gemini 4 Live Translate 两款实时音频模型，把实时语音交互的延迟压到新低：Gemini 4 Live 首音频时间从上一代 Gemini 3.8 Live 的 1 秒以上降至 0.39 秒，Google 称提速 3 倍以上；高思考模式下 Tau Voice v2 得分 79.6%（上一代 65.1%）。Live Translate 则支持 70 多种语言的实时口语翻译，初始翻译等待时间从 3 秒以上降至 2 秒以内。两款模型已在 Gemini App、Google Translate、Google Meet、Search Live 与 Antigravity 上线，开发者可在 Google AI Studio 与 Gemini Live API 以预览版调用；Gemini 4 Live 还将用于 12 月 10 日开售的 Gemini 智能眼镜。这是 Gemini 4 系列在实时语音赛道的正面升级，直接对标 OpenAI 的实时语音能力——语音 Agent 能不能真正好用，延迟是第一道门槛。

## 0.39 秒首音频：实时语音的可用性门槛被压低

实时语音模型好不好用，第一感受就是“它开口有多快”。Gemini 4 Live 把首音频时间从 1 秒以上压到 0.39 秒，Google 称提速 3 倍以上；同时支持可调的思考强度，高思考模式下多步推理更可靠，Tau Voice v2 得分从上一代的 65.1% 升至 79.6%。模型还会在需要多步工具调用时先开口回应用户，再并行完成后台工作，让对话不冷场。新功能包括实时视觉回答、自定义声音复制，以及面向开发者的“主动视频”——模型分析实时画面，在场景变化时主动开口。Gemini 4 Live 已经在支撑 Gemini App 里带地方口音的新声音（巴西、印度、印尼、韩国、英国、美国），也是 Antigravity 语音模式背后的模型，可免提完成头脑风暴、多文件任务与调试；在 AI Mode 的 Search Live 里，它将在音频回答旁实时生成可扫读的视觉回应，未来几周全球 rollout。

## Live Translate：70 多种语言，翻译等待 2 秒以内

Gemini 4 Live Translate 把实时口语翻译的初始等待时间从 3 秒以上降至 2 秒以内，支持 70 多种语言，Google 称其在翻译质量与延迟的综合表现上处于同类模型前列，同时保持自然音色、最高的说话人相似度与稳定的语音输出。相关能力将用于戴耳机使用 Google Translate 的场景，以及 Google Meet 面向 Google AI 与 Workspace 订阅用户的语音翻译，并附带自动回声消除，让扬声器与可穿戴设备上的播放更清晰。12 月 10 日开售的 Gemini 智能眼镜也将由 Gemini 4 Live 驱动，提供“看到什么、问什么”的随身摄像头加语音助手。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 2 日，Google 发布 Gemini 4 Live 与 Gemini 4 Live Translate；首音频 0.39 秒、Tau Voice v2 高思考模式 79.6%、70 多种语言实时翻译等待 2 秒以内；已上线 Gemini App、Google Translate、Google Meet、Search Live、Antigravity，开发者预览版在 AI Studio 与 Gemini Live API 提供；12 月 10 日 Gemini 智能眼镜开售时将搭载 Gemini 4 Live。
- **为什么值得追踪**：实时语音是语音 Agent 落地的关键一环，延迟与多步任务可靠性直接决定它能不能从演示走进日常使用。Google 这次同时压低延迟、拉高推理质量并铺开到眼镜、会议、搜索等全线产品，是 Gemini 4 家族从“模型发布”走向“处处可用”的重要一步；与 OpenAI 实时语音能力的竞争也因此进入贴身阶段。
- **事实 vs 传闻/待验证**：发布日期与场合、0.39 秒首音频、79.6% Tau Voice v2 分数、70 多种语言、2 秒内翻译等待，均出自 Google 官方博客与 9to5Google 2026-12-02 的报道，可核实。Tau Voice v2 等分数均为 Google 自测，非独立审计；“翻译质量与延迟综合前列”的说法同样是 Google 自述。智能眼镜的实际体验要等 12 月 10 日开售后验证。
- **后续值得更新的证据**：第三方在真实通话与翻译场景下的延迟与准确率实测；Gemini 智能眼镜开售后的用户反馈；OpenAI 是否跟进升级实时语音模型。
