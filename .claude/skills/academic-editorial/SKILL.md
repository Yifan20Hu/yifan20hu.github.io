---
name: academic-editorial
description: Design and alignment rules for Yifan Hu's academic homepage (palette, colour control, four research topics, per-page layout, acceptance checks). Use before changing any page in docs/.
---

# 个人学术主页全站精修与对齐规范（Yifan Hu | Rutgers University）

> **用途**：本文件可直接作为 Claude Code 的项目级 Skill（`.claude/skills/academic-editorial/SKILL.md`）或完整改版 Prompt 使用。
> **执行前提**：请结合已安装的 `impeccable`、`avoid-ai-design` 和 `emil-design-eng` 规范，对整站全部 12 个页面/视图进行系统性的「配色重构 + 标题与内容对齐 + 风格统一 + 交互补齐」。

> **当前状态（2026-12-20）**：已按本文件落地。数据统一在 `docs/data.js`（`PAPERS_DB`、`AREAS`、`FEATURED`、`NEWS`、`TALKS`、`POSTERS`），线上网站每页一个 HTML 文件（`index.html`、`research.html`、`publications.html`、`people.html` 等，沿用旧网址，作者 2026-12-20 为搜索引擎收录决定），每页只含自己的 `<div class="view">`，有独立的 title、description、canonical，页头页脚完全一致；`docs/sitemap.xml`、`docs/robots.txt` 列出全部页面。离线单文件版由 `scripts/build_offline.py` 把各页合成一个 HTML，用地址 hash 切换页面，只用于分享和本地查看。之后的修改以本文件为准，本文件已同步作者后续的决定：配色用方案 1（暖象牙纸 + 深海军蓝墨色 + 罗格斯暗红，见第二节）；不铺任何浅色底块、不用粗顶线（见第二节第 3 条）；Topic 顺序为 Generative AI、Reinforcement Learning、Optimization、Causality & Statistics；Research 的领域标题和子 Topic 标题滚动时吸顶；Team 当前学生分两列（见第五节 Team）；Team、Research、Publications 三页不用悬停变灰（Focus Dimming），沿用原始版本的静态列表，其余页面保留；Team 头像为 96×112（手机 78×94）；首页简介与页脚文案见第五节 Home，简介里不用红字；页头顶部有一条 4px 酒红实线（沿用旧版线上网站）；部分栏目标签用酒红色，可点击的动作做成酒红圆角按钮（见第二节第 4 条）。改完运行 `node validate-site.mjs`。

---

## 一、GitHub Skills 协作分工

改版与验收时按以下分工协同：
1. **`impeccable`（全站审计与精修）**：覆盖全部 12 个页面（不仅限首页），消除子页面退回白底卡片风的问题，统一排版标尺、间距与 `1px` 细线系统。
2. **`avoid-ai-design`（去 AI 味守门员）**：清除三栏 SaaS 卡片、感叹号营销语气、孤立箭头（如 `←`）与冗余装饰，清理旧 CSS 后复扫确认零回归。
3. **`emil-design-eng`（微交互手感）**：调教横向轨道的滚轮/触控板滑动与惯性阻尼；修复聚光灯悬停（Focus Dimming）在缝隙或展开面板时的闪烁；统一 Toast 与面板展开的克制缓动。
4. **浏览器多端验收（参考 `taste-skill`）**：改完后在 `1440px`、`1024px`（确认导航不折叠）、`390px` 三个宽度下检查全部 12 个视图，确认无溢出、无遮挡、无错位。

---

## 二、配色系统重构与严格控色约束

### 1. 默认色板：方案 1（原版暖纸升级版 · 暖象牙纸 + 深海军蓝墨色 + 罗格斯暗红）
回归原版的暖象牙纸基，墨色与 favicon 同源的深海军蓝，罗格斯暗红用于交互、关键词、少量栏目标签和可点击的动作按钮（见本节第 4 条）。此处主动覆盖 `avoid-ai-design` 对暖米白底色的默认限制。`<meta name="theme-color">` 同步为 `#faf9f6`。

