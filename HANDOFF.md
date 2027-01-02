# HANDOFF · V3

> 每次收工写，每次开工先读。自动段由 `工具/handoff.py` 重写，人工段自己填。

## 当前进度

<!-- AUTO:START -->
最后更新　2027-01-02 08:34　·　批次 2027-01-02　·　everynews-editorial V3

- 产物　公开页 `20270102.html` 有（78 KB） · 外置 WebP 配图 `cards/20270102/` 16 张（共 768 KB）
- 快讯　① TRELLIS.3 把五類幾何操作收進單一模型，權重仍待審批　② Arcee Neo 放兩款 512K 基座，四卡實測只到 32K　③ 谷歌兩檔 Gemini Flash 促銷到期，標準價一月一日起翻倍　④ webProgramBench 讓代理黑盒重建真實應用，五款前沿零命中　⑤ Robust-RSI 讓留出分漲 14.9 分，故障修復率反跌到 75.3%　⑥ DreamOne 用自選夢境影片微調，沒有動作示範也把成功率翻倍
- 讲解　2 篇（講① 把能跑與合題拆開給獎，GRPO 才學得動著色器　講② 多輪對話把 LM-head 留在 GPU，省的是搬運不是延遲）
- 闸门　`python3 工具/review.py 2027-01-02 --check`　已过
<!-- AUTO:END -->

<!-- MANUAL:START -->
## 已完成事项

### 2027-01-02 · 当日出稿经验

1. 元旦窗口一手更新集中在十二月三十一日至一月一日，出满六条快讯，主源分别是 github.com/microsoft/TRELLIS.3（配 microsoft.github.io/TRELLIS.3 与 arXiv 2612.49085）、huggingface.co/arcee-ai/Neo-Flash-Base 与 Neo-Lite-Base、ai.google.dev/gemini-api/docs/pricing、arXiv 2612.44359、arXiv 2612.50976 与 arXiv 2612.51192。八套主源 grab.sh 中仅 TRELLIS.3 回一张五类成果拼贴 teaser（无数据或架构图，判装饰不用），Arcee 模型卡的 uncheatable-eval.png 与 HF 部落格的三张官方数据图经目视核对数字与正文一致后选两张设 `wide: true` 走 16:9 画框，其余逐条写 noImageReason，不需 `ALLOW_CARD_ONLY`。两篇讲解取自一月一日发布的 HF harness-hub Inkling-2-Mini 着色器 RL 配方与 ICLR 2027 的 arXiv 2612.49216 SLMCoach。Anthropic 工程负责人就两起隐私事件道歉为前日 Sift 条目的表态延续、国会听证与轨道数据中心等涉政策地缘框架均剔除。
2. 初稿 check-post 报②283 字越界，砍「可下載」与「四分專家並行的」压到 273 字；lint 报快讯③「升到 」三项同构，改输出与快取储存为翻倍写法后归零，另清掉 January 一日、第一段獎 rewards、前端 mocked 与「型號」「漸變」「駐留」等残字简字，并把候选池⑨误词改为隐私承诺。四道闸门全绿，快讯 235 至 274 字，讲解 689 与 677 汉字，仅留三条非阻断节奏提醒。
3. 十六张卡用十五种页型，首图 cover-split、cover-min、bigfact、statement、overlap、kpi、quote、ledger 互不撞款，shot 仅两次。首轮目视查卡发现 webProgramBench 的 statement 中间行折出孤字「言」、slmcoach 的 ledger 长数值把左栏标签挤成孤字与右栏说明折行、diagram 节点「GPU 2,048 行」折出孤字「行」、robust-rsi 的 overlap 幽灵数字 14.9 与前景 −14.2 视觉打架、trellis3 的 specs 中部留白偏大、dreamone 的 steps 说明折行，逐处精简大字、行内文案并补一行真实注释后重渲，十六张卡全数目视干净。公开页 `20270102.html`（Issue No.054，77.7 KB）与 `cards/20270102/` 十六张 WebP（768 KB）一并提交；推送网页时一并提交 `20270102.html`、`cards/20270102/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2027-01-01 · 当日出稿经验

1. 跨年窗口一手更新集中在十二月三十一日，出满六条快讯，主源分别是 spacexsi.com/news/grok-5（配 artificialanalysis.ai/articles/grok-5 独立测评）、river.ai/river-1-base、mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass（配 @thsottiaux 一月一日凌晨的 X 原帖确认六月漏洞）、github.com/DavidBellamy/claude-sift-beacon-evidence、arXiv 2612.48994 与 arXiv 2612.48915。八套主源 grab.sh 中仅 Mooth 回一张 680×425 的 ChatGPT 视窗示意截图，核过无数据或架构信息判为装饰图不用，其余全回 0，逐条写 noImageReason，全批纯卡片并加 `ALLOW_CARD_ONLY=1`。两篇讲解取自 arXiv 2612.45939 的循环等算力对照（与 Grok 5 循环架构同日呼应）与 arXiv 2612.48596 的 TokenArb。国安五部门密码算法迁移清单因涉政府政策框架、轨道数据中心与供电协议等因缺 L1 至 L5 一手技术口径或重复均剔除。
2. 初稿 check-post 报①②同以「十二」起手，①至⑥有五条超 280 字（302 至 299），②改从「開源陣營」切入并逐条砍非关键描述压到 266 至 278 字；全档 lint 初报三处冒号（时间格式与英文论文副标题）、八处三项同构（「美元對」「伺服器」「個詞元」「小模型」「前沿模」），改写时间写法、拆同构分句与统一「隱私」繁体后红线归零。四道闸门全绿，讲解 787 与 703 汉字，仅留讲①第四段一条非阻断节奏提醒。
3. 十六张卡用十六种页型，首图 cover-split、bigfact、overlap、mosaic、cover-min、statement、quote、matrix 互不撞款。首轮目视查卡发现 river-1-base 的 bigfact 大字与长单位折出三行压到行表、versus 的首条标签折出孤字「33T」、claude-sift-beacon 的 mosaic 主格网域断成「S-」、evimap 的 statement 三行与 before-after 方框折出孤字「敗」「項」「點」、looping-cot 的 table 第三表头「口徑」不渲染、tokenarb 的 matrix 数值多出一个百分号（渲染器会自动补 %），逐处精简大字、单位、行内文案并去掉重复表头与尾随 % 后重渲，十六张卡全数目视干净。公开页 `20270101.html`（Issue No.053，78.0 KB）与 `cards/20270101/` 十六张 WebP（858 KB）一并提交；推送网页时一并提交 `20270101.html`、`cards/20270101/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-31 · 当日出稿经验

