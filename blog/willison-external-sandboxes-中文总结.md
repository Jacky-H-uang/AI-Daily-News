# Simon Willison：给编程 Agent 套上“外部沙箱”，但 Claude Code 的读写还在沙箱外

- **分类**：博客 / Agent 安全、沙箱
- **作者**：Simon Willison（与 Prime Radiant 合作；Willison 每周为 Prime Radiant 工作一天）
- **发布日期**：2026-11-17
- **收录日期**：2026-11-18
- **原文链接**：https://blog.primeradiant.com/external-sandboxes-for-coding-agents/
- **配图**：![编程 Agent 外部沙箱](images/willison-external-sandboxes.webp)

## 核心结论

Simon Willison 与 Prime Radiant 11 月 17 日发布“外部沙箱”（external sandbox）模式与三款原型服务器：Agent 本体留在用户 Mac 上，只把代码执行发进受限的 Linux 环境——external-sandbox-v86（Node.js，用编译为 WebAssembly 的 v86 模拟器跑 Alpine Linux）、external-sandbox-container（Python 封装 Apple Containers 跑 Linux）、external-sandbox-quicksand（Python + 微软 Quicksand + QEMU 跑完整虚拟机）。三款共享同一 localhost Web API，支持 Claude Code、Codex、Pi 三款 Agent，默认均无外部网络访问，可预先限定命令能访问的文件夹与网络目标。最关键的一点必须写清：三款 Agent 进沙箱的程度并不相同——Claude Code 只有 Bash 工具进沙箱，其原生 Read/Edit 工具仍直接在宿主机上读写，因此文件挂载限制拦不住 Claude Code 直接读改 Mac 上的文件；Codex 会把进程与文件系统操作（含原生 apply_patch）都送进沙箱；Pi 则把 bash/read/write/edit/grep/find/ls 都送进去。作者明确表示这些只是实验原型、未经审计到可托付敏感工作的程度。另附：Willison 在个人博客 simonwillison.net 同日（11 月 17 日）发布了同名短文，链接指向上述 Prime Radiant 博客长文，本文以该长文为准。

## 外部沙箱：Agent 留在外面，执行关进里面

“外部沙箱”这个名字的关键在“外部”二字：沙箱在 Agent 之外，而非把 Agent 装进沙箱。Willison 与 Prime Radiant 考虑过两种做法——把 Agent 整个放进沙箱跑，或让 Agent 留在外面、只把命令发进沙箱——他们选了后者，理由是这样 Agent 无法修改自身或直接环境，沙箱边界更清晰、更易审计。两种做法的示意图是：Mac 上的 Agent（Claude Code、Codex 或 Pi）向 localhost 上的沙箱服务器发命令，服务器在 Linux 虚拟机里执行，虚拟机只能接触用户挂载的文件夹，并通过带白名单的代理访问被允许的网络目标——这两条是虚拟机仅有的对外通道。三款原型实现同一协议，可以混搭：v86 版默认跑在 8686 端口，Apple Containers 版 8687，Quicksand 版 8688，三者可并行。最简单的演示只需两条 npx 命令：先启动 v86 沙箱，再启动 Pi 并指向沙箱地址，在 Pi 里跑 `!uname -a`，看到 Linux 内核版本即证明命令进了沙箱而非 macOS。

## 默认断网、凭证替换：沙箱的网络与密钥设计

三款沙箱默认均无外部网络访问，这是针对提示注入导致数据外泄的默认防护——Willison 把“能读私有数据 + 能接触不可信内容 + 能对外通信”称为“致命三联”（lethal trifecta），断网直接切断了第三环。需要联网时，可用 `--proxy` 选项经 HTTP/HTTPS 代理放行，且只能访问白名单里的主机与 HTTP 方法；代理的 CA 证书会注入沙箱，忽略代理设置的直连请求仍会被拦截。代理还实现“凭证替换”（credential replacement）：沙箱内的代码向指定 API（如 GitHub API）发请求时，代理在宿主机一侧把真实密钥加进请求头，密钥本身既不进沙箱、也不暴露给 Agent。作者同时提醒：被允许的主机可能在响应里把凭证回显回来，所以凭证规则只应配给可信服务，且方法与路径要收窄。此外还有 Web UI，可在运行中修改网络策略、查看请求日志与内置终端。文件方面，用户自行决定挂载哪些文件夹、读写还是只读；但作者提醒，读写挂载仍意味着 Agent 能损坏该文件夹里的任何东西，建议纳入版本控制、能只读就只读。

## 三款 Agent 的进沙箱程度并不相同

这是整篇文章最容易误读、也最重要的一点：同一个沙箱，三款 Agent 的覆盖面不一样。Claude Code 只把 Bash 工具的命令送进沙箱（通过 `CLAUDE_CODE_SHELL_PREFIX` 环境变量给每条 Bash 命令加前缀转发），其原生 Read 与 Edit 工具仍在宿主机上直接运行——挂载规则能管住 Claude 的 Bash 命令，却管不住它直接读改 Mac 上的文件。Codex 则把进程与文件系统操作、包括原生 `apply_patch` 都送进沙箱（通过 `codex exec-server` 的 JSON-RPC 协议与 `environments.toml` 配置，测试基于 Codex CLI 0.164.0）。Pi 的覆盖最全：扩展 `external-sandbox-pi` 把 bash、read、write、edit、grep、find、ls 七个工具都换成走沙箱的版本，配合 `--no-builtin-tools` 可确保扩展加载失败时 Pi 在本机上没有任何可用工具。换言之，同一套沙箱下，Pi 与 Codex 的隔离接近完整，Claude Code 仍有一条绕过挂载限制的读写通道；用 Claude Code 时若想真正隔离文件读写，还需配合其他手段。作者还提到，三款实现之外另有协议规范与一致性测试工具（见 github.com/prime-radiant-inc/external-sandbox），便于他人基于其他技术搭建兼容的沙箱服务器。

## 事实 vs 传闻/待验证

- **发生了什么**：Simon Willison 与 Prime Radiant 于 2026 年 11 月 17 日发布“外部沙箱”模式与三款原型服务器（v86、Apple Containers、Quicksand），共享同一 localhost Web API，支持 Claude Code、Codex、Pi；三款默认均无外部网络访问，可限定文件夹与网络目标；另有协议规范与一致性测试工具。
- **为什么值得追踪**：它把 Agent 安全从“靠模型自己判断每一步是否安全”（如 Claude Code 的 auto mode、Codex 的 auto-review）转向“不依赖模型判断的硬边界”；对想尝试本地小模型的用户尤其 relevant——小模型更容易出错、更易受提示注入攻击；同一协议兼容三款 Agent 与三款沙箱，验证了模式的可移植性。
- **事实 vs 传闻/待验证**：三款原型的实现方式、默认断网、凭证替换、端口号与接入方式均来自 Prime Radiant 博客原文（已用原文核对）；Claude Code 仅 Bash 进沙箱、Read/Edit 仍在宿主机读写，Codex 与 Pi 的覆盖范围均来自原文对三款 Agent 接入方式的说明；作者明确表示这些只是实验原型、未经审计到可托付敏感工作的程度；Willison 每周为 Prime Radiant 工作一天，本文已在作者栏注明这一关联；“致命三联”的表述为 Willison 本人的说法。
- **后续值得更新的证据**：社区对三款原型的实测与逃逸测试结果；Claude Code 是否有办法把 Read/Edit 也纳入沙箱；Prime Radiant 是否发布审计或加固版本；协议规范与一致性测试工具的采用情况；与 Anthropic 开源 srt（Sandbox Runtime）等方案的对比。