```css
:root {
  --paper: #faf9f6;
  --white: #ffffff;
  --surface-2: #f2f0eb;       /* 仅用于页脚和代码块 */
  --tint: #faf9f6;            /* 不给 hero / page-hero 铺异色底块 */
  --photo-bg: #ebe8e1;
  --header-bg: rgba(250, 249, 246, 0.94);
  --ink: #1e2733;
  --text: #353d47;
  --muted: #666c75;
  --accent: #9b2938;
  --accent-dark: #7a1e2b;
  --accent-soft: #f5ecee;     /* 仅用于极小的选中态微提示，绝不铺满整行标题 */
  --accent-line: #dec5c9;
  --line: #e4e1da;
  --line-strong: #c7c2b8;
}
```

> **试过但未采用的色板（作者 2026-12-20 逐一看过）**：
> - 方案 A（纯白 + 普鲁士蓝 `#1d4e89`）：`--paper:#ffffff; --surface-2:#f6f8fa; --ink:#111418; --text:#2d333b; --muted:#5e6773; --accent:#1d4e89; --accent-dark:#143863; --accent-soft:#eef4fa; --accent-line:#c4d5e8; --line:#e2e6ec; --line-strong:#c2c9d2;`
> - 方案 B（瑞士平面 · 纯白 + 炭黑 + 正猩红）：`--paper:#ffffff; --surface-2:#f5f5f3; --ink:#141413; --text:#32322f; --muted:#666660; --accent:#b81d24; --accent-dark:#8c151b; --accent-soft:#fbf0f0; --accent-line:#e6c5c7; --line:#e5e5e2;`
> - 其他备选：方案 C（冷玉纸 + 深松墨绿 `#1f5c4c`）；`pmichaillat` 极简灰蓝（`--accent:#52658f`）；`minimal-light` 牛津深蓝（`--accent:#043361`）。

### 2. 控色硬性原则
- **禁止将静态元信息大面积染成 `--accent`**：月份（`.news-item time`）、非当前年份（`.pub-year`、`.talk-year`）、期刊/会议名（`.venue`、`.poster-venue`）和课程编号（`.course-code`）统一用 `--ink` 或 `--muted`，依靠字重、`font-variant-numeric: tabular-nums`、字号和 `1px` 细线建立清晰层级。
- **`--accent` 的用途**（作者 2026-12-20 晚放宽，取代之前「仅用于交互」的规定）：交互信号（当前选中的 Topic、当前吸顶高亮年份、链接 hover、当前导航下划线、侧栏当前项）；页头顶部 4px 实线；少量栏目标签；可点击的动作按钮（见第 4 条）。
- 顶部 `.site-header` 使用半透明纸色底（`--header-bg`）+ `backdrop-filter: blur(8px)`，滚动时干净通透；顶边 `border-top: 4px solid var(--accent)`（作者 2026-12-20 指定，沿用旧版线上网站的那条红线），随页头吸顶。

### 3. 不铺色块：纸张 + 墨字 + `1px` 细线（作者 2026-12-20 决定，取代之前试过的浅色色块）
浅蓝底色块加粗蓝顶线会让页面像企业 Wiki，已全部撤掉。分隔只靠留白和 `1px` 细线：
- `.hero`、`.page-hero` 不铺底色；`.page-hero` 只留底部 `1px solid var(--line)`（首页 `.hero` 下面紧接 Prospective students 那条带上下细线的状态行，不再另加线）。
- `.section-title` 无背景，顶部 `1px solid var(--ink)` 细线，`padding: 16px 0 12px`，与左侧 `.rail-nav` 的 `1px` 墨色顶线对齐。
- `.research-area > h2`：`background: var(--paper); border-top: 0; border-bottom: 1px solid var(--ink); padding: 14px 0 12px;`，吸顶时用纸色无缝遮住下面滚动的文字。
- `.featured-essay`（Blog）：`background: transparent; border-top: 1px solid var(--ink); border-bottom: 1px solid var(--line); padding: 28px 0;`。
- 侧栏当前项和 Home 选中的 Topic 只用 `--accent` 文字色加左侧 `2px` 指示线，不加底色。`--accent-soft` 只出现在新闻标签选中态和搜索框聚焦光圈这类极小的提示上。
- `validate-site.mjs` 会检查上述选择器没有底色块和 `2px` accent 线。