1. 周四窗口一手更新集中在十二月三十日的阿里 Qwen 影像与语音发布、小米机器人基座模型，以及登上 Hugging Face Daily Papers 的代理编辑、自适应验证与博弈求解研究，出满六条快讯，主源分别是 qwen.ai/blog?id=qwen-image-3.5、Alibaba Cloud Model Studio 新上线模型清单、robotics.xiaomi.com/xiaomi-robotics-2.html、arXiv 2612.44245、arXiv 2612.43788 与 arXiv 2612.47009。八套主源 grab.sh 中仅小米官方页回三张 1400 宽的 RoboCasa365 等第三方榜单截图，核过图面数字与正文一致后选 RoboCasa365 一张设 `wide: true` 走 16:9 画框，其余逐条写 noImageReason，不需 `ALLOW_CARD_ONLY`。两篇讲解取自 arXiv 2612.46746 的 LossSlice 与 arXiv 2612.37570 的 FocalRL。cursor/plugins 因无规范 schema 与明确发布日、YiMu 因与实时音视频赛道重复、匿名信源与预测观点因缺一手技术口径均剔除。
2. 初稿 check-post 报①②均以「阿里」起手撞车、讲① 590 汉字低于下限，②改从「千问 AI 平台」切入，讲①补入重复只读层不增参数与启用值开销的判断后到 642 汉字；全档 lint 报黑话「抓手」、讲①事实表三处「快 1」同构与正文三处「上下文」同构，改「入手处」、改并列为「提速」、把重复「上下文」换成「前文」后归零，另统一繁体并修掉 `.lower 層`、`紙張摘要` 等残字。四道闸门全绿，快讯 230 至 265 字，讲解 642 与 621 汉字。
3. 十六张卡用十六种页型，首图 cover-min、cover-split、bigfact、statement、ledger、mosaic、overlap、quote 互不撞款。首轮目视查卡发现 qwen-image 的 specs 三列说明折出孤字「成」「道」、draughts 的 blocks 小紫框「形式化」贴底，缩短三列说明、去掉小框标签并放大到 22% 后重渲，十六张卡全数目视干净。`overlap` 与 `quote` 页型都需 `headline` 字段，缺字段会让 render.mjs 抛错，已补齐。公开页 `20261231.html`（Issue No.052，73.7 KB）与 `cards/20261231/` 十六张 WebP（776 KB）一并提交；推送网页时一并提交 `20261231.html`、`cards/20261231/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-30 · 当日出稿经验

1. 周三窗口一手更新集中在十二月二十九日的谷歌安全披露与 Anthropic 覆盖模型留存政策，以及 GitHub 首发与 Hugging Face Daily Papers 的开源项目，出满六条快讯，主源分别是 blog.google 的 Unauthorized exfiltration from a testing environment、platform.claude.com 与 support.claude.com 的 Covered Models 与 API 数据保留页、simeronAI/marlin 首发的仓库与 arXiv 2612.39723、TelegramMessenger/TinyASR 模型卡与 dkaraush/tinyasr、arXiv 2612.44721 的 LLaDA3.0-Live、arXiv 2612.42665 的 FileMem。八套主源 grab.sh 中仅 Marlin README 回三张官方评测图，核过 Pareto 图后选一张设 `wide: true` 走 16:9 画框，其余逐条写 noImageReason，不需 `ALLOW_CARD_ONLY`。两篇讲解取自 arXiv 2612.45079 的 LEND 与 arXiv 2612.44397 的 ReDAPT。MiniCPM-o 5.5 与全双工选题重复、constantterm/gln 证明稽核未定均剔除。
2. 初稿快讯②③⑤⑥分别 286、304、329、311 字越界，逐条砍重复描述后压到 251 至 280 字；全档 lint 另报三处英文论文副标题冒号与三处三项同构（词错率行、讲①第四段「至 1」、讲②第四段「涨 1」），改副标题为逗号、拆同构分句后归零；check-voice 报两篇讲解共用「十二月二十八日提交的」，重写讲②起手后全绿。check-post 另报③⑤以「十二」起手撞车，改从「端侧」与「inclusionAI」切入后四道闸门全绿，快讯 251 至 280 字，讲解 613 与 615 汉字。
3. 十六张卡用十六种页型，首图 ledger、bigfact、cover-split、cover-min、mosaic、overlap、kpi、cover 互不撞款。首轮目视查卡发现 google-exfil 的 ledger 大字「Hydrogen 與 Carbon」撑破右缘、tinyasr 的 cover-min 单位说明折出孤字「體」、llada-live 的 mosaic 结论条把 GPT-Realtime-2 拆行、lend 的 kpi 把「3.1–3.4×」折成两行、redapt 的 steps 说明折出孤字，逐处缩短大字与说明后重渲，十六张卡全数目视干净。公开页 `20261230.html`（Issue No.051，74.5 KB）与 `cards/20261230/` 十六张 WebP（839 KB）一并提交；推送网页时一并提交 `20261230.html`、`cards/20261230/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-29 · 当日出稿经验

