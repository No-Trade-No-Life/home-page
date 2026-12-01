export type Locale = "zh" | "en";
export const zh = {
  "nav.ecosystem": "产品生态",
  "nav.connection": "协同之力",
  "nav.about": "我们的理念",
  "nav.explore": "探索生态",
  "nav.language": "选择语言",
  "nav.menu": "打开导航",
  "nav.close": "关闭",
  "nav.skip": "跳到主要内容",
  "hero.eyebrow": "为智能而构建 · 为价值而连接",
  "hero.description":
    "让智能成为行动，让连接创造价值。\n十二个独立产品，组合不止一种。",
  "hero.cta": "探索产品宇宙",
  "hero.secondary": "了解我们的理念",
  "hero.coordinate": "数据 × 智能 × 协作 × 价值",
  "hero.scroll": "向下探索",
  "hero.art": "缓慢旋转的银绿色环形粒子雕塑，象征产品之间的连接",
  "hero.pause": "暂停动态效果",
  "hero.play": "播放动态效果",
  "hero.caption": "独立运行，彼此连接。",
  "products.eyebrow": "01 / 产品生态",
  "products.title": "各自强大。",
  "products.title2": "彼此成就。",
  "products.description":
    "从智能协作，到基金投资。\n每个产品独立运行，也能参与不同的组合。",
  "products.all": "全部产品",
  "products.ai": "智能协作",
  "products.more": "了解产品",
  "products.open": "打开产品",
  "products.count": "个产品",
  "products.detail": "产品介绍",
  "products.capabilities": "核心能力",
  "products.architecture": "软件架构",
  "architecture.rustServer": "Rust Server",
  "architecture.cfWorkers": "CF Workers · Serverless",
  "linkit.role": "人与人的连接",
  "linkit.title": "连接，从对话开始。",
  "linkit.description":
    "让人、社群与智能体在同一个空间相遇。消息、通知与 Bot，把协作带到身边。",
  "linkit.detail":
    "Linkit 是生态中的沟通入口。通过个人主页、私信、群组和原生 Bot，让用户之间的交流与应用通知发生在同一个地方。",
  "linkit.f1": "个人主页与用户发现",
  "linkit.f2": "私信、群组与文件分享",
  "linkit.f3": "Bot API 与即时通知",
  "cybion.role": "智能体执行引擎",
  "cybion.title": "不止思考，更能行动。",
  "cybion.description":
    "连接模型、上下文与真实设备。让 AI 从一段对话，走向可以完成的任务。",
  "cybion.detail":
    "Cybion 提供云端 Agent 执行能力，将推理与工具执行连接起来。独立对话组织任务，Worker 将浏览器、命令行和设备操作带入工作流。",
  "cybion.f1": "独立任务与对话管理",
  "cybion.f2": "跨设备 Worker 与工具调用",
  "cybion.f3": "上下文与消息生态集成",
  "norm.role": "可验证的 AI 中转",
  "norm.title": "多种模型，一条钥匙。",
  "norm.description":
    "把兼容的模型上游收进一个 OpenAI 兼容端点：上游自备、逐请求记账，Token 费 100% 转给提供方。",
  "norm.detail":
    "Norm 是一个 Serverless 的 AI 中转与 P2P 模型市场：一个 Cloudflare Worker 加一个 D1，仓库里不放任何上游密钥。身份是浏览器本地持有的 Ed25519 密钥，消费用独立的 sk-norm-… Token；请求与响应不留存，每个上游的 base_url 与构建哈希都公开可核验。账本用整数纳美元逐请求记账：Gas 按实际 Cloudflare 成本收（1.0× 成本价），Token 费 100% 转给上游提供方；充值与提现走 Base 主网不可升级的 USDC 金库，全站资金公开验资。",
  "norm.f1": "一个 OpenAI 兼容端点，四种方言互通",
  "norm.f2": "BYOK 上游与逐型号公开上架",
  "norm.f3": "纳美元逐请求记账与 Base USDC 出入金",
  "exe.role": "跨设备执行",
  "exe.title": "把设备，交给智能。",
  "exe.description":
    "接上一个 MCP，就能操作你名下的所有设备：执行命令、读取图片。身份只是一对密钥，公钥就是地址。",
  "exe.detail":
    "eXe（Executable）把调用方与设备连起来：调用由调用方签名后经中继投递，设备核对本地 trust 列表后才执行，结果用同一把密钥密封回传。中继只转信封，读不懂内容；一台机器既可以当设备，也可以当调用方。",
  "exe.f1": "跨设备命令执行与读图",
  "exe.f2": "Ed25519 身份：公钥即地址",
  "exe.f3": "设备端 trust 白名单与密封回传",
  "docs.role": "你的文档与上下文",
  "docs.title": "让智能，真正理解你。",
  "docs.description":
    "记录思考，组织知识，保留独有的判断。让你的文档与上下文，成为智能的起点。",
  "docs.detail":
    "Docs 是个人文档与上下文的容器。以云文档、版本历史与 Markdown 发布为起点，组织真正属于你的经验、知识和长期思考，为智能协作提供有深度的背景。现在整站运行在 Cloudflare Workers 上，文档与版本存于 D1，媒体存于 R2。",
  "docs.f1": "云文档与内容发布",
  "docs.f2": "个人知识与上下文组织",
  "docs.f3": "面向 Agent 的上下文连接",
  "tickets.role": "面向 Agent 的工单",
  "tickets.title": "报障与修复，各有 Agent。",
  "tickets.description":
    "报障人只需说清哪里不对。自己的 Agent 补齐现场，项目所有者的 Agent 消化队列。",
  "tickets.detail":
    "Tickets 是为 AI Agent 设计的工单系统。报障侧的 Cybion Thread 用报障人自己的账号只读排查，写回现场证据；修复侧由项目所有者的终极机器轮询队列，按需唤醒修复 Thread。Reporter 与 Resolver 两种 Agent 令牌分别绑定单张工单与单个项目，人只看结论。",
  "tickets.f1": "报障 Agent 自动补齐现场证据",
  "tickets.f2": "终极机器按队列唤醒修复 Agent",
  "tickets.f3": "Reporter / Resolver 双令牌隔离",
  "meeting.role": "会议与转写",
  "meeting.title": "会开完，纪要已经在。",
  "meeting.description":
    "多人音视频、逐段转写与 AI 摘要。媒体走 Cloudflare Realtime，文字走 Norm。",
  "meeting.detail":
    "Meeting 是一个基于 Cloudflare Realtime 的最小视频会议：WebRTC 媒体由 RealtimeKit 的 SFU 与 TURN 承载，Worker 只负责签发加入令牌。浏览器按人声切片上传到 R2，D1 保存索引，Norm 逐段转写并按需生成摘要；静音不产生上传与调用。",
  "meeting.f1": "多人音视频，媒体由 Cloudflare Realtime 承载",
  "meeting.f2": "按人声切片转写，静音不计费",
  "meeting.f3": "转写与 AI 摘要解耦",
  "autolabs.role": "AI for Science · 研究地图",
  "autolabs.title": "每一次实验，都留在图上。",
  "autolabs.description":
    "托管的研究地图：一个实验一行，思路、结果、指标并排。与 Cybion 集成，计算跑在你自己的机器上。",
  "autolabs.detail":
    "AutoLabs 托管的不是一堆结果，而是一张研究地图。一个项目就是一族 <Domain>-Labs，每个实验在地图上占一行，同时给出它想验证什么（思路）、得到了什么（结果），以及一组同口径的指标。实验文件内容寻址保存，快照不可变，Gate 与指标契约把判定写进数据库不变量，SOTA 的每次晋升、降级与排除都有账。执行不在这里发生：每轮 Run 绑定一个 Cybion Thread，在你自己的机器上跑完并把结果写回。",
  "autolabs.f1": "每个实验一行：思路、结果、指标",
  "autolabs.f2": "不可变快照、Gate 与指标契约",
  "autolabs.f3": "每轮实验绑定 Cybion Thread",
  "midas.role": "支付与结算",
  "midas.title": "让价值，自由流动。",
  "midas.description":
    "以美元记账，连接稳定币支付、内部转账与应用结算，构建生态的价值通道。",
  "midas.detail":
    "Midas 是移动优先的支付基础设施，以美元作为账本单位，支持 EVM 网络上的 USDC / USDT 充值与提现、内部转账，以及经用户授权的应用支付。",
  "midas.f1": "USDC / USDT 充提",
  "midas.f2": "美元账本与内部转账",
  "midas.f3": "授权支付与应用结算",
  "exchange.role": "基金管理与资产审计",
  "exchange.title": "多个账户，一目了然。",
  "exchange.description":
    "将账户、持仓与净值汇入统一视图。创建和管理基金，让投资记录可以核对、审计与复盘。",
  "exchange.detail":
    "1Exchange 将交易所、远程来源与手动账户组织为统一的资产视图，支持组合账户、净值历史与 Fund 管理。在基金场景中，审计指对账户、持仓、成交及基金记录的核对与复盘。",
  "exchange.f1": "多来源账户与持仓聚合",
  "exchange.f2": "组合账户与净值记录",
  "exchange.f3": "基金创建、管理与记录核对",
  "hit.role": "人在回路的交易执行",
  "hit.title": "你的判断，精准执行。",
  "hit.description":
    "将外部目标信号交给专用执行器。凭证、参数与信号分离，让交易执行可控、可追溯。",
  "hit.detail":
    "HIT（Human-in-the-loop Trader）将外部信号转化为交易执行。由用户管理和启用执行器，连接 Binance、OKX 与 CTPD 的专用策略；HIT 本身不生成交易信号。",
  "hit.f1": "外部目标信号接入",
  "hit.f2": "交易所专用执行策略",
  "hit.f3": "人工控制与信号记录",
  "hit.risk": "实盘交易涉及资金风险。HIT 不生成信号，也不承诺任何收益。",
  "about.eyebrow": "03 / 我们的理念",
  "about.title": "价值，",
  "about.title2": "在交换中发生。",
  "about.description":
    "Trade 不只是交易。\n它是想法的碰撞、能力的协作，也是价值的流动。\n我们构建工具，让每一次连接都更有意义。",
  "about.p1.title": "专注，而不孤立",
  "about.p1.body": "每个产品有清晰的职责，可以独立使用，也可以按目标重新组合。",
  "about.p2.title": "智能，始于人",
  "about.p2.body": "技术放大人的判断与行动，而不是替代人的价值。",
  "about.p3.title": "开放，才有可能",
  "about.p3.body": "让知识、能力与价值流动起来，生长出新的可能。",
  "footer.title": "下一次连接，",
  "footer.title2": "从你开始。",
  "footer.cta": "找到你的工具",
  "footer.tagline": "构建智能与价值相连的世界。",
  "footer.products": "探索产品",
  "footer.connect": "保持连接",
  "footer.community": "Linkit 社区",
  "footer.github": "开源项目",
  "footer.back": "回到顶部",
  "footer.risk":
    "本站为产品介绍，不构成投资建议。涉及支付或交易的服务，请在使用前了解相应规则与风险。",
  "footer.copyright": "No Trade No Life. 保持连接，持续构建。",
  "products.fund": "基金投资",
  "products.shared": "跨场景能力",
  "products.views": "场景示例",
  "products.viewNote": "按场景探索，不按场景划界。产品可以出现在多个视图中。",
  "firma.role": "共享数据发布",
  "firma.title": "一份数据，共同取用。",
  "firma.description":
    "共享是默认的，本地是按需取得的子集。以同一份数据清单，连接发布者与使用者。",
  "firma.detail":
    "Firma（Firmament）是生态中的 Single Truth Publisher（单一真相发布方）。采集与调度由外部发布者负责，Firma 专注保管和分发数据：生态认证内默认开放读取，以署名和审计为写入治理原则。导出与目录同步共用清单，让用户按需取得可校验的本地子集。",
  "firma.f1": "冷热数据与统一文件清单",
  "firma.f2": "文件导出与授权目录增量同步",
  "firma.f3": "SHA-256 校验与本地订阅子集",
  "firma.availability":
    "外部发布接口仍在规划中。冷库归档由管理员配置和触发；目录同步需要兼容浏览器及用户授权。",
  "connection.eyebrow": "02 / 场景与组合",
  "connection.title": "场景，是起点。",
  "connection.title2": "组合，没有定式。",
  "connection.description":
    "十二个产品，不是一条固定链路。\n智能协作与基金投资，是其中两种组合方式。",
  "connection.open": "开放组合",
  "connection.ai": "智能协作",
  "connection.fund": "基金投资",
  "connection.open.title": "独立的能力，开放的连接。",
  "connection.open.description":
    "从你要完成的事情出发，选择数据、上下文、智能、执行、沟通和结算能力。产品没有唯一的搭配方式，也不被某个场景限定。",
  "connection.open.caption": "十二个独立产品 · 按目标自由组合",
  "connection.ai.title": "先找到人，再让分身协作。",
  "connection.ai.description":
    "在 Linkit 找到合适的人，由各自的 Cybion 分身展开协作。Cybion 用 eXe 在真实设备上执行，通过 Norm 获得智能供应；每次调用按纳美元逐请求记账。",
  "connection.ai.resources": "Cybion 按任务连接执行能力与智能供应",
  "connection.ai.billing":
    "Norm 逐请求记账：Gas 付给 Norm，Token 费 100% 归上游提供方",
  "connection.ai.linkit.label": "找到人",
  "connection.ai.linkit.body": "发现彼此，建立联系，把协作带入对话。",
  "connection.ai.cybion.label": "分身协作",
  "connection.ai.cybion.body": "承载人的智能体分身，组织任务、工具与协作。",
  "connection.ai.exe.label": "设备执行",
  "connection.ai.exe.body":
    "把签名调用投递到已授权的设备上执行，结果密封回传。",
  "connection.ai.norm.label": "智能供应",
  "connection.ai.norm.body":
    "为 Cybion 提供兼容的模型访问，并记录调用用量与费用。",
  "connection.fund.title": "从募集资金，到基金运营。",
  "connection.fund.description":
    "Midas 承接募资收款，Firma 提供数据，Cybion 开展研究并形成生产策略，HIT 执行实盘交易；随后在 1Exchange 创建和管理基金，通过 Linkit 进行投资者沟通管理。",
  "connection.fund.midas.label": "募资收款",
  "connection.fund.midas.body":
    "用支付与转账能力承接募集资金，并处理授权结算。",
  "connection.fund.firma.label": "研究数据",
  "connection.fund.firma.body":
    "从共享数据清单读取、导出或同步研究所需的数据。",
  "connection.fund.cybion.label": "形成生产策略",
  "connection.fund.cybion.body":
    "组织研究、调用模型与工具，形成经人工确认的生产策略。",
  "connection.fund.hit.label": "实盘交易落地",
  "connection.fund.hit.body":
    "执行策略产生的外部目标信号，由用户控制实盘启停与参数。",
  "connection.fund.exchange.label": "创建与管理基金",
  "connection.fund.exchange.body":
    "组织基金与账户，核对持仓、成交和净值记录，支持审计复盘。",
  "connection.fund.linkit.label": "投资者沟通管理",
  "connection.fund.linkit.body":
    "连接投资者，围绕基金开展对话、通知与社群管理。",
  "connection.fund.caution":
    "这是基金投资的一种场景组合，不是自动打通的投资服务。研究判断、策略确认与交易风险由使用者管理；HIT 不生成信号，也不承诺收益。",
  "connection.shared.eyebrow": "跨场景能力",
  "connection.shared.title": "沟通与结算，贯穿不同场景。",
  "connection.shared.description":
    "Linkit 与 Midas 可以参与每一种组合，既是场景中的角色，也是跨场景的公共能力。",
  "connection.shared.linkit": "连接人与人、协作与通知。",
  "connection.shared.midas": "连接支付、转账与授权应用结算。",
  "connection.more.title": "更多组合，由你定义。",
  "connection.more.body":
    "同一份数据可以进入研究，也可以成为协作素材；同一个分身可以参与不同任务。场景只是示例，新的组合会随着人的需求继续出现。",
  "connection.hint": "点击产品节点，了解独立能力",
  "connection.note": "能力组合示意 · 不代表接口已全部打通或实时运行状态",
  "footer.products.more": "更多产品",
  "firma.f4": "Parquet / S3 归档与冷文件回源",
} as const;
export type CopyKey = keyof typeof zh;
export const en: Record<CopyKey, string> = {
  "nav.ecosystem": "Ecosystem",
  "nav.connection": "Connected by design",
  "nav.about": "Our philosophy",
  "nav.explore": "Explore ecosystem",
  "nav.language": "Choose language",
  "nav.menu": "Open navigation",
  "nav.close": "Close",
  "nav.skip": "Skip to content",
  "hero.eyebrow": "BUILT FOR INTELLIGENCE. CONNECTED BY VALUE.",
  "hero.description":
    "Turn intelligence into action. Turn connection into value.\nTwelve independent products. More than one way to connect.",
  "hero.cta": "Explore the ecosystem",
  "hero.secondary": "Our philosophy",
  "hero.coordinate": "DATA × INTELLIGENCE × CONNECTION × VALUE",
  "hero.scroll": "SCROLL TO EXPLORE",
  "hero.art":
    "A slowly rotating silver and green toroidal particle sculpture representing connected products",
  "hero.pause": "Pause motion",
  "hero.play": "Play motion",
  "hero.caption": "Independent by nature. Connected by design.",
  "products.eyebrow": "01 / THE ECOSYSTEM",
  "products.title": "Powerful alone.",
  "products.title2": "Better together.",
  "products.description":
    "From intelligent collaboration to fund investing.\nIndependent products, open to different combinations.",
  "products.all": "All products",
  "products.ai": "Intelligent collaboration",
  "products.more": "Discover product",
  "products.open": "Open product",
  "products.count": "products",
  "products.detail": "Product overview",
  "products.capabilities": "CAPABILITIES",
  "products.architecture": "ARCHITECTURE",
  "architecture.rustServer": "Rust Server",
  "architecture.cfWorkers": "CF Workers · Serverless",
  "linkit.role": "HUMAN CONNECTION",
  "linkit.title": "It starts with a conversation.",
  "linkit.description":
    "A shared space for people, communities, and agents. Messages, notifications, and bots bring collaboration closer.",
  "linkit.detail":
    "Linkit is the communication layer of the ecosystem. Profiles, direct messages, groups, and native bots bring human conversations and application notifications into one place.",
  "linkit.f1": "Profiles and people discovery",
  "linkit.f2": "Direct messages, groups, and files",
  "linkit.f3": "Bot API and instant notifications",
  "cybion.role": "AGENT EXECUTION",
  "cybion.title": "Beyond thought. Into action.",
  "cybion.description":
    "Connect models, context, and real devices. Take AI beyond a conversation and into work that gets done.",
  "cybion.detail":
    "Cybion provides hosted agent execution, connecting reasoning with tools. Independent conversations organize tasks, while workers bring browsers, terminals, and device operations into the workflow.",
  "cybion.f1": "Independent tasks and conversations",
  "cybion.f2": "Cross-device workers and tools",
  "cybion.f3": "Context and messaging integrations",
  "norm.role": "VERIFIABLE AI RELAY",
  "norm.title": "Many models. One key.",
  "norm.description":
    "Bring compatible model upstreams behind one OpenAI-compatible endpoint: your own keys, per-request billing, and token fees that go 100% to the provider.",
  "norm.detail":
    "Norm is a serverless AI relay and peer-to-peer model market: one Cloudflare Worker and one D1, with no upstream keys in the repository. Identity is an Ed25519 key held in the browser and consumption is a standalone sk-norm-… token. Requests and responses are never stored, and every upstream base_url and the build hash are publicly verifiable. The ledger keeps integer nanodollars per request: Gas is billed at actual Cloudflare cost (1.0×, no margin) while token fees pass 100% to the upstream provider. Deposits and withdrawals run through an immutable USDC vault on Base, with public reserve attestation.",
  "norm.f1": "One OpenAI-compatible endpoint, four dialects bridged",
  "norm.f2": "BYOK upstreams with per-model public listings",
  "norm.f3": "Nanodollar per-request billing and Base USDC rails",
  "exe.role": "CROSS-DEVICE EXECUTION",
  "exe.title": "Devices, meet intelligence.",
  "exe.description":
    "Connect one MCP and act on every device you own: run shell commands, read images. Identity is just a key pair — the public key is the address.",
  "exe.detail":
    "eXe (Executable) links callers and devices. A call is signed by the caller and relayed as an envelope; a device runs it only when the caller is on its local trust list, then returns the result sealed to the same key. The relay moves envelopes it cannot read, and one machine can be both a device and a caller.",
  "exe.f1": "Cross-device shell commands and image reads",
  "exe.f2": "Ed25519 identity: the public key is the address",
  "exe.f3": "Device-side trust list and sealed results",
  "docs.role": "YOUR DOCS AND CONTEXT",
  "docs.title": "Intelligence that knows you.",
  "docs.description":
    "Capture your thinking, organize knowledge, and preserve your judgment. Make your documents and context the starting point.",
  "docs.detail":
    "Docs is a container for personal documents and context. Starting with cloud documents, content publishing, and version history, it organizes your experience, knowledge, and long-term thinking as a foundation for intelligent collaboration. It now runs entirely on Cloudflare Workers, with documents and revisions in D1 and media in R2.",
  "docs.f1": "Cloud documents and publishing",
  "docs.f2": "Personal knowledge and context",
  "docs.f3": "Context connections for agents",
  "tickets.role": "AGENT-NATIVE TICKETS",
  "tickets.title": "One ticket. Two agents.",
  "tickets.description":
    "Say what looks wrong. Your agent gathers the evidence; the owner's agent works the queue.",
  "tickets.detail":
    "Tickets is a ticket system built for AI agents. On the reporting side, a Cybion Thread runs read-only on the reporter's own account and writes back evidence. On the fixing side, the project owner's Ultimate Machine polls the queue and wakes a resolver Thread when work arrives. Separate Reporter and Resolver agent tokens bind each side to one ticket or one project, so people only read the conclusion.",
  "tickets.f1": "Reporter agent gathers on-site evidence",
  "tickets.f2": "Ultimate Machine wakes the resolver agent",
  "tickets.f3": "Separate Reporter and Resolver tokens",
  "meeting.role": "MEETINGS & TRANSCRIPTS",
  "meeting.title": "The meeting ends. The notes are ready.",
  "meeting.description":
    "Multi-party video, segment-by-segment transcription, and AI summaries. Media on Cloudflare Realtime, text through Norm.",
  "meeting.detail":
    "Meeting is a minimal video meeting built on Cloudflare Realtime: WebRTC media rides RealtimeKit's SFU and TURN, while the Worker only signs join tokens. The browser uploads voice segments to R2, D1 keeps the index, and Norm transcribes each segment and summarizes on demand. Silence produces no upload and no model call.",
  "meeting.f1": "Multi-party video over Cloudflare Realtime",
  "meeting.f2": "Voice-segment transcription; silence is never billed",
  "meeting.f3": "Transcription and AI summaries stay decoupled",
  "autolabs.role": "AI FOR SCIENCE · RESEARCH MAP",
  "autolabs.title": "Every experiment stays on the map.",
  "autolabs.description":
    "A hosted research map: one row per experiment, with its idea, its result, and its metrics side by side. Integrated with Cybion; compute runs on your own machines.",
  "autolabs.detail":
    "AutoLabs hosts a research map, not a pile of results. Each project is a family of <Domain>-Labs, and every experiment holds one row on the map: what it set out to test, what it found, and a set of metrics under one shared definition. Experiment files are content-addressed, snapshots are immutable, and gates plus metric contracts turn acceptance into database invariants; every SOTA promotion, demotion, and exclusion keeps a ledger entry. Execution does not happen here: each run binds a Cybion Thread that executes on your own machines and writes the result back.",
  "autolabs.f1": "One row per experiment: idea, result, metrics",
  "autolabs.f2": "Immutable snapshots, gates, and metric contracts",
  "autolabs.f3": "Every run binds a Cybion Thread",
  "midas.role": "PAYMENTS & SETTLEMENT",
  "midas.title": "Value, in motion.",
  "midas.description":
    "A dollar-denominated ledger connecting stablecoin payments, internal transfers, and application settlement.",
  "midas.detail":
    "Midas is mobile-first payment infrastructure with a USD ledger. It supports USDC / USDT deposits and withdrawals on EVM networks, internal transfers, and explicitly authorized application payments.",
  "midas.f1": "USDC / USDT deposits and withdrawals",
  "midas.f2": "USD ledger and internal transfers",
  "midas.f3": "Authorized payments and settlement",
  "exchange.role": "FUNDS & ASSET OVERSIGHT",
  "exchange.title": "Many accounts. One clear view.",
  "exchange.description":
    "Bring accounts, positions, and equity history into one view. Create and manage funds, with records for reconciliation and review.",
  "exchange.detail":
    "1Exchange organizes exchanges, remote sources, and manual accounts into one asset view, supporting composite accounts, equity history, and Fund management. Fund oversight here means reviewing accounts, positions, trades, and fund records.",
  "exchange.f1": "Multi-source accounts and positions",
  "exchange.f2": "Composite accounts and equity history",
  "exchange.f3": "Fund creation, management, and record review",
  "hit.role": "HUMAN-IN-THE-LOOP TRADER",
  "hit.title": "Your judgment. Precise execution.",
  "hit.description":
    "Turn external target signals into execution. Separate credentials, parameters, and signals to keep humans in control.",
  "hit.detail":
    "HIT turns external target signals into trade execution. Users control and enable dedicated strategies for Binance, OKX, and CTPD. HIT does not generate trading signals itself.",
  "hit.f1": "External target-signal API",
  "hit.f2": "Exchange-specific execution strategies",
  "hit.f3": "Human control and signal history",
  "hit.risk":
    "Live trading involves financial risk. HIT does not generate signals or guarantee returns.",
  "about.eyebrow": "03 / OUR PHILOSOPHY",
  "about.title": "Value happens",
  "about.title2": "in exchange.",
  "about.description":
    "Trade is more than a transaction.\nIt is the exchange of ideas, the collaboration of capabilities, and the movement of value.\nWe build tools that make every connection count.",
  "about.p1.title": "Focused, not isolated",
  "about.p1.body":
    "Clear responsibilities for every product. Use each on its own, or combine them around your goals.",
  "about.p2.title": "Intelligence starts with people",
  "about.p2.body":
    "Technology amplifies human judgment and action—not human replacement.",
  "about.p3.title": "Open to possibility",
  "about.p3.body":
    "When knowledge, capabilities, and value move, new possibilities emerge.",
  "footer.title": "Your next connection",
  "footer.title2": "starts here.",
  "footer.cta": "Find your tools",
  "footer.tagline": "Connecting intelligence with value.",
  "footer.products": "EXPLORE",
  "footer.connect": "CONNECT",
  "footer.community": "Linkit community",
  "footer.github": "Open source",
  "footer.back": "Back to top",
  "footer.risk":
    "This website introduces products and is not investment advice. Understand the applicable terms and risks before using payment or trading services.",
  "footer.copyright": "No Trade No Life. Stay connected. Keep building.",
  "products.fund": "Fund investing",
  "products.shared": "Shared capabilities",
  "products.views": "EXAMPLE SCENARIOS",
  "products.viewNote":
    "Explore by scenario, not by boundary. Products can appear in more than one view.",
  "firma.role": "SHARED DATA PUBLISHING",
  "firma.title": "One dataset. Shared possibilities.",
  "firma.description":
    "Shared by default. Local by subscription. A common manifest connects data publishers with the people and applications that use their data.",
  "firma.detail":
    "Firma (Firmament) is the ecosystem’s Single Truth Publisher. External publishers handle collection and scheduling; Firma focuses on keeping and distributing data. Its model is open reading within ecosystem authentication, with attributed, auditable writes. Exports and folder sync share one manifest, so users can take a verifiable local subset.",
  "firma.f1": "Hot and cold data in one file manifest",
  "firma.f2": "File exports and authorized incremental folder sync",
  "firma.f3": "SHA-256 checks and local subscription subsets",
  "firma.availability":
    "External publishing is still planned. Cold-storage archiving is configured and triggered by an administrator; folder sync requires a compatible browser and user permission.",
  "connection.eyebrow": "02 / SCENARIOS & COMBINATIONS",
  "connection.title": "A scenario is a starting point.",
  "connection.title2": "Not a fixed formula.",
  "connection.description":
    "Twelve products, not one fixed pipeline.\nIntelligent collaboration and fund investing are two possible combinations.",
  "connection.open": "Open combinations",
  "connection.ai": "Intelligent collaboration",
  "connection.fund": "Fund investing",
  "connection.open.title": "Independent capabilities. Open connections.",
  "connection.open.description":
    "Start with your goal. Choose the data, context, intelligence, execution, communication, and settlement capabilities it needs. No product belongs to only one scenario or one arrangement.",
  "connection.open.caption":
    "TWELVE INDEPENDENT PRODUCTS · COMBINE FOR YOUR GOAL",
  "connection.ai.title": "Find the people. Let their agents collaborate.",
  "connection.ai.description":
    "Find people through Linkit and collaborate through their Cybion agents. Cybion executes on real devices through eXe and draws model access from Norm. Every call is billed per request in nanodollars.",
  "connection.ai.resources":
    "Cybion connects execution and intelligence as the task requires",
  "connection.ai.billing":
    "Per-request billing: Gas to Norm, token fees 100% to the upstream provider",
  "connection.ai.linkit.label": "FIND PEOPLE",
  "connection.ai.linkit.body":
    "Discover people, make contact, and bring collaboration into a conversation.",
  "connection.ai.cybion.label": "AGENT COLLABORATION",
  "connection.ai.cybion.body":
    "Host people’s agents and organize their tasks, tools, and collaboration.",
  "connection.ai.exe.label": "DEVICE EXECUTION",
  "connection.ai.exe.body":
    "Deliver signed calls to authorized devices and return sealed results.",
  "connection.ai.norm.label": "INTELLIGENCE SUPPLY",
  "connection.ai.norm.body":
    "Provide compatible model access to Cybion, with per-request usage and cost records.",
  "connection.fund.title": "From collecting capital to operating a fund.",
  "connection.fund.description":
    "Midas handles capital collection, Firma provides data, and Cybion supports research into production strategies. HIT executes live trades; create and manage the fund in 1Exchange, then coordinate investor communication through Linkit.",
  "connection.fund.midas.label": "COLLECT CAPITAL",
  "connection.fund.midas.body":
    "Use payment and transfer capabilities to receive capital and handle authorized settlement.",
  "connection.fund.firma.label": "RESEARCH DATA",
  "connection.fund.firma.body":
    "Read, export, or sync the research data you need from a shared manifest.",
  "connection.fund.cybion.label": "PRODUCTION STRATEGY",
  "connection.fund.cybion.body":
    "Organize research and use models and tools to develop strategies for human approval.",
  "connection.fund.hit.label": "LIVE EXECUTION",
  "connection.fund.hit.body":
    "Execute the strategy’s external target signals, with live operation and parameters under user control.",
  "connection.fund.exchange.label": "CREATE & MANAGE FUNDS",
  "connection.fund.exchange.body":
    "Organize funds and accounts; reconcile positions, trades, and equity records for review.",
  "connection.fund.linkit.label": "INVESTOR COMMUNICATION",
  "connection.fund.linkit.body":
    "Connect investors through conversations, notifications, and community management.",
  "connection.fund.caution":
    "An example combination, not an automatically integrated investment service. Users remain responsible for research decisions, strategy approval, and trading risk. HIT does not generate signals or guarantee returns.",
  "connection.shared.eyebrow": "ACROSS SCENARIOS",
  "connection.shared.title":
    "Communication and settlement belong in every scenario.",
  "connection.shared.description":
    "Linkit and Midas can participate in any combination—as roles within a scenario and as capabilities shared across scenarios.",
  "connection.shared.linkit":
    "Connect people, collaboration, and notifications.",
  "connection.shared.midas":
    "Connect payments, transfers, and authorized application settlement.",
  "connection.more.title": "The next combination is yours.",
  "connection.more.body":
    "The same data can support research or become material for collaboration. The same agent can join different tasks. These scenarios are examples; new combinations will emerge with people’s needs.",
  "connection.hint": "Select a product to explore its capabilities",
  "connection.note":
    "ILLUSTRATIVE CAPABILITIES · NOT A CLAIM OF COMPLETE INTEGRATION OR LIVE STATUS",
  "footer.products.more": "MORE PRODUCTS",
  "firma.f4": "Parquet / S3 archiving and on-demand cold-file retrieval",
};
export const dictionaries = { zh, en };
