# Anthropic 推出自托管 Claude Managed Agents 私有测试版

- **分类**：新闻 / 企业 Agent
- **机构**：Anthropic（美国）
- **发布日期**：2026-11-12
- **收录日期**：2026-11-14
- **原文链接**：https://claude.com/resources/articles/self-hosted-claude-managed-agents
- **配图**：![Anthropic 自托管 Claude Managed Agents](images/anthropic-self-hosted-managed-agents.webp)

## 核心结论

Anthropic 11 月 12 日宣布，自托管 Claude Managed Agents 进入私有测试版：企业可以在自己的云环境或本地机房运行整个 Managed Agents 服务，包括 Agent 编排层（harness）、沙箱、凭证管理与会话历史。模型调用本身不搬家——每次调用仍发往客户选定的模型提供方：Anthropic 直连、Amazon Bedrock、Google Agent Platform、Microsoft Foundry，或客户自己的网关。测试版仅面向符合条件的组织，需通过 Anthropic 客户团队申请，未公布定价与全面开放时间。这是继 4 月托管服务上线、5 月自托管沙箱之后，Anthropic 把 Agent 控制平面交给客户的第三步。

## 搬进客户机房的，与留在外面的

自托管部署由三部分组成：cma-server 提供 Managed Agents API、运行 Agent 循环并存储 Agent 与会话；PostgreSQL 16 或更高版本数据库保存历史记录；Worker 在客户自己的沙箱里执行 Agent 的 shell 与文件工具。服务器本身不运行 Agent 的 shell 或文件工具。Anthropic 明确表示，它对客户的自托管服务器及其日志没有远程访问权限。模型流量是唯一留在外面的部分：每次调用仍要离开客户环境，Anthropic 同时说明，若客户与 Anthropic 签有零数据留存（ZDR）协议，该协议对发往 Claude 的请求同样适用。

## 四条 Agent 安全架构原则

Anthropic 在公告中重申了 Managed Agents 的四条设计原则，无论托管还是自托管都适用：第一，"大脑"与"手"分离——编排层调用 Claude，沙箱执行代码，两者分开，Agent 的代码在沙箱里跑，循环、历史与保险库密钥留在沙箱外；第二，凭证不出沙箱——MCP 工具与受支持 API 调用的凭证由沙箱外的代理代为附加，自托管部署还可接入客户自己的密钥管理系统；第三，网络访问可限制——每个环境可限定允许访问的主机列表，其余请求一律拦截；第四，每次会话留有完整记录——Agent 的每一步、每次工具调用及返回结果都可通过 OpenTelemetry 导出到客户已有的监控工具。

## 口径与待验证之处

- **发生了什么**：Anthropic 11 月 12 日宣布自托管 Claude Managed Agents 私有测试版，企业可在自有云或本地运行整套服务（服务器、数据库、沙箱 Worker）；模型调用发往客户选定的提供方；仅限符合条件的组织通过客户团队申请。
- **为什么值得追踪**：长期运行的 Agent 正在接手修构建、测发布、清 bug 积压等关键工作，控制平面放在谁手里成了企业采购的硬门槛；Anthropic 这一动作直接回应了金融、医疗等受监管行业"代码不能出内网"的要求，也与 Mistral 11 月 6 日把 Studio 推向客户 VPC 与本地部署形成对照——"自托管 Agent 平台"正在成为大模型厂商的新竞争维度。
- **事实 vs 公司自述/待验证**：测试版状态、部署结构、模型路由选项、ZDR 适用性为 Anthropic 官方公告；"Anthropic 对自托管服务器无远程访问"为公司声明，尚未经第三方审计验证；据发布当日的报道，自托管版本缺失 7 项托管功能（云环境、Files API、Webhook、定时部署、dreams 等），且托管服务的 Agent、技能、凭证与会话历史无法迁移，需重建；服务器授权条款要求收到安全通知后 8 小时内回滚版本、1 个工作日内打上安全更新。
- **后续值得更新的证据**：首批测试客户名单与落地案例；自托管版本补齐缺失功能的节奏；定价模式（服务器授权是否收费）；是否有第三方审计验证"无远程访问"的说法；Mistral 与其他厂商的自托管方案对比。