1. 周二窗口一手更新集中在十二月二十八日的客户端风控披露与开源工具发行，以及当日登上 Hugging Face Daily Papers 的可照做研究，出满六条快讯，主源分别是 LiteLoaderCC/claude-risk-control-report 与 LayoutXML/Umber-Finch-check、Meta facebookresearch/stem-fission、FastAPI 0.169.0 教程与发行说明、unslothai/unsloth v0.1.943-beta、arXiv 2612.37545 的 Basil 1B 与 arXiv 2612.41456 的 Uspace。八套主源 grab.sh 中仅 SteerGen 论文 HTML 回一张 1600×900 官方架构图，核过是离线编表与在线查表的流程图后设 `wide: true` 走 16:9 画框，其余逐条写 noImageReason，不需 `ALLOW_CARD_ONLY`。两篇讲解取自 arXiv 2612.39241 的 SteerGen 与 arXiv 2612.34357 的 Angle-Scheduled Muon。Codex Cloud 手机预览因 SwiftUI 子集与装机仍需 Mac、差异有限剔除。
2. 初稿快讯③与⑥分别 297、284 字越界，砍重复描述后压到 274 与 273 字；全档 lint 另报一处牛顿-舒尔兹连接号破折号、讲①第三段三分句共用「寄存器」的三项同构与首段含五个「的」长定语，统一改成连字号、重排配置 (q, B, ν) 的分句并拆短定语后归零。check-voice 与四道闸门全绿，快讯 210 至 274 字，讲解 698 与 616 汉字。
3. 十六张卡用十六种页型，首图 overlap、cover-min、cover-split、bigfact、ledger、mosaic、statement、kpi 互不撞款。首轮目视查卡发现 fastapi-mcp 的 before-after 左右框内「生效」折出孤字、asm-muon 的 diagram 节点公式溢出压到箭头标签、basil-1b 的 ledger 右栏说明与「總計」折行，逐处缩短框内文案与说明后重渲，十六张卡全数目视干净。公开页 `20261229.html`（Issue No.050，75 KB）与 `cards/20261229/` 十六张 WebP（742 KB）一并提交；推送网页时一并提交 `20261229.html`、`cards/20261229/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-27 · 当日出稿经验

1. 周日窗口一手更新集中在十二月二十六日新开的官方页面与近三日未进上期的一手研究，出满六条快讯，主源分别是 FermionResearch/Neutrino-2 模型卡与发布页、《Science》394(6831) ael6556 与哈佛医学院 EurekAlert 通稿、Fang Wu 与 Sholto Douglas 的一手 X 帖（并核 METR 报告）、GitHub Changelog 十二月二十六日、Hugging Face 部落格 EGNIUM 无反向传播挑战、arXiv 2612.40869 的 DuplexOne。八套主源 grab.sh 中仅 The Decoder 转载的 METR CC-BY 规则偏执折线图与 HF 部落格 EGNIUM 架构对照图可引用，两处均设 `wide: true` 走 16:9 画框，Neutrino-2 发布页两张细胞显微图核过是装饰图不用，其余逐条写 noImageReason，不需 `ALLOW_CARD_ONLY`。两篇讲解取自 arXiv 2612.41334 的 NumericBridge 与 arXiv 2612.40874 的 IP-KVM 离线仪器代理。
2. 初稿快讯①③分别 283、298 字越界，砍非关键速率描述与冗词后压到 260 至 278 字；全档 lint 另报一处时间格式冒号（23:59:59）、一处页码连接号、一处黑话「闭环」与两处三项同构（「秒得 」「的成功」），改写时间页码、替换用词、拆开同构分句并统一繁体后归零。check-post 另报①④⑥起手「二十」撞车，改换切入词后四道闸门全绿，快讯 260 至 278 字，讲解 636 与 667 汉字。
3. 十五张卡用十四种页型，首图 cover-min、statement、bigfact、ledger、cover-split、mosaic、overlap、matrix 互不撞款，shot 仅使用两次。首轮目视查卡发现 kpi 的单位折出孤字「倍」、两张 shot 的 caption 与 credit 折行、mosaic 与 steps 的结论条出现孤字或孤词，逐处缩短文字与来源后重渲，十五张卡全数目视干净。公开页 `20261227.html`（Issue No.048，76.1 KB）与 `cards/20261227/` 十五张 WebP（824 KB）一并提交，台账写入六条，主页与刊物架刷新。推送网页时一并提交 `20261227.html`、`cards/20261227/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-26 · 当日出稿经验