### 4. 酒红栏目标签与圆角按钮（作者 2026-12-20 晚追加）
- **首页简介不用红字**（作者 2026-12-20 决定）：`.hero-lead` 和 `.hero-secondary` 全部是墨色/灰色，不给关键词上色。正文段落里也不加红色关键词。
- **中文名「逸凡」用酒红**（作者 2026-12-20 决定，与旧版线上网站一致）：页头 `.brand-chinese`、首页大标题里的 `.hero-chinese`、页脚 `.footer-name span` 都是 `--accent`。
- **栏目标签用酒红**：首页卡片的 `.card-topic`（Area · Theme）、Team 的 `.person-status`、Blog 的 `.kicker`、Working With Us 的 `.route .route-when`。日期、年份、venue、课程编号仍是墨色或灰色（`validate-site.mjs` 会查）。
- **可点击的动作做成酒红圆角按钮**（`border-radius: 4px`，`1px` 边框，12.5px 粗体）：
  - 默认是描边：`--accent` 字色 + `--accent-line` 边框、透明底；hover 填满 `--accent`、白字；按下 `scale(.97)`。
  - 实心：每篇论文的第一个链接（Paper / Read the post，`.action-primary`）、Blog 的 `Read the updated post`、Prospective students 状态行的 `Working With Us`（状态行左文右钮）。实心 hover 变 `--accent-dark`。
  - 用到的地方：论文的 Paper/arXiv/Slides/Talk/Poster 链接、`TL;DR`/`BibTeX` 开关（展开态为 `--accent-soft` 底 + `--accent` 边）、`Copy BibTeX`、首页 hero 链接（Research、Publications、Google Scholar、邮箱复制）、首页卡片轨道左右按钮、News 标签、海报 `View poster`、`Copy bio`、`Copy subject`、课程页 `Back to all courses`（通用类名 `.chip`）。
  - 筛选按钮（Publications 的 Area/Type、手机端 Topic）同为 4px 圆角，未选中是灰边墨字，选中为实心酒红。
- 导航、页脚链接、正文里的文字链接、侧栏、`Joint papers` 折叠开关保持原来的文字样式，不做成按钮。

---

## 三、全站统一的 4 大 Topic 与子 Topic 映射

全站（Home 左侧 Topic 栏、Home 卡片、Home News 标签、Research 页面、Publications 筛选器）必须 100% 对齐以下 4 个一级 Topic 及各自拆分的子 Topic，并按下面的顺序出现（Generative AI 与 Reinforcement Learning 在最上面；顺序由 `data.js` 中 `AREAS` 的顺序决定，Home 论文轨道 `FEATURED` 也按此顺序排列）：

### 1. Generative AI (`id: "genai"`)
- **Test-Time Compute & Scaling**
  - *Pareto Frontier of LLM Test-Time Compute: Adaptive Rollouts and Voting Under Token Budgets* (PRICE, 2026, NeurIPS FLLMPT Oral)
- **On-Policy Distillation**
  - *Dr. OPD: Learning What to Follow for Optimal On-Policy Distillation of Large Language Models* (ICLR 2027)
- **Preference Alignment & RLHF**
  - *MPO: An Efficient Post-Processing Framework for Mixing Diverse Preference Alignment* (ICML 2025)
  - *Group Robust Preference Optimization in Reward-Free RLHF* (NeurIPS 2024)

### 2. Reinforcement Learning (`id: "rl"`)
- **Policy Optimization Landscapes**
  - *Landscape of Policy Optimization for Finite Horizon MDPs With General State and Action* (2024, Minor revision at OR)
- **Distributionally Robust RL & MDPs**
  - *Robust Markov Decision Processes on Continuous State Spaces* (2026)
  - *Distributionally Robust Model-Based Reinforcement Learning With Large State Spaces* (AISTATS 2024)
  - *Group Robust Preference Optimization in Reward-Free RLHF* (NeurIPS 2024) *(跨方向关联 Generative AI)*
