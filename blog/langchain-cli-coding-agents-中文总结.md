# LangChain《Building a CLI for coding agents》：CLI 的第一用户已从人变成 agent，五原则重建 LangSmith

- **分类**：博客 / 开发者工具、编码 Agent、CLI 设计、Agent 评测
- **机构/作者**：LangChain（LangSmith 团队，原文未列个人作者）
- **发布日期**：2026-12-18
- **收录日期**：2026-12-21
- **原文链接**：https://www.langchain.com/blog/building-a-cli-for-coding-agents
- **配图**：![每多一次调用都比上一次贵：按调用次数分组的每任务 token 中位数](images/langchain-cli-coding-agents.webp)
- **图片来源**：LangChain 原文图（cli-tokens-by-calls.png）

## 核心结论

编码 agent 已占 LangSmith CLI 的大部分流量，且五周内涨了近 4 倍。LangChain 用三个月按 agent 的需求重建这套 CLI（最初 3 月是为终端前的工程师建的），核心改动两条：**错误要写明修法**、**复合命令一调用办完常见事**。在自家 benchmark 的调试类任务上，命名命令比裸用 `langsmith api` 少用 30–78% token。他们把经验归纳为 agent 需要而人不需要的五件事：知道错在哪/下一步、重试不闯祸、接口可预测而非靠探索、常见事一调用办完、覆盖 LangSmith 全部功能。以下数字均为原文自述，未独立核验。

## 1. 说清错在哪、下一步跑什么

人对含糊报错耸耸肩，agent 把每个错误当真：报错含糊，它就猜，每猜一次就是一次带着完整对话的模型调用。重建后的失败信息写明失败类型与修复命令。具体三招：**语义化 exit code**——1 输入错误（改命令）、2 认证（请用户登录）、3 未找到（查正确 ID）、4 冲突（用已有资源）、5 等待超时（等或再查）、6 服务不可用（稍后重试）、7 限流（退避）；目前 opt-in，1.0 起默认，因为改 exit code 会弄坏已有脚本。**错误附修复命令**——缺 project/dataset/trace 时以列出合法选项的命令结尾；org 级 key 的权限错误会告诉 agent 跑 `langsmith workspaces list` 并传 `--workspace`；限流与查询超时写明等多久、缩小什么范围。**为 agent 猜错的名字留隐藏别名**——benchmark transcript 显示 agent 反复试不存在的名字，如用 `--start-time` 代替 `--since`，这些现在作为隐藏别名可用，未知命令还有「did you mean」建议。

## 2. 重试安全：幂等、显式确认、密钥不进对话

Agent 只要不确定第一次是否成功（比如超时后）就会重跑命令；读操作无所谓，写操作重试会造重复或撞冲突。对应设计：`datasets create`、`prompt create` 等支持 `--if-not-exists` 幂等创建，冲突时返回已有资源而非报错；所有破坏性命令要求确认，无终端时直接拒绝并告诉 agent 先与用户核对再带 `--yes` 重跑，agent 无法靠管道喂一个「y」删东西；凭证存在 OS keychain 里，agent 永远看不到、也贴不出来。

## 3. 接口可预测：省掉探索调用

能预测命令的 agent 就省掉查文档的那次调用——而 benchmark 显示输入 token 大致随调用次数平方增长，每多一次调用、任务越长越贵（原文图：1–4 次调用的任务 token 中位数 8K，5–8 次 27K，9–12 次 64K，13 次以上 254K）。可预测性靠统一约定：列表一律 cursor 分页（不跳不重）；处处 `--format json`、空列表是 `[]` 永不为 `null`（1.0 起管道输出默认 JSON）；`--jq` 处处可用且在发请求前编译、拼写错误立即失败；默认精简（`traces get` 只回树结构，要 inputs/outputs 才给）；答案不完整时（列表触顶、搜索只覆盖默认 7 天、存了多个 profile）在 stderr 发 JSON 通知、stdout 保持纯数据；改名不无声破坏——旧命令与 flag 至少保留三个月，并在 stderr 打印 JSON 弃用警告，写明替代名与移除版本。

## 4. 一调用办常见事：investigate / replay / verify

