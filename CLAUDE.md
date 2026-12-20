# CLAUDE.md — 个人学术主页改版规范（Yifan Hu | Rutgers University）

## 1. 项目定位与技术栈
- **身份**：Yifan Hu（逸凡），罗格斯大学（Rutgers University）统计学系助理教授，研究方向为优化、学习、运筹与统计（Decision making under uncertainty）。
- **技术栈**：纯原生 HTML5 / CSS3 / Vanilla JS，零框架、零构建步骤，直接兼容 GitHub Pages。
- **气质目标**：**学术期刊排印（Editorial / Swiss Typography）+ 数学与统计研究的克制精密感**。像一位顶尖大学教授的学术名片，绝不能像 SaaS 或科技创业公司落地页。

---

## 2. 去 AI 味硬性禁令（Anti-AI-Slop Rules）
修改代码时**必须**遵守以下禁令：
1. **禁用默认暖米白模板风**：移除 `#faf9f6` 暖米白底色，改用纯白（`#ffffff`）或极淡冷灰纸基（如 `#f8f9fa`），搭配深墨黑文字（`#111315`）与单一低饱和学术强调色（例如罗格斯暗绯红 `#9e1b32` 或深普鲁士蓝 `#1b365d`），用 `1px` 极细分割线建立清晰网格。
2. **禁用模板装饰符**：
   - 清理全页泛滥的 `→`、`↗` 箭头（全页最多在真正需要方向引导的 1–2 处保留；普通外链仅用克制的下划线或悬停态区分）。
   - 禁用全大写+宽字距小标签（如 `EXPLORE`、`CONTACT`、`ICLR BLOGPOSTS`），统一改为正常的 Sentence case。
   - 移除左上角 `.brand-mark` 的 `YH` 方块缩写图标，改用干净的姓名排印，给中文名「逸凡」克制的排版对比。
3. **禁用 SaaS 营销结构与文案**：
   - 删除 `.profile-strip` 四栏静态卖点条。
   - 删除底部独立的 `.join-panel` 大横幅 CTA，将招生与合作信息精炼为紧凑状态行（例如融入 Hero 下方或页脚上方）。
   - 将 `Explore Research`、`Explore Opportunities` 等营销腔文案改为平实、克制的学术表达（如 `Research`、`Prospective students`）。
   - 合并单篇 Blog 到合适的精选/动态区块，避免单独成节显得空洞。

---

## 3. 核心布局：左侧固定年份 / Topic + 右侧滑动联动
### A. Research / Topics 区（替代原 `.profile-strip`）
- **布局**：桌面端非对称双栏（如 `220px minmax(0, 1fr)`）。
- **左侧固定**：列出核心研究 Topic（`Optimization & Bilevel`、`LLM Distillation & Test-Time Scaling`、`Robust RL & MDP`、`Causal & Scientific Discovery`）。
- **右侧横向滑动**：采用横向轨道（`overflow-x: auto; scroll-snap-type: x mandatory; scroll-behavior: smooth;`），展示代表论文、一句话核心问题、Blog 及链接；提供克制的 `<` `>` 切换按钮、边缘微渐变提示与极细滑动进度条。点击左侧 Topic 可平滑滚动或筛选右侧卡片。

### B. Latest News / Timeline 区
- **布局**：桌面端非对称双栏（如 `160px minmax(0, 1fr)`）。
- **左侧固定年份**：每个年份分组的年份数字（如 `2026`、`2025`）使用 `position: sticky; top: 5.5rem; align-self: start;`。**注意：其所有祖先容器禁止设置 `overflow: hidden`**（如需裁剪请用 `overflow-x: clip`）。
- **右侧滑动与联动**：右侧为结构化时间轴列表（支持按 `All / Papers / Preprints / Awards` 筛选），使用 `IntersectionObserver` 实现 Scroll-Spy，右侧滑动时左侧年份/索引同步高亮，点击左侧年份可平滑跳转。
- **移动端适配（`< 768px`）**：自动退化为顶部横向可滑的年份/分类切换条。

---

## 4. 必须实现的克制互动性
1. **Topic 双向筛选**：点击研究方向标签可即时高亮/筛选对应的 News 与代表论文，显示匹配数并支持一键重置。
2. **聚光灯列表悬停（Focus Dimming）**：鼠标悬停 News 或论文列表某一项时，其余项轻微降暗（`opacity: 0.55`，`transition: 180ms ease`），当前项显示细微左侧指示线。
3. **防爬虫邮箱一键复制**：点击 `firstname.lastname@rutgers.edu` 拼接真实邮箱复制到剪贴板，并弹出极简 Toast（`Copied to clipboard`，2 秒后消失）。
4. **论文行内快速展开**：为重点论文（如 Dr. OPD、PRICE、Contextual Stochastic Bilevel Optimization）提供轻量 `TL;DR` 与 `BibTeX` 行内折叠面板及一键复制按钮。
5. **数据与视图解耦**：将首页 `news` 和 `topics` 数据抽离为 `script.js` 顶部的清晰数据数组（或独立 `.json`），方便后续纯改数据更新页面。

---

## 5. 验收自检清单
每次修改完成后，Claude 必须逐项确认：
- [ ] 无 `#faf9f6`、无满屏箭头、无全大写标签、无 SaaS 四栏条与底部大横幅。
- [ ] `position: sticky` 在桌面端正常工作，移动端无横向溢出。
- [ ] 所有交互控件具备完整的键盘 Tab 导航、ARIA 属性（`aria-pressed`、`aria-expanded`、`aria-current`）及 `prefers-reduced-motion` 兼容。