- **Incentive Alignment & Bilevel RL**
  - *Contextual Bilevel Reinforcement Learning for Incentive Alignment* (NeurIPS 2024)

### 3. Optimization (`id: "optimization"`)
- **Structured Nonconvexity & Hidden Convexity**
  - *Stochastic Optimization Under Hidden Convexity* (SIOPT 2025)
  - *Efficient Algorithms for a Class of Stochastic Hidden Convex Optimization and Its Applications in Network Revenue Management* (OR 2025)
  - *Landscape of Policy Optimization for Finite Horizon MDPs With General State and Action* (2024, Minor revision at OR) *(跨方向关联 RL)*
  - *Causal Invariance Learning via Efficient Nonconvex Optimization* (2024) *(跨方向关联 Causality & Statistics)*
- **Contextual Bilevel & Multistage Optimization**
  - *Fully First-Order Methods for Contextual Stochastic Bilevel Optimization* (ICLR 2027)
  - *Multistage Conditional Compositional Optimization* (2026, R&R at OR)
  - *Contextual Stochastic Bilevel Optimization* (NeurIPS 2023)
- **Biased & Conditional Stochastic Gradients**
  - *Multi-Level Monte-Carlo Gradient Methods for Stochastic Optimization With Biased Oracles* (2024, Minor revision at OR)
  - *Stochastic Biased Gradient Methods* (Encyclopedia of Optimization 2024)
  - *On the Bias-Variance-Cost Tradeoff of Stochastic Optimization* (NeurIPS 2021)
  - *Sample Complexity of Sample Average Approximation for Conditional Stochastic Optimization* (SIOPT 2020)
  - *Biased Stochastic First-Order Methods for Conditional Stochastic Optimization and Its Applications to Meta-Learning* (NeurIPS 2020)
- **Complexity & Generalization**
  - *Avoid Overclaims — Summary of Complexity Bounds for Algorithms in Minimization and Minimax Optimization* (ICLR Blogposts 2025)
  - *Generalization Bounds of Nonconvex-(Strongly)-Concave Stochastic Minimax Optimization* (AISTATS 2024)

### 4. Causality & Statistics (`id: "causality"`)
- **Causal Invariance & Estimation**
  - *Causal Invariance Learning via Efficient Nonconvex Optimization* (2024)
  - *Stochastic Optimization Algorithms for Instrumental Variable Regression With Streaming Data* (NeurIPS 2024)
- **Group Robustness, Inference & Fairness**
  - *Statistical Analysis of Conditional Group Distributionally Robust Optimization With Cross-Entropy Loss* (2025)
  - *Global Group Fairness in Federated Learning via Function Tracking* (AISTATS 2025)

---

## 四、全局架构与 CSS 清理

1. **建立单一数据源（Single Source of Truth）**：
   - 将论文（`PAPERS_DB`）、研究领域与子主题（`AREAS`）、动态（`NEWS`）、报告（`TALKS`）统一为清晰的数据对象，让 Home、Research、Publications 共享同一套标题、作者、venue 格式、主链接、slides/recording、TL;DR 和 BibTeX。
   - 统一 `Avoid Overclaims` 全站主链接指向更新版 `https://opt-eng-ana.github.io/blog/2025/opt-summary/`（ICLR 存档版作为辅助链接）。
   - 统一全站 venue 标点格式（例如期刊统一为 `Journal Name, Vol(No): Pages, Year`；会议统一为 `Venue Year`）。
2. **彻底清理旧版叠压 CSS**：
   - 删除所有废弃样式（`.button-primary`、`.button-light`、`.nav-contact`、`.split-section`、`.pub-id`、`.hero-actions`、`.topic-count`、`.research-section-count` 等）。
   - **修复导航断点 Bug**：将主导航折叠为汉堡菜单的断点从 `1100px` 改为 `880px`，确保 `1024px` 笔记本/平板完整显示桌面导航。
   - 单文件打包时不要重复嵌入同一张头像 Base64（Home 与 About 复用同一资源）；正式部署到 GitHub Pages 时必须是多页面 HTML（每页一个文件）+ 共享 `data.js` / `styles.css` / `script.js`。
