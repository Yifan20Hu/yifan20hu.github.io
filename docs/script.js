/* ==========================================================================
   Homepage data. Edit these arrays to update the Research and News sections;
   the markup is generated from them.
   ========================================================================== */

// Research topics. `id` links papers and news items to a topic.
const TOPICS = [
  { id: 'optimization', label: 'Optimization & Bilevel' },
  { id: 'llm', label: 'LLM Distillation & Test-Time Scaling' },
  { id: 'rl', label: 'Robust RL & MDP' },
  { id: 'causal', label: 'Causal & Scientific Discovery' },
];

// Representative papers shown on the sideways track.
// `details` points to an entry in PAPER_DETAILS (TL;DR and BibTeX).
const PAPERS = [
  { topic: 'llm', title: 'Dr. OPD: Learning What to Follow for Optimal On-Policy Distillation of Large Language Models', url: 'https://arxiv.org/abs/2609.38025', venue: 'ICLR 2027', question: 'Which teacher signals should a student model follow during on-policy distillation?', details: 'dropd' },
  { topic: 'llm', title: 'Pareto Frontier of LLM Test-Time Compute: Adaptive Rollouts and Voting Under Token Budgets', url: 'https://optimization-online.org/wp-content/uploads/2026/10/PRICE-arXiv-Version.pdf', venue: 'Preprint, 2026. Oral at the NeurIPS 2026 FLLMPT workshop', question: 'Under a fixed token budget, how many rollouts should each query get, and how should they vote?', details: 'price' },
  { topic: 'llm', title: 'Group Robust Preference Optimization in Reward-Free RLHF', url: 'https://arxiv.org/abs/2405.20304', venue: 'NeurIPS 2024', question: 'How can preference alignment serve every group of users, not only the average one?' },
  { topic: 'llm', title: 'MPO: An Efficient Post-Processing Framework for Mixing Diverse Preference Alignment', url: 'https://arxiv.org/abs/2502.18699', venue: 'ICML 2025', question: 'Can diverse preference alignments be mixed after training instead of retraining one model?' },
  { topic: 'optimization', title: 'Fully First-Order Methods for Contextual Stochastic Bilevel Optimization', url: 'https://openreview.net/forum?id=GxKb08oD67', venue: 'ICLR 2027', question: 'Can contextual bilevel problems be solved with gradients alone, without second-order information?' },
  { topic: 'optimization', title: 'Contextual Stochastic Bilevel Optimization', url: 'https://proceedings.neurips.cc/paper_files/paper/2023/file/f77d9409647c096789067c09455858a2-Paper-Conference.pdf', venue: 'NeurIPS 2023', question: 'How do we optimize when the lower-level problem also depends on random context, as with many followers and side information?', details: 'csbo' },
  { topic: 'optimization', title: 'Stochastic Optimization Under Hidden Convexity', url: 'https://epubs.siam.org/doi/10.1137/22M1708903', venue: 'SIAM Journal on Optimization, 2025', question: 'When does a nonconvex stochastic problem hide a convex one that gradient methods can solve globally?' },
  { topic: 'optimization', title: 'Multistage Conditional Compositional Optimization', url: 'https://arxiv.org/abs/2604.14075', venue: 'Revise and resubmit at Operations Research', question: 'How can nested, multistage decisions be optimized without the scenario count exploding?' },
  { topic: 'optimization', kind: 'Blog post', title: 'Avoid Overclaims: Summary of Complexity Bounds for Algorithms in Minimization and Minimax Optimization', url: 'https://opt-eng-ana.github.io/blog/2025/opt-summary/', linkLabel: 'Read the post', venue: 'ICLR Blogposts, 2025. With Siqi Zhang', question: 'Which complexity bounds hold for first-order methods in minimization and minimax problems, and under which assumptions?' },
  { topic: 'rl', title: 'Robust Markov Decision Processes on Continuous State Spaces', url: 'https://arxiv.org/abs/2605.28706', venue: 'Preprint, 2026', question: 'How can robust policies be learned sample-efficiently when the state space is continuous?' },
  { topic: 'rl', title: 'Landscape of Policy Optimization for Finite Horizon MDPs With General State and Action', url: 'https://arxiv.org/abs/2409.17138', venue: 'Minor revision at Operations Research', question: 'When does policy optimization reach a global optimum in finite-horizon MDPs with general states and actions?' },
  { topic: 'rl', title: 'Contextual Bilevel Reinforcement Learning for Incentive Alignment', url: 'https://arxiv.org/abs/2406.01575', venue: 'NeurIPS 2024', question: 'How should a leader design incentives when each follower’s environment depends on context?' },
  { topic: 'causal', title: 'Causal Invariance Learning via Efficient Nonconvex Optimization', url: 'https://arxiv.org/abs/2412.11850', venue: 'Preprint, 2024', question: 'Can invariant causal relationships be found with efficient nonconvex optimization?' },
  { topic: 'causal', title: 'Stochastic Optimization Algorithms for Instrumental Variable Regression With Streaming Data', url: 'https://arxiv.org/abs/2405.19463', venue: 'NeurIPS 2024', question: 'How can instrumental-variable regression be solved as data arrives in a stream?' },
  { topic: 'causal', title: 'Statistical Analysis of Conditional Group Distributionally Robust Optimization With Cross-Entropy Loss', url: 'https://arxiv.org/abs/2507.09905', venue: 'Preprint, 2025', question: 'What statistical guarantees hold for conditional group DRO trained with cross-entropy loss?' },
];

