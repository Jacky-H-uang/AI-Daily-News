# OpenAI 收购 Pierre Computer：Codex 从“写代码”向下伸到“存代码”

- **分类**：新闻 / 收购、开发者工具
- **机构**：OpenAI、Pierre Computer
- **发布日期**：2026-11-04
- **收录日期**：2026-11-05
- **原文链接**：https://www.unite.ai/openai-to-acquire-pierre-computer-and-bring-code-storage-to-codex/
- **配图**：![Codex 与代码存储](images/openai-pierre-codex.webp)

## 核心结论

OpenAI 在 11 月 4 日宣布收购开发者工具初创公司 Pierre Computer，交易金额未披露，收购完成需经监管批准、此前两家公司保持独立。Pierre 的主打产品 Code Storage 是一个面向机器的 Git 代码存储服务，其开源项目 Trees 与 Diffs 早已内置在 Codex 应用里、负责文件浏览与变更展示。收购完成后，Code Storage 将被整合进 Codex：这意味着 OpenAI 的编程智能体平台正从“帮你写代码”向下延伸到“替你存代码、管代码历史”——也就是 GitHub 所在的那一层。Axios 对这笔交易的解读是“OpenAI 剑指 GitHub”，但 OpenAI 自己的公告里并未点名 GitHub，而微软既是 OpenAI 的大股东、也是 GitHub 的母公司，这层关系让解读需要打折。

## 为什么是现在：Pando 与 Codex 的拼图

这笔收购落在 OpenAI 11 月 2 日公开自研 Git 后端 Pando 的两天之后。Pando 是 OpenAI 内部单体仓库的后端，据称用 Codex 在 10 周内从立项做到生产上线、今年 4 月起承载生产流量，中位推送延迟降低近 80%。两件事拼在一起，方向很清楚：当 AI 智能体成为写代码的主力，代码存储层需要为“机器高频读写”而非“人类偶尔提交”重新设计——低延迟、无速率限制、可编程的 Git 基础设施。Pierre 的 Code Storage 定位正是“白标、超低延迟的 Git 基础设施层”，已有 Lovable、Poke、Bolt、Amp 等一批 AI 原生应用客户。

## 已证实与待验证、后续看什么

- **发生了什么**：OpenAI 宣布收购 Pierre Computer，Code Storage 将整合进 Codex，开源项目继续开源，现有 Code Storage 客户在交易完成后可继续使用该服务。
- **为什么值得追踪**：这是 OpenAI 围绕 Codex 的又一次收购，标志着编程智能体的竞争从“模型写代码能力”扩展到“代码全生命周期基础设施”；而 GitHub 的母公司微软与 OpenAI 的竞合关系，是这条线最大的变量。
- **事实 vs 公司自述/待验证**：收购与整合计划来自 OpenAI 公告与 Axios 报道；“挑战 GitHub”是 Axios 的解读、非 OpenAI 原话；交易金额、预计完成时间、整合后的定价与打包方式均未披露。
- **后续值得更新的证据**：监管审批进展与完成时间；Code Storage 整合进 Codex 的具体形态；微软/GitHub 是否有回应动作。