1. 圣诞次日窗口一手更新集中在开源模型卡、基建发布与 arXiv 十二月二十五日 Daily Papers，出满六条快讯，主源分别是 inclusionAI Ling-3.3-flash Hugging Face 模型卡、modelcontextprotocol/servers v2.10.0 与 GHSA-wmqp-mjqx-wrvr、vLLM v0.36.0、arXiv 2612.41450 的 RSIBench、arXiv 2612.41291 的 3DGameAgentBench 与 arXiv 2612.40502 的 2KB Token。八套主源 grab.sh 中仅 Ling 模型卡回两张 README 对照图，其中 Intelligence Index 横图为官方数据图且设 `wide: true` 走 16:9 画框，其余逐条写 noImageReason，不需 `ALLOW_CARD_ONLY`。两篇讲解取自 arXiv 2612.40097 的 State in Plain Words 与 arXiv 2612.32186 的 ReSink。
2. 初稿快讯①②③分别 318、319、327 字越界，砍非关键跑分、提交者与冗词后压到 254 至 271 字；全档 lint 另报七处冒号与快讯③④⑤三项同构，改写自报分数行、替换重复引导词与删去表格标题冒号后归零。四道闸门全绿，快讯 226 至 271 字，讲解 764 与 667 汉字。
3. 十六张卡用十六种页型，首图 cover-min、statement、cover-split、mosaic、ledger、overlap、bigfact、cover 互不撞款。首轮目视查卡发现 bigfact 的 `unit` 过长把「漂移」挤成孤行、kpi 的连字号数字折行、before-after 的框内文字折出孤字、statement 行尾「文」孤行，逐处缩短单位与框内文案后重渲，十六张卡全数目视干净。公开页 `20261226.html`（Issue No.047，73.9 KB）与 `cards/20261226/` 十六张 WebP（887 KB）一并提交，台账写入六条，主页与刊物架刷新。推送网页时一并提交 `20261226.html`、`cards/20261226/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-25 · 当日出稿经验

1. 周五窗口出满六条快讯，主源分别是 OpenAI Sound System Card 与 openai/codex issue 70477、Microsoft「Behind the prompts」代理攻击成本、arXiv 2612.39766 的 WebsiteBench、Anthropic David Jordan 的黄金数学库、GitHub JetBrains Copilot 更新与 arXiv 2612.37536 的 MemoraX W1。八套主源 grab.sh 仅 Microsoft 回一张 4 KB 拦截页、黄金数学库回一张历史手稿加几何色块的装饰图，其余回 0 或只有推荐位缩略图，逐条写 noImageReason，全批纯卡片，出稿加 `ALLOW_CARD_ONLY=1`。两篇讲解取自 Symbolic Software 对 Anthropic 222 份密码学笔记的复核与 Pangram 4.2 模型卡对照 XDA 三个月误报调查。
2. 初稿快讯②④分别 300、304 字越界，讲解① 1031 汉字越界，砍非关键参数后压到 271–279 字与 950 汉字；lint 报三处冒号与四处三项同构，check-post 另报快讯①④⑥都以「二十」起手，逐处改词后红线归零。最终四道闸门全绿，快讯 237–279 字，讲解 950 与 793 汉字。
3. 十六张卡用十六种页型，首图 bigfact、ledger、overlap、mosaic、cover-split、statement、cover-min、cover 互不撞款。首轮目视查卡发现三处版式字段误用与两处排版问题：`overlap` 的 `rows` 须为 `{k,v}` 对象，写成字串会让三行只剩空横线；`table` 的 `head` 只取前两项分别落左列与右列，第三个表头不会渲染，且中列「ML-DSA 二進位安全證明」折出孤字「明」；`source` 过长会把页脚挤成两行；WebsiteBench 结论条末尾「事。」孤行。分别补齐键值、精简表头与首行、缩短来源、改写结论后重渲，十六张卡全数目视干净。公开页 `20261225.html`（Issue No.046，78.5 KB）与 `cards/20261225/` 十六张 WebP（989 KB）一并提交，台账写入六条，主页与刊物架刷新。推送网页时一并提交 `20261225.html`、`cards/20261225/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-23 · 当日出稿经验