// News, newest first. kind: 'paper' | 'preprint' | 'award'.
// date: 'YYYY-MM', or 'YYYY' when only the year matters.
const NEWS = [
  { date: '2026-12', kind: 'paper', topics: ['llm', 'optimization'], html: 'ICLR 2027 accepted two of our papers. <a href="https://arxiv.org/abs/2609.38025">Dr. OPD</a>, with Zhenyu Wang, Tianze Wang, and Linjun Zhang, learns which teacher signals to follow in on-policy distillation of large language models. With Zhichun Yang, Ying Lin, Daniel Kuhn, and Man-Chung Yue, we develop <a href="https://openreview.net/forum?id=GxKb08oD67">fully first-order methods for contextual stochastic bilevel optimization</a>.' },
  { date: '2026-10', kind: 'preprint', topics: ['llm'], html: 'Two new preprints are out: <a href="https://optimization-online.org/wp-content/uploads/2026/10/PRICE-arXiv-Version.pdf">PRICE</a> studies how to allocate test-time rollouts and voting under a token budget, while <a href="https://arxiv.org/abs/2609.38025">Dr. OPD</a> studies which teacher signals improve on-policy distillation.' },
  { date: '2026-09', kind: 'paper', topics: ['llm'], html: 'The NeurIPS 2026 FLLMPT Workshop selected our <a href="https://optimization-online.org/wp-content/uploads/2026/10/PRICE-arXiv-Version.pdf">PRICE paper</a> for an oral presentation. The MLxOR, TTCL, and RAAAI workshops also accepted it.' },
  { date: '2026-06', kind: 'preprint', topics: ['rl'], html: 'A new preprint with Mengmeng Li, Daniel Kuhn, and Yan Li develops sample-efficient methods for <a href="https://arxiv.org/abs/2605.28706">robust Markov decision processes with continuous state spaces</a>.' },
  { date: '2026-04', kind: 'preprint', topics: ['optimization'], html: 'A new preprint with Buse Şen and Daniel Kuhn introduces <a href="https://arxiv.org/abs/2604.14075">multistage conditional compositional optimization</a> and reduces the scenario cost of nested decisions.' },
  { date: '2026-01', kind: 'award', topics: [], html: 'I received the 2025 Mathematical Programming Meritorious Service Award.' },
  { date: '2025-07', kind: 'preprint', topics: ['causal'], html: 'A new preprint with Zijian Guo, Zhenyu Wang, and Francis Bach gives a <a href="https://arxiv.org/abs/2507.09905">statistical analysis of conditional group distributionally robust optimization</a> with cross-entropy loss.' },
  { date: '2025', kind: 'paper', topics: ['llm'], html: 'ICML 2025 accepted <a href="https://arxiv.org/abs/2502.18699">MPO</a>, a post-processing framework for mixing diverse preference alignments, with Tianze Wang, Dongnan Gui, Shuhang Lin, and Linjun Zhang.' },
  { date: '2025', kind: 'paper', topics: ['optimization'], html: 'SIAM Journal on Optimization published <a href="https://epubs.siam.org/doi/10.1137/22M1708903">Stochastic Optimization Under Hidden Convexity</a> with Ilyas Fatkhullin and Niao He. Operations Research published our <a href="https://pubsonline.informs.org/doi/full/10.1287/opre.2022.0216">hidden convex optimization methods for network revenue management</a> with Xin Chen, Niao He, and Zikun Ye.' },
  { date: '2025', kind: 'paper', topics: ['optimization'], html: 'The ICLR 2025 Blogpost Track published <a href="https://opt-eng-ana.github.io/blog/2025/opt-summary/">Avoid Overclaims</a>, a summary of complexity bounds for minimization and minimax optimization, with Siqi Zhang.' },
  { date: '2025', kind: 'paper', topics: [], html: 'AISTATS 2025 accepted <a href="https://arxiv.org/abs/2503.15163">global group fairness in federated learning via function tracking</a> with Yves Rychener and Daniel Kuhn.' },
  { date: '2024-12', kind: 'preprint', topics: ['causal'], html: 'A new preprint with Zhenyu Wang, Peter Bühlmann, and Zijian Guo develops <a href="https://arxiv.org/abs/2412.11850">causal invariance learning via efficient nonconvex optimization</a>.' },
  { date: '2024-09', kind: 'preprint', topics: ['rl'], html: 'A new preprint with Xin Chen and Minda Zhao studies the <a href="https://arxiv.org/abs/2409.17138">landscape of policy optimization for finite-horizon MDPs</a> with general state and action spaces.' },
  { date: '2024', kind: 'paper', topics: ['rl', 'causal', 'llm'], html: 'NeurIPS 2024 accepted three papers: <a href="https://arxiv.org/abs/2406.01575">contextual bilevel reinforcement learning for incentive alignment</a>, <a href="https://arxiv.org/abs/2405.19463">stochastic optimization for instrumental variable regression with streaming data</a>, and <a href="https://arxiv.org/abs/2405.20304">group robust preference optimization in reward-free RLHF</a>.' },
  { date: '2024', kind: 'paper', topics: ['rl', 'optimization'], html: 'AISTATS 2024 accepted <a href="https://proceedings.mlr.press/v238/sundhar-ramesh24a/sundhar-ramesh24a.pdf">distributionally robust model-based reinforcement learning with large state spaces</a> and <a href="https://arxiv.org/abs/2205.14278">generalization bounds for nonconvex-concave stochastic minimax optimization</a>.' },
];

