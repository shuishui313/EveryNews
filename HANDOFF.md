# HANDOFF · V3

> 每次收工写，每次开工先读。自动段由 `工具/handoff.py` 重写，人工段自己填。

## 当前进度

<!-- AUTO:START -->
最后更新　2026-12-13 08:46　·　批次 2026-12-13　·　everynews-editorial V3

- 产物　公开页 `20261213.html` 有（60 KB） · 外置 WebP 配图 `cards/20261213/` 8 张（共 424 KB）
- 快讯　① 決策模型一次問三十二題，Copilot 把分類從對話輪次裡拆出來　② 用量儀表少算一塊，GitHub 把審查從雲端代理裡摘出來　③ 水印與內容憑證查成一處，SynthID 辨識多了一層來源　④ Astra 6.3 進了 Copilot，審查抓到的真問題接近上代兩倍
- 讲解　2 篇（講① 快取寫入一月起收費，長會話的成本要重算一次　講② 二十九個任務把研究全流程串起來，最好模型過線率只有百分之三點四）
- 闸门　`python3 工具/review.py 2026-12-13 --check`　已过
<!-- AUTO:END -->

<!-- MANUAL:START -->
## 已完成事项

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