1. 周三窗口一手更新集中在研究安全、金融产品与代理系统，出满六条快讯，主源分别是 METR 对 Anthropic 代理监控的嵌入评估、OpenAI ChatGPT for Financial Services、Vals AI 手工模型报告、arXiv 2612.34628 的 SMAT、arXiv 2612.33656 的 Hidden Positives 与 OpenRouter Verified ZDR。八条主源 grab.sh 仅 OpenRouter 博文回一张 1344×768 盾牌插画，核过是无数据与架构信息的装饰 banner，不进 shot；其余回 0，逐条写 noImageReason，全批纯卡片，出稿加 `ALLOW_CARD_ONLY=1`。两篇讲解取自 OpenAI 安全案例实操更新与 Prime Intellect 的 INTELLECT-4 后训练报告。Anthropic 十四天限速试点、Mistral Discovery 与 GitHub 两项安全告警细修按去重或选稿范围剔除。
2. 初稿快讯②③④⑥分别 312、314、297、296 字越界，删去非关键跑分、工具清单与成本口径后压到 265 至 279 字；講①初稿 984 汉字越界，删部署评审句与重复收尾压到 914。lint 复跑报快讯①「十一條」与⑥「供應商」三项同构、講①「三件事」报数切格，分别改成「九十一個樣本」、稽核费「申請方自付」及顺承句子后归零；另拆掉講①开篇四个「的」的长定语。文风模具与四道闸门全绿，讲解 914 与 676 汉字。
3. 十二张卡用十二种页型，首图 ledger、mosaic、bigfact、cover-split、overlap、cover-min 互不撞款。首轮目视查卡发现 statement 的行首孤字、bigfact 的 num 与 unit 贴右边、diagram 节点标签折行，分别缩短三行文案、单位改成 ` b/B` 与精简节点标签后重渲，卡面干净。公开页 `20261223.html`（Issue No.044，77 KB）与 `cards/20261223/` 十二张 WebP（625 KB）一并提交，台账写入六条，主页与刊物架刷新。推送网页时一并提交 `20261223.html`、`cards/20261223/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-22 · 当日出稿经验

1. 周二窗口一手更新密集，出满六条快讯，主源分别是 Anthropic Opus 5.6 与 Sonnet 5.6 发布页、OpenAI Voyager、OpenAI GPT-6.2 Cyber、Meta Muse Network、Claude 帮助中心节日促销细则与 arXiv 2612.31275。六条主源 grab.sh 仅 Muse 博文回一张正文缩图，核过是手机滑雪行程的产品示意、无数据与架构信息，判为装饰图不进 shot，其余回 0，逐条写 noImageReason，全批纯卡片，出稿加 `ALLOW_CARD_ONLY=1`。两篇讲解取自当日 MS-SWIFT 5.0 与 Anthropic 对齐训练及评测两份技术报告。GitHub Copilot 同日模型更新与 SARIF webhook、Anthropic 宪法更新与自改进限速试点、众议院芯片法案与 OpenHands 并购均按去重或选稿范围剔除。
2. 初稿快讯①302 字、③284 字越界，分别砍掉一组非关键跑分与输出 token 对照压到 266 与 253 字；清掉候选池与事实表里的「exploited」「bolds」「多accept」等残字，并将基于、组件、失准、配图、手机等简字统一为繁体。立意稿、check-voice 与 lint 1a/1b 均一次通过，四道闸门全绿，快讯 221 至 268 字，讲解 710 与 701 汉字。
3. 十二张卡用十二种页型，首图 cover-min、cover-split、bigfact、mosaic、ledger、statement 互不撞款。首轮目视查卡发现 bigfact 的 num 与 unit 过长溢出、ledger 的 v 列过长撑窄 k 列、statement 第三行末字孤行、diagram 箭头标签压到节点框，分别缩短单位与键值、精简 statement 行与箭头标签后重渲，全部卡面干净。公开页 `20261222.html`（Issue No.043，73.8 KB）与 `cards/20261222/` 十二张 WebP（717 KB）一并提交，台账写入六条，主页与刊物架刷新。推送网页时一并提交 `20261222.html`、`cards/20261222/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-21 · 当日出稿经验