const NEWS_KINDS = [
  { id: 'all', label: 'All' },
  { id: 'paper', label: 'Papers' },
  { id: 'preprint', label: 'Preprints' },
  { id: 'award', label: 'Awards' },
];

// TL;DR and BibTeX, used by the homepage track and the publications page
// (an <article data-paper="key"> there gets the same panels).
const PAPER_DETAILS = {
  dropd: {
    tldr: 'Vanilla on-policy distillation treats every teacher token the same. Dr. OPD casts distillation as a bilevel problem and learns token weights that maximize the student’s expected reward, with a closed-form weight update followed by one gradient step. In strong-to-weak distillation on math, it raises average accuracy by 9.7 points over vanilla OPD.',
    bibtex: `@inproceedings{wang2027dropd,
  title     = {Dr. {OPD}: Learning What to Follow for Optimal On-Policy Distillation of Large Language Models},
  author    = {Wang, Zhenyu and Wang, Tianze and Zhang, Linjun and Hu, Yifan},
  booktitle = {International Conference on Learning Representations},
  year      = {2027}
}`,
  },
  price: {
    tldr: 'Test-time compute should adapt both the number of rollouts and the voting rule to each query. Self-consistency and best-of-n are special cases of one temperature-weighted vote, and no fixed rule is best at every budget. PRICE follows the resulting Pareto frontier and matches six baselines on MATH-500 with about 2.8 to 3.5 times fewer tokens.',
    bibtex: `@misc{wang2026price,
  title        = {Pareto Frontier of {LLM} Test-Time Compute: Adaptive Rollouts and Voting Under Token Budgets},
  author       = {Wang, Zhenyu and Zhu, Xiaozhi and Hu, Yifan},
  year         = {2026},
  howpublished = {Optimization Online},
  url          = {https://optimization-online.org/wp-content/uploads/2026/10/PRICE-arXiv-Version.pdf}
}`,
  },
  csbo: {
    tldr: 'In contextual stochastic bilevel optimization the lower-level problem depends on random context as well as the upper-level decision, which covers many followers and side information. Single-loop methods fail to converge here. A double-loop gradient method built on multilevel Monte Carlo matches the lower bound for stochastic nonconvex optimization, and its meta-learning cost does not grow with the number of tasks.',
    bibtex: `@inproceedings{hu2023contextual,
  title     = {Contextual Stochastic Bilevel Optimization},
  author    = {Hu, Yifan and Wang, Jie and Xie, Yao and Krause, Andreas and Kuhn, Daniel},
  booktitle = {Advances in Neural Information Processing Systems},
  volume    = {36},
  year      = {2023}
}`,
  },
};