3. **微交互打磨**：
   - 修复 Focus Dimming 闪烁：当卡片或列表项内展开了 `TL;DR` / `BibTeX` 面板时，暂停对该容器同级项的透明度弱化。
   - 严格支持 `prefers-reduced-motion`、键盘 Tab 导航与完整 ARIA 状态属性。

---

## 五、全站 12 个页面/视图逐页改版细则

### 1. Home (`#home`)
- **个人简介（作者 2026-12-20 定稿）**：
  - `.hero-lead`：`I develop mathematical foundations and simple, provable algorithms for reliable decision making—spanning optimization, reinforcement learning, causality, and generative AI.`（全为墨色，不上红）
  - `.hero-secondary`（15px，`--muted`）：`Recent work explores hidden convexity, contextual bilevel optimization, robust MDPs, and test-time scaling and distillation for large language models.`（`--muted`，不上红）
  - 行长控制在 `34ch`–`56ch`（`.hero-lead` 为 `40ch`，`.hero-secondary` 为 `56ch`）。
  - 页脚一句话简介：`Optimization, learning, and decision making under uncertainty.`
- 左侧 Topic 栏严格对齐 4 大新方向；右侧横向滑动卡片顶部小标显示 `Topic · Sub-topic`，并在控制栏低调展示当前筛选数量（如 `4 papers`）。
- `.topics-head` 左侧说明文字底部与右侧滑动控制条/顶线严格对齐在同一视觉基线上。
- **News 修正**：
  - 给 2025 年 AISTATS 公平性论文补上 `causality` 标签，确保所有条目准确映射到 4 大新 Topic。
  - 删除新闻文案中的感叹号，保持冷静、平实的学术语调。
  - 一条新闻涉及多篇论文或多场报告时（作者 2026-12-20 决定），`text` 只写引导句（如 `Two papers accepted at ICLR 2027:`），每篇论文或每场报告在 `items` 里单独一行，页面上逐行显示（`.news-lines`，左侧 `1px` 细线）。`validate-site.mjs` 会检查一句话里不能链接多篇论文。
  - 对无月份的条目，左侧时间列给统一占位符（如 `—`）或收紧对齐，避免空出 `52px` 断层。

### 2. Research (`#research`)
- 严格按照第三节的 4 大 Topic + 各自独立子 Topic 重构 `.research-map` 和正文分区。
- 导语改为 `Representative papers organized into four areas and their themes. See Publications for the full chronological list.`（避免因 *Transportation Research Part B* 2025 未列入 Research 而与导语冲突）。
- 每篇论文下方与 Publications 保持一致，提供轻量 `Paper` / `Slides` / `BibTeX` 操作行。

### 3. Publications (`#publications`)
- **消除标题撞名**：将第二个二级标题 `Publications` 改为 `Published & Accepted`（与 `Preprints` 并列）。
- **左侧吸顶导航 + 筛选**：复用首页的双栏骨架，左侧提供吸顶的 Section / Year 快速索引 + 按 4 大 Topic / 类型（All / Journal / Conference / Preprint）筛选 + 轻量搜索框（支持快捷键 `/` 聚焦）。
- 统一所有论文的 `.pub-links`（不再有的缺链接、有的重复），为全部论文补齐 `BibTeX` 一键复制，重点论文保留 `TL;DR`。

### 4. Team (`#team`)
- 统一招聘区块标题与链接文案为 `Working With Us`（与目标页一致），状态行里做成实心酒红圆角按钮，放在右侧。
- **重写 `.current-students` 布局**：删除脆弱的硬编码 `nth-child(1..4)` 与 `grid-row: 1 / span 3`；改用稳定自适应布局，去掉厚重白底卡片，改用全站一致的 `1px` 细线分割。
- **当前学生分两列（作者 2026-12-20 决定）**：Zhenyu Wang 单独一列，他的 `Joint papers (4)` 和 `Other papers (3)` 默认展开；另外三位暂时没有论文的学生（Jingxi Wang、Ruoxiao Tang、Yuchen Mao）放在另一列，这一列与 Zhenyu 那一列等高，三行平均分配高度。手机上上下排列，Zhenyu 在前。其他人的联合论文仍默认折叠（如 `Joint paper`）。
- 补全 UCLA / Nankai 校友的指导身份（如 `Visiting research student` / `Research intern`）。