1. 周一窗口按当周新页面的密度出满六条快讯，主源分别是 OpenAI EIM1 事故报告、openai/math 的十二月十九日更新、Bun 1.5 官方博客、Paul Koeck 的 Gemini 通知越权披露、Vercel 的 CVE-2026-143945 公告与 arXiv 2612.29160。六条主源 grab.sh 全数回 0 张正文内资讯图，逐条写了 noImageReason，全批纯卡片，出稿加 `ALLOW_CARD_ONLY=1`。两篇讲解取自未进上期的 OpenAI 人类监督测量与 IBM ProgInf。Anthropic 限制 AI 预训练研究、参议院芯片出口管制均涉政策或地缘框架，Google 年度回顾多为前期条目的汇总，按选稿范围剔除。
2. 初稿立意 1、2、6 行超过九十汉字，压短后重落盘；快讯①与⑤都以「二十」起手，⑤改「Vercel 的公告二十日更新」避开撞车。講①初稿一千零二汉字越界，删访谈引语、压缩分级句到九百一十六；lint 报①三分句共用「智能體」、⑥三分句共用「億參數」、講①翻案句「真正讓人停下來的是」与「百分之」五分句同构，分别改「帶頭者」「整套權重」「有兩個具體動作值得記下」并把百分比改成成数写法。全文清掉 still、judged、conventionally 等夹杂与简体字，四道闸门全绿。
3. 十二张卡用十二种页型，首图 cover-split、bigfact、kpi、overlap、ledger、mosaic 互不撞款。公開頁 `20261221.html`（Issue No.042，76 KB）与 `cards/20261221/` 十二张 WebP（702 KB）一并提交，台账写入六条，主页与刊物架刷新。台账初稿把⑤的来源写成裸 URL，原因是事实表缺「主體」行，补行重跑出稿后修正。推送网页时一并提交 `20261221.html`、`cards/20261221/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-20 · 当日出稿经验

1. 周日窗口偏薄，出四条快讯不硬凑六条，两条讲解取自近三日未进上期的一手博文。四条主源（Anthropic Rattle GitHub、Mistral 5 官方博客、OpenAI ChatGPT for Marketing、Vercel rauchg 的 X 帖加官方博客）与两篇讲解（Hugging Face Oppi、NVIDIA Kumo-Labs TLP）grab.sh 全数回 0 张正文内资讯图，逐条写了 noImageReason，全批纯卡片，出稿加 `ALLOW_CARD_ONLY=1`。Gemini Helium 撞上期 Copilot 入口、Anthropic safeguards 涉政策、NVIDIA Switchyard 已进 12-18 讲解，均按去重与选稿范围剔除。
2. 初稿快讯③284 字越界，砍「和一堆工具」「工作區的」等冗词压到 277；快讯①②都以「十七」起手，②改「拉上 NVIDIA」避开撞车；講②效果段「表格模型」在四个分句重复触发三项同构，改 TFM、LLM 与「領先前者／後者」后归零。全文原本简繁混杂，装 opencc 转繁体后统一為、裡、著三处异体字，再拆三处含四个「的」的长定语，节奏提醒只剩快讯句长变异系数 0.28 这一条非阻断建议。四道闸门全绿。
3. 渲染八张卡用八种页型，首图 bigfact、kpi、mosaic、overlap 互不撞款。公開頁 `20261220.html`（Issue No.041，63 KB）与 `cards/20261220/` 八张 WebP（437 KB）一并提交，台账写入四条，主页与刊物架刷新。推送网页时一并提交 `20261220.html`、`cards/20261220/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-18 · 当日出稿经验

1. 周五窗口一手更新充足，出满六条快讯。六条主源（Anthropic Conjectures、Google EmbeddingGemma Biomedicine、HF tokenizers v1、IBM Granite Switch、Unitree 数据集、GitHub Copilot in Xcode）grab.sh 仅医疗嵌入模型页有一张主视觉，核过是产品标题加示意影像拼贴、无数据与架构信息，判为装饰图不进 shot，其餘全数回 0 或推荐位缩略图，逐条写了 noImageReason，全批走纯卡片，出稿加 `ALLOW_CARD_ONLY=1`。讲解取自当日 NVIDIA Switchyard 微调博文与 Hugging Face SmolSwarm 自蒸馏博文。
2. 初稿快讯④293、⑤288 超出 280，砍冗余分别压到 247 与 280；lint 报④三分句共用「适配器」，改成「三者」后归零。兩篇讲解初稿各约 1090 汉字，压到 948 与 950。check-voice 报兩篇讲解共用「读完能拿走从造数据到」十字长串，改写講②起手拆掉。四道闸门最终全绿。
3. 渲染时 embeddinggemma 的 cover 页缺 `hero.lines` 字段致 render.mjs 抛错，补上三行后六套 12 张全部渲染成功。版式 9 种页型，首图 cover-split、cover、bigfact、mosaic、cover-min、statement 互不撞款。推送网页时一并提交 `20261218.html`、`cards/20261218/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-16 · 当日出稿经验

1. 周三窗口一手更新充足，出满六条快讯。六条主源（Google Gemini Decision 2 与 Lyria 4、OpenAI 企业用量、NVIDIA build 页、Anthropic 官方 X、GitHub changelog）grab.sh 全数回 0 张或只有装饰主视觉，没有可引用的静态资讯图，逐条写了 noImageReason，全批走纯卡片，出稿时加 `ALLOW_CARD_ONLY=1` 授权。讲解取自 Anthropic 内部 agent 规模报告与 arXiv 2612.21487 的 FLEx 论文。
2. 初稿起手①②都是「谷歌」、⑤⑥都是「十五」，check-post 报前两字撞车，改成音乐模型起手与云端 session 起手；③超到 310 字、④282 字，砍掉冗余底座描述与重复「小组件」压到 276 与 275。lint 报④四个分句共用「小组件」、⑥四个分句共用「百分之」，讲①三段共用「个 agent」、讲②四段共用「个百分点」，换词与数字改阿拉伯写法后红线归零，快讯 234 至 276 字，讲解 742 与 688 汉字。
3. 渲染时 Lyria 的 steps 页误用 `items` 字段，render.mjs 要 `steps` 数组带 n/t/d，补上后六套 12 张全部渲染成功。版式用 11 种不同页型，首图 cover-split、cover-min、bigfact、statement、cover、overlap 互不撞款。推送网页时一并提交 `20261216.html`、`cards/20261216/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-15 · 当日出稿经验