/* ==========================================================================
   Behaviour
   ========================================================================== */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const scrollBehavior = () => (reduceMotion.matches ? 'auto' : 'smooth');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === 'text') node.textContent = value;
    else if (key === 'html') node.innerHTML = value;
    else node.setAttribute(key, value === true ? '' : value);
  }
  for (const child of [].concat(children)) if (child) node.append(child);
  return node;
}

/* Menu ------------------------------------------------------------------- */
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

if (toggle && nav) {
  const close = () => {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  });
  nav.addEventListener('click', (event) => { if (event.target.closest('a')) close(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
}

/* Toast and clipboard ---------------------------------------------------- */
let toastTimer;
function toast(message) {
  let node = document.querySelector('.toast');
  if (!node) {
    node = el('div', { class: 'toast', role: 'status', 'aria-live': 'polite' });
    document.body.append(node);
  }
  node.textContent = message;
  node.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('is-visible'), 2000);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = el('textarea', { readonly: true, class: 'visually-hidden' });
    area.value = text;
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

// The address is assembled here so it never appears in the page source.
const emailAddress = () => ['yifan', 'hu'].join('.') + '@' + ['rutgers', 'edu'].join('.');

document.querySelectorAll('.js-copy-email').forEach((button) => {
  button.addEventListener('click', async () => {
    toast((await copyText(emailAddress())) ? 'Copied to clipboard' : emailAddress());
  });
});

/* TL;DR and BibTeX panels ------------------------------------------------ */
let panelCount = 0;
function detailControls(key) {
  const details = PAPER_DETAILS[key];
  if (!details) return null;
  const id = `paper-${key}-${++panelCount}`;
  const tldrPanel = el('div', { class: 'detail-panel', id: `${id}-tldr`, hidden: true }, el('p', { text: details.tldr }));
  const copyButton = el('button', { class: 'detail-copy', type: 'button', text: 'Copy BibTeX' });
  const bibPanel = el('div', { class: 'detail-panel', id: `${id}-bib`, hidden: true }, [el('pre', { text: details.bibtex }), copyButton]);
  copyButton.addEventListener('click', async () => {
    if (await copyText(details.bibtex)) toast('Copied to clipboard');
  });

  const makeToggle = (label, panel) => {
    const button = el('button', { class: 'detail-toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': panel.id, text: label });
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
    });
    return button;
  };
  return { toggles: [makeToggle('TL;DR', tldrPanel), makeToggle('BibTeX', bibPanel)], panels: [tldrPanel, bibPanel] };
}

document.querySelectorAll('article[data-paper]').forEach((article) => {
  const controls = detailControls(article.dataset.paper);
  if (!controls) return;
  let links = article.querySelector('.pub-links');
  if (!links) {
    links = el('div', { class: 'pub-links' });
    article.querySelector('.venue')?.after(links);
  }
  links.append(...controls.toggles);
  links.after(...controls.panels);
});

/* Homepage: topics track and news timeline ------------------------------- */
const track = document.getElementById('topic-track');
const timelineBody = document.getElementById('timeline-body');