### 5. Teaching (`#teaching`) & 6–8. 三个课程详情页 (`#course-*`)
- **Teaching 总览页**：改为**左侧吸顶学期（`Fall 2026`、`Spring 2026`）+ 右侧细线课程列表**，消除 Spring 2026 单课在 2 列网格中右侧大片留白的问题，去掉旧版白底卡片。
- **3 个课程详情页**：
  - 统一小标题：`Overview`、`Course Information`、`Assessment`、`Course Project`、`Weekly Outline`（已结课，去掉 `Tentative`）、`Reading Material`。
  - 统一表格表头格式（`Week / Date` 与 `Topic`）。
  - 删除底部残留的 `← All Courses` 箭头，改为无箭头的纯排版返回链接或顶部面包屑 `Teaching / Course Name`。

### 9. Talks (`#talks`)
- 导航、页脚与页面标题统一为 `Talks`（副标题自然说明包含 slides 与 recordings）。
- **修正时间倒序**：将两场 `2024` 报告移回 `2022–24` 之前；改用**左侧吸顶年份 + 右侧报告列表**。
- 将正文中散落的 `· Talk recording` 提取到右侧/下方的统一操作行（`Slides`、`Recording`、`Paper`）。
- `Conference Posters` 补全年份或改用无年份列的紧凑细线列表，不再留出 `100px` 空白。

### 10. About (`#about`)
- **保留第三人称 Biography**，并在 `Biography` 标题同行右侧增加一个 `Copy bio` 描边圆角按钮（`.chip`，复用全局 Toast），点击后复制前两段正式学术简介（不含第三段个人兴趣爱好），提示 `Bio copied to clipboard`。
- 引入与其他页面一致的**左侧吸顶章节导航**（`Biography` / `Honors & Awards` / `Organization` / `Reviewing`），带 Scroll-Spy 高亮。
- 删除底部的 `&nbsp;` 占位符，改用 Flex `gap`。

### 11. Blog (`#blog`)
- 避免单篇文章显得空荡：可将单篇 `Avoid Overclaims` 以「Featured Expository Essay」专题版式呈现（列出核心议题与双版本链接），或顺带收录百科全书章节 *Stochastic Biased Gradient Methods* 与综述性 Slides 组成 `Writing & Notes`。

### 12. Working With Us (`#working-with-us`)
- **去 SaaS 三栏白底卡片化**：将 `.opportunity-grid` 改为**左侧路径索引（`PhD Admissions` / `Research Internships` / `ETH & EPFL Thesis`）+ 右侧细线排版**。
- 理顺 `Research Internships` 的时间表述（如 `2027 research internships for prospective Fall 2028 PhD applicants`），与邮件主题 `2027+` 逻辑自洽。
- 为 3 种申请路径的邮件标题分别增加 `Copy subject` 描边圆角按钮（`.chip`，复用全局 Toast）。

---

## 六、验收自检清单

修改完成后，Claude 必须逐项核对并汇报：
- [ ] 全站 4 大 Topic（`Generative AI` / `Reinforcement Learning` / `Optimization` / `Causality & Statistics`，按此顺序）及子 Topic 在 Home、Research、Publications、News 中 100% 对齐。
- [ ] 方案 1 配色已全面落地，静态日期/年份/venue/课程编号均为中性黑/灰；首页简介没有红字；页头顶部有 4px 酒红线；栏目标签和动作按钮按第二节第 4 条用酒红；页面没有浅色底块和粗顶线（第二节第 3 条）。
- [ ] About 页面保留第三人称，且 `Copy bio` 按钮可正常复制前两段正式学术简介并弹出 Toast。
- [ ] 已清理所有旧版死 CSS、感叹号、孤立箭头与白底营销卡片；`1024px` 宽度下桌面导航正常显示不折叠。
- [ ] `1440px`、`1024px`、`390px` 三个断点下，全部 12 个视图无横向溢出、无 sticky 失效、无遮挡。