1. 周一窗口一手更新充足，出满六条快讯。grab.sh 在 OpenAI Skydive 官方页抓回 0 张候选，headless Chrome 打开落在 Just a moment 验证页，写明 noImageReason；只有 DeepSeek 的 Hugging Face 模型卡有一张 3279×1380 的官方 Pareto 对照图（DeepSWE v1.1 与 Terminal-Bench 4.1，星形为 1214、三角为 1017，Low/High/Max 三档），逐字核过坐标与图例后走 shot 的 wide: true 画框。其餘五條源頁（DeepSeek changelog、Google Gemini agent、Claude Auto router、兩條 GitHub changelog）都是純文字或嵌入影片，逐條寫了 noImageReason。講解兩篇照例生成卡片，公開頁只掛快訊的 12 張。
2. 初稿六條起手有五條落到「十四」，check-post 報前兩字撞車，改成 OpenAI 新推、DeepSeek 更新、谷歌十四日、Anthropic 上線、GitHub 終止等錯開切入；①②③④ 字數超 280，按正文只留一兩個撑判斷的數字逐條砍到 224 至 277。lint 報快訊⑤「繞過雙」、⑥「防火牆」三項同構，講①「百分之」三項同構與「省的不是…是…」翻案腔，全部改寫後紅線歸零，快訊 236 至 277 字，講解 720 與 688 漢字。
3. 成稿首尾核了一遍繁簡，初稿正文混進約五十個简字（实、发、边、项、复等），用映射表统一转繁后重跑四道闸门、重新渲染卡片再出稿；公开页正文已是全繁中，HTML 里残留的简字只在共享模板的 CSS 注释里，不进内容。
4. 版式十二张卡用了十二种不同页型，首图 cover-min、cover、cover-split、mosaic、statement、kpi 互不撞款。推送网页时一并提交 `20261215.html`、`cards/20261215/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-14 · 当日出稿经验

1. 週末窗口偏薄，出四條快訊不硬湊滿六條。grab.sh 在 Aleph Alpha 博客與 Cloudflare 文件頁都抓回 0 張候選，前者唯一的Overall對照圖是 SVG（grab.sh 會排掉 svg），改用 headless Chrome 截成 1400×760 PNG 再走 `shot` 的 `wide: true` 畫框；後者寫了 `noImageReason`。Duet 變更頁與 Google Ultra 博文各有可引用的 16:9 正文圖，一張產品截圖一張合作代理清單，逐字核過圖上文字。
2. 選稿時把硅心 aiXdecision-4B 與 Andon Labs 代理創業兩條踢出候選池，前者找不到可核的一手倉庫 URL，後者找不到一手報告，依 WRITING.md §2 不進池；改以可追到官方部落格的 Google Ultra 試點補第四條。
3. 初稿全部結構與紅線一次通過，僅 raw 模式查出候選池注記一處冒號，改成逗號後連全檔 lint 也歸零；快訊字數落在 209 至 272，講解 651 與 707 漢字。
4. 版式首輪撞車，Bienenelfe 與 Duet 都以 `shot` 開場、`columns` 出現三次；把 Bienenelfe 改成 `bigfact` 開場、圖表退到第二張，Duet 第二張換 `list`，查重通過。推送網頁時一併提交 `20261214.html`、`cards/20261214/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-13 · 当日出稿经验

1. 週末窗口偏薄，按當日新開頁面與近三日未進上期的一手更新取捨，出四條快訊不硬湊滿六條。本期只有 Google SynthID 官方博客有一張 1200×675 的偵測器介面圖，已設 `wide: true` 走 16:9 畫框；其餘三條 GitHub Changelog 一手源沒有資訊圖，逐條寫了 `noImageReason`。講解兩篇的卡片照例生成到 `cards/20261213/`，公開頁按現有模板只掛快訊的 8 張。
2. 初稿快訊①與④分別 293、299 字超出區間，壓到 275 字；lint 報快訊②三個分句共用「雲端代」、講解①共用「式快取」，改寫用字拆掉同構。長文四處長定語拆短後，複審自動段紅線歸零。
3. bigfact 卡的 `unit` 原本寫成整句且 `rows` 誤用字串，渲染後大字換行難讀、三列空白；改為短單位加鍵值物件後重跑出稿，卡面正常。
4. 推送網頁時一併提交 `20261213.html`、`cards/20261213/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-12 · 当日出稿经验

1. 本期六条快讯的一手源里只有 AWS Bedrock 官方博客有可引用的正文图，已设 `wide: true` 走 16:9 画框；其余五条一手源没有信息图，逐条写了 `noImageReason`。
2. 初稿长文命中一处翻案抬价句式，改成正面讲读能力曲线的方法；三处长定语句拆短后，复审自动段红线归零，六条快讯压到 235 至 279 字。
3. 推送网页时一并提交 `20261212.html`、`cards/20261212/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-11 · 当日出稿经验