每个生成命令只做一个 API 操作，但 agent 的问题通常跨多步，于是为最常问的问题写了复合命令。`investigate` 回答「什么坏了」：对比近 24 小时与上周，并行读 run 统计、两个窗口各至多 200 个失败 run 与 open issues，剥掉 ID 与数字让同类超时落入同一组，按步骤与错误分组、标新发/持续，并返回确切的后续命令。`replay` 用生产失败的输入跑修复后的 app：每个 trace 的 inputs 以 JSON 从 stdin 喂入、退出 0 算成功，任何语言可写；每条 trace 给出 fixed/still failing/failing differently/timed out 裁定，`--fail-on` 可让 CI 把关。`verify` 检查修复上线后失败是否停止：只有零失败且流量足够到「预期至少出现 3 次失败」时才报 fixed，否则报 inconclusive，防止 agent 在一段安静期后就宣布修好。

## 5. 覆盖全 UI：命令由 API 生成 + 逃生口

目标是 UI 里能做的事 agent 都能从 CLI 做：多数命令由与 SDK 相同的 API 定义生成、并对真实 API 测试，新 API 上线命令同步上线；按 UI 使用热度排优先级（自定义 dashboard 的使用量远超预期，于是提前）；`langsmith api` 兜底调用任意端点，`api info <operation>` 返回确切请求 schema——一个命令可学、无命名命令时往往是最快路径。配套的 `langsmith setup` 会找到本机的 Claude Code、Cursor、Codex 并装上 LangChain skills 与 LangSmith MCP server；CLI 检测到 agent 在无 skills 情况下运行会建议跑 setup；`langsmith docs agents` 打印由已安装版本生成的参考，永远与本机版本一致。

## 诚实 benchmark：赢的输的都报

每版必跑同一 benchmark：15 个 LangSmith 真实任务（调试失败 project、对比两个实验、把失败变数据集、建在线评测器等），每轮自建测试数据并拦截、计数任何越界写，最后对真实 workspace 状态核查。每个任务跑两遍——全 CLI vs 只有 `langsmith api`（最接近直接调 HTTP API）——记录成败、成本、失败调用与不存在命令的调用。结果不全是好消息：13 个两者都过的任务上，全 CLI 略快但平均 token 更多；拆开看，调试与分析任务命名命令少用 30–78% token，建在线评测器 api-only 全败、命名命令成功，但个别 setup 任务全 CLI 更贵、建 annotation queue 贵至 9 倍。贵在哪里，transcript 给了答案：错误没指路、命令命名与邻居不一致、命令尚不存在——每条都上了修复清单，benchmark 会验证修复是否有效。另有第二套 benchmark：8 个植入已知根因的生产事故加 1 个自动化规则任务，最新版上 Claude Opus 与 Sonnet、GPT-5.5、GPT-5.6 Sol 每次尝试全过；Sonnet 5.5 比 10 月构建调用更少、成本低约 30%。给工具作者的四条建议：agent 的每次猜测都是你要付的调用，分页/输出/命名选一种方式处处一致；答案附带下一条命令；保留 `langsmith api` 式通用逃生口；在真实任务上 benchmark，并读你输掉的 transcript——本文多个修复正来自于此。Benchmark harness 已开源。

## 事实 vs 传闻/待验证

- **发生了什么**：LangChain 2026-12-18 发文，称编码 agent 已占 LangSmith CLI 大部分流量、五周涨近 4 倍，团队用三个月按五原则（错误指路、重试安全、接口可预测、一调用办常见事、覆盖全 UI）重建 CLI，调试类 benchmark 任务上命名命令比裸 `langsmith api` 少 30–78% token。
- **为什么值得追踪**：开发者工具的第一用户已从人变成 agent，这篇给出可直接抄的工具设计清单（语义化 exit code、错误附修复命令、隐藏别名、幂等创建、stderr JSON 通知、verify 的「预期 ≥3 次失败」门槛）与「读 transcript 找亏损点」的评测方法，对自建 harness/CLI 极实用。
- **事实 vs 传闻/待验证**：全部数字为 LangChain 原文自述，未独立核验；benchmark 是自家 15 任务加 8 个植入事故，任务选择与判分都在自家手里；且原文自己报了反面结果——13 个双过任务上全 CLI 平均 token 更多、个别 setup 任务贵至 9 倍，30–78% 只适用于调试/分析类任务，不能读成全面省 token。
- **后续值得更新的证据**：1.0 发布时语义化 exit code 与管道默认 JSON 是否如期转默认；修复清单（错误指路、命名一致、缺失命令）落地后 benchmark 的 token 变化；其他开发者工具是否跟进同类 agent-first CLI 设计。