if (track && timelineBody) {
  const state = { topic: null, kind: 'all' };
  const topicLabel = (id) => TOPICS.find((topic) => topic.id === id)?.label ?? '';

  // Topic buttons
  const topicList = document.getElementById('topic-list');
  const topicButtons = TOPICS.map((topic) => {
    const count = PAPERS.filter((paper) => paper.topic === topic.id).length;
    const button = el('button', { class: 'topic-button', type: 'button', 'aria-pressed': 'false', 'data-topic': topic.id }, [
      el('span', { class: 'topic-name', text: topic.label }),
      el('span', { class: 'topic-count', text: String(count), 'aria-label': `${count} papers` }),
    ]);
    button.addEventListener('click', () => setTopic(state.topic === topic.id ? null : topic.id));
    topicList.append(button);
    return button;
  });

  // Paper cards
  const cards = PAPERS.map((paper) => {
    const actions = el('div', { class: 'card-actions' }, el('a', { href: paper.url, text: paper.linkLabel ?? 'Paper' }));
    const card = el('li', { class: 'paper-card', 'data-topic': paper.topic }, [
      el('p', { class: 'card-topic', text: paper.kind ? `${paper.kind} · ${topicLabel(paper.topic)}` : topicLabel(paper.topic) }),
      el('h3', {}, el('a', { href: paper.url, text: paper.title })),
      el('p', { class: 'card-question', text: paper.question }),
      el('p', { class: 'card-venue', text: paper.venue }),
      actions,
    ]);
    const controls = paper.details && detailControls(paper.details);
    if (controls) {
      actions.append(...controls.toggles);
      card.append(...controls.panels);
    }
    track.append(card);
    return card;
  });

  // Track controls, progress and edge fades
  const wrap = document.getElementById('track-wrap');
  const bar = document.getElementById('track-progress-bar');
  const stepButtons = document.querySelectorAll('.track-button');
  function updateTrack() {
    const max = track.scrollWidth - track.clientWidth;
    const atStart = track.scrollLeft <= 2;
    const atEnd = track.scrollLeft >= max - 2;
    const share = track.scrollWidth ? Math.min(track.clientWidth / track.scrollWidth, 1) : 1;
    const position = max > 0 ? track.scrollLeft / max : 0;
    bar.style.width = `${share * 100}%`;
    bar.style.marginLeft = `${position * (1 - share) * 100}%`;
    wrap.classList.toggle('at-start', atStart);
    wrap.classList.toggle('at-end', atEnd);
    stepButtons.forEach((button) => {
      button.disabled = Number(button.dataset.step) < 0 ? atStart : atEnd;
    });
  }
  stepButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const card = cards.find((item) => !item.hidden);
      const step = card ? card.getBoundingClientRect().width : track.clientWidth * 0.8;
      track.scrollBy({ left: Number(button.dataset.step) * step, behavior: scrollBehavior() });
    });
  });
  track.addEventListener('scroll', updateTrack, { passive: true });
  window.addEventListener('resize', updateTrack);

  // News timeline
  const years = [...new Set(NEWS.map((item) => item.date.slice(0, 4)))];
  const yearNav = document.getElementById('timeline-years');
  const yearLinks = new Map();
  const yearGroups = new Map();
  const newsItems = [];
  for (const year of years) {
    const link = el('a', { href: `#news-${year}`, class: 'year-link', text: year });
    yearNav.append(link);
    yearLinks.set(year, link);

    const list = el('ol', { class: 'news-items' });
    const group = el('section', { class: 'year-group', id: `news-${year}`, 'aria-label': `News from ${year}` }, [
      el('h3', { class: 'year-heading', text: year }),
      list,
    ]);
    for (const item of NEWS.filter((entry) => entry.date.startsWith(year))) {
      const month = item.date.length > 4 ? MONTHS[Number(item.date.slice(5, 7)) - 1] : '';
      const tags = el('div', { class: 'news-tags' }, item.topics.map((id) => {
        const tag = el('button', { class: 'news-tag', type: 'button', 'data-topic': id, 'aria-pressed': 'false', text: topicLabel(id) });
        tag.addEventListener('click', () => setTopic(state.topic === id ? null : id));
        return tag;
      }));
      const li = el('li', { class: 'news-item', 'data-kind': item.kind }, [
        el('time', { datetime: item.date, text: month }),
        el('div', {}, [el('p', { html: item.html }), item.topics.length ? tags : null]),
      ]);
      li.dataset.topics = item.topics.join(' ');
      list.append(li);
      newsItems.push(li);
    }
    timelineBody.append(group);
    yearGroups.set(year, group);
  }
  const empty = el('p', { class: 'news-empty', hidden: true }, [
    'No news matches these filters. ',
    el('button', { class: 'filter-reset inline', type: 'button', text: 'Show all news' }),
  ]);
  empty.querySelector('button').addEventListener('click', () => { state.kind = 'all'; setTopic(null); });
  timelineBody.append(empty);

  // Type filter
  const filterGroup = document.getElementById('news-filter');
  const kindButtons = NEWS_KINDS.map((kind) => {
    const button = el('button', { class: 'kind-button', type: 'button', 'aria-pressed': String(kind.id === 'all'), text: kind.label });
    button.dataset.kind = kind.id;
    button.addEventListener('click', () => { state.kind = kind.id; applyFilters(); });
    filterGroup.append(button);
    return button;
  });

  const topicStatus = document.getElementById('topic-status');
  const newsStatus = document.getElementById('news-topic-status');
  const resetButton = document.getElementById('topic-reset');
  resetButton.addEventListener('click', () => setTopic(null));

  function setTopic(topic) {
    state.topic = topic;
    applyFilters();
    // Reset after the cards change, or scroll snapping keeps the old card in view.
    track.scrollTo({ left: 0, behavior: 'instant' });
    updateTrack();
  }

  function applyFilters() {
    const { topic, kind } = state;
    let paperMatches = 0;
    cards.forEach((card) => {
      const show = !topic || card.dataset.topic === topic;
      card.hidden = !show;
      if (show) paperMatches += 1;
    });

    let newsMatches = 0;
    let topicNews = 0;
    newsItems.forEach((item) => {
      const topicOk = !topic || item.dataset.topics.split(' ').includes(topic);
      const kindOk = kind === 'all' || item.dataset.kind === kind;
      item.hidden = !(topicOk && kindOk);
      if (topicOk) topicNews += 1;
      if (!item.hidden) newsMatches += 1;
    });
    yearGroups.forEach((group, year) => {
      const visible = [...group.querySelectorAll('.news-item')].some((item) => !item.hidden);
      group.hidden = !visible;
      yearLinks.get(year).hidden = !visible;
    });
    empty.hidden = newsMatches > 0;

    topicButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.topic === topic)));
    document.querySelectorAll('.news-tag').forEach((tag) => tag.setAttribute('aria-pressed', String(tag.dataset.topic === topic)));
    kindButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.kind === kind)));
    resetButton.hidden = !topic;

    const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
    topicStatus.textContent = topic ? `${plural(paperMatches, 'paper')} and ${plural(topicNews, 'news item')} in ${topicLabel(topic)}.` : '';
    newsStatus.textContent = topic ? `Showing ${topicLabel(topic)}. ` : '';
    if (topic) {
      const clear = el('button', { class: 'filter-reset inline', type: 'button', text: 'Show all topics' });
      clear.addEventListener('click', () => setTopic(null));
      newsStatus.append(clear);
    }
    updateTrack();
    spy();
  }

  // Scroll-spy: the year whose group has crossed the reading line is current.
  function spy() {
    const line = window.innerHeight * 0.35;
    let current = null;
    yearGroups.forEach((group, year) => {
      if (group.hidden) return;
      if (current === null || group.getBoundingClientRect().top <= line) current = year;
    });
    yearLinks.forEach((link, year) => {
      if (year === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }
  const observer = new IntersectionObserver(spy, { rootMargin: '-35% 0px -60% 0px' });
  yearGroups.forEach((group) => observer.observe(group));
  let spyFrame = 0;
  window.addEventListener('scroll', () => {
    cancelAnimationFrame(spyFrame);
    spyFrame = requestAnimationFrame(spy);
  }, { passive: true });

  yearNav.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link) return;
    event.preventDefault();
    document.querySelector(link.getAttribute('href'))?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    history.replaceState(null, '', link.getAttribute('href'));
  });

  applyFilters();
}