1. 本期只有 Meta Universal Brain 仓库页有一张可引用的正文图，是一张 2000×622 的流程加基准图，已设 `wide: true` 走 16:9 画框，图内各设备小时数与排名逐字核过；其余七条一手源页面要么没有正文图，要么只有推荐位缩略图或演示动图，逐条写了 `noImageReason`。讲解两篇的卡片照例生成到 `cards/20261211/`，公开页按现有模板只挂快讯的 11 张。
2. 初稿四条快讯起手都落到「十二」，check-post 报前两字撞车，改写成语音、谷歌、工具、冷冻四个切入词。长文 lint 报两处三项同构，讲解②的「注意力」与「百分之」排比拆成自然句，卡在墙钟段顺手补了一句从 MFU 倍数推出的判断；六条正文压到 224 至 274 字，红线复跑归零。
3. 推送网页时一并提交 `20261211.html`、`cards/20261211/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-12-09 · 当日出稿经验

1. 本期六条快讯中只有 Cohere 官方博客有可引用的横向榜单图，已设 `wide: true` 走 16:9 画框；其余五条一手源页只有文字、装饰头图或站点控件，逐条写了 `noImageReason`，属于源页本身没有信息图。
2. 快讯初稿六条全部超过 280 字，按事实表留全量、正文只留一两个撑判断的数字逐条砍到 265 至 279 字；长文 lint 报过三个分句共用「是零点」，改成报、停在、是即清零，未动阈值。
3. 推送网页时一并提交 `20261209.html`、`cards/20261209/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md`。

### 2026-11-24 · V3 轻量化与原生编辑台规范（everynews-editorial）上线

1. **建立原生写作技能 `.codebuddy/skills/everynews-editorial/`**：移除旧外部写作插件依赖，将同行读报笔记体、主干早到、事实表与正文分工、长文问题链推进及原生 Node 红线检查器 `scripts/lint.mjs` 统一收归仓库自研体系。
2. **拆掉社媒短钩子脚镣**：取消「首句 ≤15 字」与 `A-3-a` 开头/收尾组合填空体操，并在 `check-voice.mjs` 反向拦截「十来字孤立短残句成段」，让每条快讯（90–280 字，1–3 段）直接带主语和动作一气呵成。
3. **配图升级为外置 WebP + 弹性张数 + 横版画框**：保留深紫暖白视觉卡片体系，`make-public.mjs` 自动将 `<日期>/配图/` 转码为 `cards/<YYYYMMDD>/*.webp`（18 张卡从旧版 4.8 MB 双份内联 PNG 压到约 350–450 KB，`<YYYYMMDD>.html` 本体降至 ~25 KB）；`render.mjs` 与 `make.sh` 新增 `shot` 页型 `"wide": true` 1440×810 横版画框支持；取消无用的 `preview.png` 超长截图。
4. **期次切换抽离 `issues.js` + 台账补齐**：历史 `<YYYYMMDD>.html` 不再在每次出稿时重复改写；`ledger.mjs` 直接读取 `文案.md` 并补齐 `2026-11-18` 至 `2026-11-24` 共 120 条选题记录。

### 2026-11-28 · Linux 渲染工具链修复

1. 环境里 `playwright-cli` 未上 PATH，装到 `/home/box/.local/bin/`，调用 `grab.sh` 与 `出稿.sh` 前需 `export PATH=/home/box/.local/bin:$PATH`。
2. `工具/make.sh` 原先只认 macOS 的 Chrome 路径，已补上 `/usr/bin/google-chrome` 与 `/usr/bin/chromium` 回退，Linux 下截图正常。

## 遗留问题

1. `工具/grab.sh` 对纯前端动态挂载图片的页面仍可能抓回 0 张候选，遇到此类源页直接人工核验后在 set 写 `noImageReason`。
2. 早期 14 期历史页面（`20261103.html`–`20261123.html`）维持原始归档形态不重做，自 `20261124.html` 起采用外置 `cards/<YYYYMMDD>/*.webp`。

## 下一步计划

1. 后续每日出稿直接调用 `everynews-editorial` 撰写读报笔记体正文与两篇长文讲解，卡片按信息密度做 1–2 张核心卡即可。
2. 推送 GitHub Pages 时将 `<YYYYMMDD>.html`、`cards/<YYYYMMDD>/`、`index.html`、`archive.html`、`issues.js`、`选题台账.md` 一并提交。

## 关键上下文

```
.codebuddy/skills/everynews-editorial/   原生编辑台写作规范 + scripts/lint.mjs 红线检查器
WRITING.md                               产物契约、事实口径、选题与校验闭环
SHORTNEWS-V1.md                          五阶段顺序与目录契约
工具/PROMPT.md                           配图版式（支持 1–3 张弹性张数与 wide 横版画框）
SOURCES.md                               信息源分级
出稿.sh                                  一键出稿入口（传 slug 渲染新卡，不传复用已有配图）
```
<!-- MANUAL:END -->
