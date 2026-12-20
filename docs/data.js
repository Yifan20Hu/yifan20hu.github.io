/* ==========================================================================
   Site data: the single source for papers, research areas, news, and talks.
   Home, Research, Publications, Talks, and Team are generated from it.

   PAPERS_DB   every paper, keyed by id. Research areas list papers by id.
   AREAS       the four research areas, each split into themes, in the order
               they appear on every page (Generative AI and RL first).
   NEWS        newest first. Write links to papers as [label](paper-id).
   TALKS       talks and slides, newest first within each year.
   POSTERS     conference posters.

   Venue formats are produced in script.js:
     journal     Journal Name, Vol(No): Pages, Year
     conference  Venue Year
     chapter     Book, Edition, Year
     preprint    Preprint, Year   (plus a status such as "Under review")
   ========================================================================== */

const AREAS = [
  {
    id: 'genai',
    label: 'Generative AI',
    lead: 'How should large language models spend test-time compute, learn from teachers, and align with diverse human preferences?',
    themes: [
      { id: 'test-time-compute', label: 'Test-Time Compute & Scaling', blurb: 'Allocating rollouts and votes under a fixed token budget.', papers: ['price'] },
      { id: 'on-policy-distillation', label: 'On-Policy Distillation', blurb: 'Choosing which teacher signals a student model should follow.', papers: ['dropd'] },
      { id: 'preference-alignment', label: 'Preference Alignment & RLHF', blurb: 'Aligning one model with many groups and many preferences.', papers: ['mpo', 'grpo'] },
    ],
  },
  {
    id: 'rl',
    label: 'Reinforcement Learning',
    lead: 'When does policy optimization find global optima, how can policies stay reliable when the model is uncertain, and how should incentives be designed for agents acting in their own contexts?',
    themes: [
      { id: 'policy-landscapes', label: 'Policy Optimization Landscapes', blurb: 'Global optimality of policy gradient methods beyond tabular settings.', papers: ['landscape'] },
      { id: 'robust-rl', label: 'Distributionally Robust RL & MDPs', blurb: 'Policies and preference models that hold up when the environment or the population shifts.', papers: ['robust-mdp', 'dr-mbrl', 'grpo'] },
      { id: 'incentive-alignment', label: 'Incentive Alignment & Bilevel RL', blurb: 'A leader shapes rewards so that followers, each in their own context, serve the leader’s goal.', papers: ['cbrl'] },
    ],
  },
  {
    id: 'optimization',
    label: 'Optimization',
    lead: 'When do seemingly nonconvex decision problems have structure that makes global solutions reachable, and how should stochastic methods work when gradients are biased, nested, or costly to estimate?',
    themes: [
      { id: 'hidden-convexity', label: 'Structured Nonconvexity & Hidden Convexity', blurb: 'Global guarantees from hidden convexity and benign landscapes, in revenue management, policy optimization, and causal learning.', papers: ['hidden-convexity', 'nrm', 'landscape', 'causal-invariance'] },
      { id: 'bilevel-multistage', label: 'Contextual Bilevel & Multistage Optimization', blurb: 'Decisions whose lower level or later stages depend on random context.', papers: ['ff-csbo', 'multistage-cco', 'csbo'] },
      { id: 'biased-gradients', label: 'Biased & Conditional Stochastic Gradients', blurb: 'Sample complexity and algorithms when the gradient oracle is biased.', papers: ['mlmc', 'sbgm', 'bvc', 'saa-cso', 'bsfm'] },
      { id: 'complexity', label: 'Complexity & Generalization', blurb: 'What first-order methods can and cannot achieve, and how their solutions generalize.', papers: ['avoid-overclaims', 'minimax-generalization'] },
    ],
  },
  {
    id: 'causality',
    label: 'Causality & Statistics',
    lead: 'How can optimization make causal estimation tractable, and what statistical guarantees hold for models that must perform well across groups?',
    themes: [
      { id: 'causal-invariance', label: 'Causal Invariance & Estimation', blurb: 'Invariance learning and instrumental variables, solved with efficient optimization.', papers: ['causal-invariance', 'streaming-iv'] },
      { id: 'group-robustness', label: 'Group Robustness, Inference & Fairness', blurb: 'Guarantees for models that must serve every group, not only the average.', papers: ['cgdro', 'fairness'] },
    ],
  },
];

// type: 'journal' | 'conference' | 'chapter' | 'preprint'
// theme: the paper's home theme (its card label on the homepage). A paper listed
//        under more themes in AREAS is cross-listed there.
// links: paper (main link), arxiv, slides, talk (recording), poster, iclr (ICLR version)
// card:  shown on the homepage track, with the question the paper answers.
const PAPERS_DB = {
  price: {
    title: 'Pareto Frontier of LLM Test-Time Compute: Adaptive Rollouts and Voting Under Token Budgets',
    authors: ['Zhenyu Wang', 'Xiaozhi Zhu', 'Yifan Hu'],
    year: 2026, type: 'preprint', status: 'Oral at the NeurIPS 2026 FLLMPT Workshop', theme: 'test-time-compute',
    links: { paper: 'https://optimization-online.org/wp-content/uploads/2026/10/PRICE-arXiv-Version.pdf' },
    note: 'Also accepted to the NeurIPS 2026 MLxOR, TTCL, and RAAAI workshops. Talks at the INFORMS Annual Meeting 2026, NeurIPS 2026 in Paris, and ICSDS 2026.',
    card: 'Under a fixed token budget, how many rollouts should each query get, and how should they vote?',
    tldr: 'Test-time compute should adapt both the number of rollouts and the voting rule to each query. Self-consistency and best-of-n are special cases of one temperature-weighted vote, and no fixed rule is best at every budget. PRICE follows the resulting Pareto frontier and matches six baselines on MATH-500 with about 2.8 to 3.5 times fewer tokens.',
    bibtex: `@misc{wang2026price,
  title        = {Pareto Frontier of {LLM} Test-Time Compute: Adaptive Rollouts and Voting Under Token Budgets},
  author       = {Wang, Zhenyu and Zhu, Xiaozhi and Hu, Yifan},
  year         = {2026},
  howpublished = {Optimization Online},
  url          = {https://optimization-online.org/wp-content/uploads/2026/10/PRICE-arXiv-Version.pdf}
}`,
  },
  'robust-mdp': {
    title: 'Robust Markov Decision Processes on Continuous State Spaces',
    authors: ['Mengmeng Li', 'Yifan Hu', 'Daniel Kuhn', 'Yan Li'],
    year: 2026, type: 'preprint', theme: 'robust-rl',
    links: { paper: 'https://arxiv.org/abs/2605.28706' },
    card: 'How can robust policies be learned sample-efficiently when the state space is continuous?',
  },
  'multistage-cco': {
    title: 'Multistage Conditional Compositional Optimization',
    authors: ['Buse Şen', 'Yifan Hu', 'Daniel Kuhn'],
    year: 2026, type: 'preprint', status: 'Revise and resubmit at Operations Research', theme: 'bilevel-multistage',
    links: { paper: 'https://arxiv.org/abs/2604.14075' },
    note: 'Talk on multistage optimization at the SIAM Conference on Optimization, 2026.',
    card: 'How can nested, multistage decisions be optimized without the scenario count exploding?',
  },
  cgdro: {
    title: 'Statistical Analysis of Conditional Group Distributionally Robust Optimization With Cross-Entropy Loss',
    authors: ['Zijian Guo', 'Zhenyu Wang', 'Yifan Hu', 'Francis Bach'],
    year: 2025, type: 'preprint', status: 'Under review', theme: 'group-robustness',
    links: { paper: 'https://arxiv.org/abs/2507.09905' },
    card: 'What statistical guarantees hold for conditional group DRO trained with cross-entropy loss?',
  },
  'causal-invariance': {
    title: 'Causal Invariance Learning via Efficient Nonconvex Optimization',
    authors: ['Zhenyu Wang*', 'Yifan Hu*', 'Peter Bühlmann', 'Zijian Guo'],
    year: 2024, type: 'preprint', status: 'Under review', theme: 'causal-invariance',
    links: { paper: 'https://arxiv.org/abs/2412.11850', slides: 'https://drive.google.com/file/d/1moHPF48Y0EBHkw26vno6JyXnRDL9ByfA/view', talk: 'https://www.birs.ca/events/2026/5-day-workshops/26w5614/videos/watch/202602270850-Hu.html' },
    note: 'Presented at the Contextual Stochastic Optimization workshop in Banff (February 2026), ICSDS (December 2025), the UT Dallas Statistics seminar (2025–26), and the Joint Conference on Statistics and Data Science (July 2025).',
    card: 'Can invariant causal relationships be found with efficient nonconvex optimization?',
  },
  landscape: {
    title: 'Landscape of Policy Optimization for Finite Horizon MDPs With General State and Action',
    authors: ['Xin Chen', 'Yifan Hu', 'Minda Zhao'],
    year: 2024, type: 'preprint', status: 'Under minor revision at Operations Research', theme: 'policy-landscapes',
    links: { paper: 'https://arxiv.org/abs/2409.17138' },
    note: 'Talk at the SIAM Conference on Optimization, 2026.',
    card: 'When does policy optimization reach a global optimum in finite-horizon MDPs with general states and actions?',
  },
  mlmc: {
    title: 'Multi-Level Monte-Carlo Gradient Methods for Stochastic Optimization With Biased Oracles',
    authors: ['Yifan Hu', 'Jie Wang', 'Xin Chen', 'Niao He'],
    year: 2024, type: 'preprint', status: 'Under minor revision at Operations Research', theme: 'biased-gradients',
    links: { paper: 'https://arxiv.org/abs/2408.11084' },
    note: 'Conference version: “On the Bias-Variance-Cost Tradeoff of Stochastic Optimization,” NeurIPS 2021.',
  },
  dropd: {
    title: 'Dr. OPD: Learning What to Follow for Optimal On-Policy Distillation of Large Language Models',
    authors: ['Zhenyu Wang', 'Tianze Wang', 'Linjun Zhang', 'Yifan Hu'],
    year: 2027, type: 'conference', venue: 'ICLR', theme: 'on-policy-distillation',
    links: { paper: 'https://arxiv.org/abs/2609.38025' },
    card: 'Which teacher signals should a student model follow during on-policy distillation?',
    tldr: 'Vanilla on-policy distillation treats every teacher token the same. Dr. OPD casts distillation as a bilevel problem and learns token weights that maximize the student’s expected reward, with a closed-form weight update followed by one gradient step. In strong-to-weak distillation on math, it raises average accuracy by 9.7 points over vanilla OPD.',
    bibtex: `@inproceedings{wang2027dropd,
  title     = {Dr. {OPD}: Learning What to Follow for Optimal On-Policy Distillation of Large Language Models},
  author    = {Wang, Zhenyu and Wang, Tianze and Zhang, Linjun and Hu, Yifan},
  booktitle = {International Conference on Learning Representations},
  year      = {2027}
}`,
  },
  'ff-csbo': {
    title: 'Fully First-Order Methods for Contextual Stochastic Bilevel Optimization',
    authors: ['Zhichun Yang', 'Ying Lin', 'Daniel Kuhn', 'Yifan Hu', 'Man-Chung Yue'],
    year: 2027, type: 'conference', venue: 'ICLR', theme: 'bilevel-multistage',
    links: { paper: 'https://openreview.net/forum?id=GxKb08oD67' },
    card: 'Can contextual bilevel problems be solved with gradients alone, without second-order information?',
  },
  carsharing: {
    title: 'Real-Time Vehicle Relocation, Personnel Dispatch and Trip Pricing for Carsharing Systems Under Supply and Demand Uncertainties',
    authors: ['Mengjie Li', 'Haoning Xi', 'Chi Xie', 'Zuo-Jun Max Shen', 'Yifan Hu'],
    year: 2025, type: 'journal', venue: 'Transportation Research Part B: Methodological', volume: '193', pages: '103154',
    links: { paper: 'https://www.sciencedirect.com/science/article/abs/pii/S0191261525000037' },
  },
  'hidden-convexity': {
    title: 'Stochastic Optimization Under Hidden Convexity',
    authors: ['Ilyas Fatkhullin', 'Niao He', 'Yifan Hu'],
    year: 2025, type: 'journal', venue: 'SIAM Journal on Optimization', volume: '35', issue: '4', pages: '2544–2571', doi: '10.1137/22M1708903', theme: 'hidden-convexity',
    links: { paper: 'https://epubs.siam.org/doi/10.1137/22M1708903', arxiv: 'https://arxiv.org/abs/2401.00108', slides: 'https://drive.google.com/file/d/1IhNqMVBZf35TSFdMbgN-hRfg325hgZEi/view' },
    note: 'Presented at the 25th International Symposium on Mathematical Programming, 2024.',
    card: 'When does a nonconvex stochastic problem hide a convex one that gradient methods can solve globally?',
  },
  nrm: {
    title: 'Efficient Algorithms for a Class of Stochastic Hidden Convex Optimization and Its Applications in Network Revenue Management',
    authors: ['Xin Chen', 'Niao He', 'Yifan Hu', 'Zikun Ye'],
    year: 2025, type: 'journal', venue: 'Operations Research', volume: '73', issue: '2', pages: '704–719', doi: '10.1287/opre.2022.0216', theme: 'hidden-convexity',
    links: { paper: 'https://pubsonline.informs.org/doi/full/10.1287/opre.2022.0216', arxiv: 'https://arxiv.org/abs/2205.01774', slides: 'https://drive.google.com/file/d/1p0PubXCHPttr5IS55d5uLT7e--WRet-L/view' },
    note: 'Selected for oral presentations at MSOM Supply Chain SIG 2022 and RMP Conference 2022. Further talks at MIT, the University of Sydney, Frankfurt School, and INFORMS.',
  },
  mpo: {
    title: 'MPO: An Efficient Post-Processing Framework for Mixing Diverse Preference Alignment',
    authors: ['Tianze Wang', 'Dongnan Gui', 'Yifan Hu', 'Shuhang Lin', 'Linjun Zhang'],
    year: 2025, type: 'conference', venue: 'ICML', theme: 'preference-alignment',
    links: { paper: 'https://arxiv.org/abs/2502.18699' },
    card: 'Can diverse preference alignments be mixed after training instead of retraining one model?',
  },
  fairness: {
    title: 'Global Group Fairness in Federated Learning via Function Tracking',
    authors: ['Yves Rychener', 'Daniel Kuhn', 'Yifan Hu'],
    year: 2025, type: 'conference', venue: 'AISTATS', theme: 'group-robustness',
    links: { paper: 'https://arxiv.org/abs/2503.15163' },
  },
  'avoid-overclaims': {
    title: 'Avoid Overclaims — Summary of Complexity Bounds for Algorithms in Minimization and Minimax Optimization',
    authors: ['Siqi Zhang', 'Yifan Hu'],
    year: 2025, type: 'conference', venue: 'ICLR Blogposts', theme: 'complexity', kind: 'Blog post',
    links: { paper: 'https://opt-eng-ana.github.io/blog/2025/opt-summary/', iclr: 'https://d2jud02ci9yv69.cloudfront.net/2025-04-28-opt-summary-185/blog/opt-summary/' },
    card: 'Which complexity bounds hold for first-order methods in minimization and minimax problems, and under which assumptions?',
  },
  cbrl: {
    title: 'Contextual Bilevel Reinforcement Learning for Incentive Alignment',
    authors: ['Vinzenz Thoma*', 'Barna Pasztor*', 'Andreas Krause', 'Giorgia Ramponi', 'Yifan Hu'],
    year: 2024, type: 'conference', venue: 'NeurIPS', theme: 'incentive-alignment',
    links: { paper: 'https://arxiv.org/abs/2406.01575', slides: 'https://drive.google.com/file/d/1bW8SP05s3YLHB_Ldx1ehdKgzzBMOmXQp/view', talk: 'https://www.newton.ac.uk/seminar/48891/' },
    note: 'Preliminary version accepted to the ICML Agentic Markets Workshop, 2024. Talks at the Isaac Newton Institute, University of Cambridge, and Rutgers ISE seminar.',
    card: 'How should a leader design incentives when each follower’s environment depends on context?',
  },
  'streaming-iv': {
    title: 'Stochastic Optimization Algorithms for Instrumental Variable Regression With Streaming Data',
    authors: ['Xuxing Chen*', 'Abhishek Roy*', 'Yifan Hu', 'Krishna Balasubramanian'],
    year: 2024, type: 'conference', venue: 'NeurIPS', theme: 'causal-invariance',
    links: { paper: 'https://arxiv.org/abs/2405.19463' },
    card: 'How can instrumental-variable regression be solved as data arrives in a stream?',
  },
  grpo: {
    title: 'Group Robust Preference Optimization in Reward-Free RLHF',
    authors: ['Shyam Sundhar Ramesh', 'Yifan Hu', 'Iason Chaimalas', 'Viraj Mehta', 'Pier Giuseppe Sessa', 'Haitham Bou Ammar', 'Ilija Bogunovic'],
    year: 2024, type: 'conference', venue: 'NeurIPS', theme: 'preference-alignment',
    links: { paper: 'https://arxiv.org/abs/2405.20304' },
    card: 'How can preference alignment serve every group of users, not only the average one?',
  },
  'dr-mbrl': {
    title: 'Distributionally Robust Model-Based Reinforcement Learning With Large State Spaces',
    authors: ['Shyam Sundhar Ramesh', 'Pier Giuseppe Sessa', 'Yifan Hu', 'Andreas Krause', 'Ilija Bogunovic'],
    year: 2024, type: 'conference', venue: 'AISTATS', theme: 'robust-rl',
    links: { paper: 'https://proceedings.mlr.press/v238/sundhar-ramesh24a/sundhar-ramesh24a.pdf' },
  },
  'minimax-generalization': {
    title: 'Generalization Bounds of Nonconvex-(Strongly)-Concave Stochastic Minimax Optimization',
    authors: ['Siqi Zhang*', 'Yifan Hu*', 'Liang Zhang', 'Niao He'],
    year: 2024, type: 'conference', venue: 'AISTATS', theme: 'complexity',
    links: { paper: 'https://arxiv.org/abs/2205.14278', slides: 'https://drive.google.com/file/d/1RQa1woIl18-g7W51rhalUnlaXopBgem_/view' },
  },
  sbgm: {
    title: 'Stochastic Biased Gradient Methods',
    authors: ['Yifan Hu'],
    year: 2024, type: 'chapter', venue: 'Encyclopedia of Optimization', edition: '3rd edition', publisher: 'Springer', doi: '10.1007/978-3-030-54621-2_887-1', theme: 'biased-gradients',
    links: { paper: 'https://dx.doi.org/10.1007/978-3-030-54621-2_887-1' },
  },
  csbo: {
    title: 'Contextual Stochastic Bilevel Optimization',
    authors: ['Yifan Hu', 'Jie Wang', 'Yao Xie', 'Andreas Krause', 'Daniel Kuhn'],
    year: 2023, type: 'conference', venue: 'NeurIPS', theme: 'bilevel-multistage',
    links: { paper: 'https://proceedings.neurips.cc/paper_files/paper/2023/file/f77d9409647c096789067c09455858a2-Paper-Conference.pdf', slides: 'https://drive.google.com/file/d/1729gi0WbZVRC34wkuj974j08zJL-pzKy/view', poster: 'https://drive.google.com/file/d/137Z_X_7PR0rgXHWcouRgQzZMWivnI8Ja/view' },
    note: 'Talks at Rutgers, Cornell ORIE, INFORMS, and SIAM Optimization, 2023–25.',
    card: 'How do we optimize when the lower-level problem also depends on random context, as with many followers and side information?',
    tldr: 'In contextual stochastic bilevel optimization the lower-level problem depends on random context as well as the upper-level decision, which covers many followers and side information. Single-loop methods fail to converge here. A double-loop gradient method built on multilevel Monte Carlo matches the lower bound for stochastic nonconvex optimization, and its meta-learning cost does not grow with the number of tasks.',
    bibtex: `@inproceedings{hu2023contextual,
  title     = {Contextual Stochastic Bilevel Optimization},
  author    = {Hu, Yifan and Wang, Jie and Xie, Yao and Krause, Andreas and Kuhn, Daniel},
  booktitle = {Advances in Neural Information Processing Systems},
  volume    = {36},
  year      = {2023}
}`,
  },
  bvc: {
    title: 'On the Bias-Variance-Cost Tradeoff of Stochastic Optimization',
    authors: ['Yifan Hu', 'Xin Chen', 'Niao He'],
    year: 2021, type: 'conference', venue: 'NeurIPS', theme: 'biased-gradients',
    links: { paper: 'https://proceedings.neurips.cc/paper_files/paper/2021/file/b986700c627db479a4d9460b75de7222-Paper.pdf', slides: 'https://drive.google.com/file/d/1iIXPoB-D4R1mY4a5L0Wj3zpgd5CTK1Br/view' },
    note: 'Presented at NeurIPS, ETH Zurich, and INFORMS, 2021.',
  },
  'saa-cso': {
    title: 'Sample Complexity of Sample Average Approximation for Conditional Stochastic Optimization',
    authors: ['Yifan Hu', 'Xin Chen', 'Niao He'],
    year: 2020, type: 'journal', venue: 'SIAM Journal on Optimization', volume: '30', issue: '3', pages: '2103–2133', doi: '10.1137/19M1284865', theme: 'biased-gradients',
    links: { paper: 'https://epubs.siam.org/doi/abs/10.1137/19M1284865', arxiv: 'https://arxiv.org/abs/1905.11957' },
  },
  bsfm: {
    title: 'Biased Stochastic First-Order Methods for Conditional Stochastic Optimization and Its Applications to Meta-Learning',
    authors: ['Yifan Hu*', 'Siqi Zhang*', 'Xin Chen', 'Niao He'],
    year: 2020, type: 'conference', venue: 'NeurIPS', theme: 'biased-gradients',
    links: { paper: 'https://proceedings.neurips.cc/paper/2020/hash/1cdf14d1e3699d61d237cf76ce1c2dca-Abstract.html' },
  },
};

// Order of the homepage track.
const FEATURED = ['dropd', 'price', 'grpo', 'mpo', 'robust-mdp', 'landscape', 'cbrl',
  'ff-csbo', 'csbo', 'hidden-convexity', 'multistage-cco', 'avoid-overclaims', 'causal-invariance', 'streaming-iv', 'cgdro'];

// News, newest first. kind: 'paper' | 'preprint' | 'award'. date: 'YYYY-MM', or 'YYYY'.
// topics: area ids. [label](paper-id) links to the paper's main link.
// An item about several papers or talks puts the lead sentence in text and
// one line per paper or talk in items.
const NEWS = [
  { date: '2026-12', kind: 'paper', topics: ['genai', 'optimization'], text: 'Two papers accepted at ICLR 2027:', items: [
    '[Dr. OPD](dropd), with Zhenyu Wang, Tianze Wang, and Linjun Zhang, learns which teacher signals a student model should follow in on-policy distillation of LLMs.',
    '[Fully first-order methods for contextual stochastic bilevel optimization](ff-csbo), with Zhichun Yang, Ying Lin, Daniel Kuhn, and Man-Chung Yue, solve contextual bilevel problems with gradients alone.',
  ] },
  { date: '2026-10', kind: 'preprint', topics: ['genai'], text: 'Two preprints on LLMs:', items: [
    '[PRICE](price) splits a fixed token budget between test-time rollouts and voting.',
    '[Dr. OPD](dropd) learns which teacher tokens matter in on-policy distillation.',
  ] },
  { date: '2026-09', kind: 'paper', topics: ['genai'], text: '[PRICE](price) is accepted as an oral presentation at the NeurIPS 2026 FLLMPT Workshop, and also at the MLxOR, TTCL, and RAAAI workshops.' },
  { date: '2026-06', kind: 'preprint', topics: ['rl'], text: 'New preprint with Mengmeng Li, Daniel Kuhn, and Yan Li on [robust Markov decision processes with continuous state spaces](robust-mdp).' },
  { date: '2026-04', kind: 'preprint', topics: ['optimization'], text: 'New preprint with Buse Şen and Daniel Kuhn on [multistage conditional compositional optimization](multistage-cco), which reduces the scenario cost of nested decisions. It is now a revise and resubmit at Operations Research.' },
  { date: '2026-01', kind: 'award', topics: [], text: 'Received the 2025 Mathematical Programming Meritorious Service Award.' },
  { date: '2025-07', kind: 'preprint', topics: ['causality'], text: 'New preprint with Zijian Guo, Zhenyu Wang, and Francis Bach: a [statistical analysis of conditional group distributionally robust optimization](cgdro) with cross-entropy loss.' },
  { date: '2025', kind: 'paper', topics: ['genai'], text: '[MPO](mpo), with Tianze Wang, Dongnan Gui, Shuhang Lin, and Linjun Zhang, is accepted at ICML 2025. It mixes diverse preference alignments after training through a light post-processing step.' },
  { date: '2025', kind: 'paper', topics: ['optimization'], text: 'Two papers on hidden convexity appeared in journals:', items: [
    '[Stochastic Optimization Under Hidden Convexity](hidden-convexity), with Ilyas Fatkhullin and Niao He, in SIAM Journal on Optimization.',
    '[Hidden convex methods for network revenue management](nrm), with Xin Chen, Niao He, and Zikun Ye, in Operations Research.',
  ] },
  { date: '2025', kind: 'paper', topics: ['optimization'], text: 'The ICLR 2025 blog post [Avoid Overclaims](avoid-overclaims), with Siqi Zhang, collects complexity bounds for minimization and minimax optimization together with their assumptions.' },
  { date: '2025', kind: 'paper', topics: ['causality'], text: '[Global group fairness in federated learning via function tracking](fairness), with Yves Rychener and Daniel Kuhn, is accepted at AISTATS 2025.' },
  { date: '2024-12', kind: 'preprint', topics: ['causality', 'optimization'], text: 'New preprint with Zhenyu Wang, Peter Bühlmann, and Zijian Guo on [causal invariance learning](causal-invariance) through efficient nonconvex optimization.' },
  { date: '2024-09', kind: 'preprint', topics: ['rl', 'optimization'], text: 'New preprint with Xin Chen and Minda Zhao on the [landscape of policy optimization for finite-horizon MDPs](landscape) with general states and actions. It is now under minor revision at Operations Research.' },
  { date: '2024-08', kind: 'preprint', topics: ['optimization'], text: 'New preprint with Jie Wang, Xin Chen, and Niao He on [multilevel Monte Carlo gradient methods for stochastic optimization with biased oracles](mlmc). It is now under minor revision at Operations Research.' },
  { date: '2024', kind: 'paper', topics: ['rl', 'causality', 'genai'], text: 'Three papers accepted at NeurIPS 2024:', items: [
    '[Contextual bilevel reinforcement learning for incentive alignment](cbrl)',
    '[Instrumental variable regression with streaming data](streaming-iv)',
    '[Group robust preference optimization in reward-free RLHF](grpo)',
  ] },
  { date: '2024', kind: 'paper', topics: ['rl', 'optimization'], text: 'Two papers accepted at AISTATS 2024:', items: [
    '[Distributionally robust model-based reinforcement learning with large state spaces](dr-mbrl)',
    '[Generalization bounds for nonconvex-concave stochastic minimax optimization](minimax-generalization)',
  ] },
];

// Talks, newest first. `years` is shown; `year` (the latest year given) groups and sorts.
// links: slides, recording, paper (paper id or URL).
const TALKS = [
  { year: 2026, years: '2026', title: 'Pareto Frontier of LLM Test-Time Compute: Adaptive Rollouts and Voting Under Token Budgets', where: 'ICSDS (December 2026); NeurIPS 2026 in Paris (December 2026); INFORMS Annual Meeting (November 2026).', links: { paper: 'price' } },
  { year: 2026, years: '2026', title: 'Landscape of Policy Optimization for Finite Horizon MDPs With General State and Action', where: 'SIAM Conference on Optimization (June 2026).', links: { paper: 'landscape' } },
  { year: 2026, years: '2025–26', title: 'Causal Invariance Learning via Efficient Nonconvex Optimization', where: 'Contextual Stochastic Optimization workshop, Banff International Research Station (February 2026); ICSDS (December 2025); UT Dallas Statistics seminar (2025–26); Joint Conference on Statistics and Data Science (July 2025).', links: { slides: 'https://drive.google.com/file/d/1moHPF48Y0EBHkw26vno6JyXnRDL9ByfA/view', recording: 'https://www.birs.ca/events/2026/5-day-workshops/26w5614/videos/watch/202602270850-Hu.html', paper: 'causal-invariance' } },
  { year: 2026, years: '2025–26', title: 'Contextual Bilevel Reinforcement Learning for Incentive Alignment', where: 'Isaac Newton Institute for Mathematical Sciences, University of Cambridge (November 2025); Rutgers ISE seminar (2025–26).', links: { slides: 'https://drive.google.com/file/d/1bW8SP05s3YLHB_Ldx1ehdKgzzBMOmXQp/view', recording: 'https://www.newton.ac.uk/seminar/48891/', paper: 'cbrl' } },
  { year: 2026, years: '2025–26', title: 'Approximation Methods for Multistage Stochastic Programming', where: 'INFORMS Annual Meeting (October 2025); ICSP and ICCOPT (July 2025). A related talk on multistage optimization at the SIAM Conference on Optimization (2026).', links: { paper: 'multistage-cco' } },
  { year: 2025, years: '2024–25', title: 'Global Optimality for Nonconvex Optimization in Operations, Learning, and Causality', where: 'Queens College, CUNY (November 2025); Rutgers MSIS, University of Minnesota, and UNC–Chapel Hill (February 2025); Rutgers Statistics (October 2024).', links: { slides: 'https://drive.google.com/file/d/1JLQworjhB5Gu-aOjNd-q7lvaj1gVd787/view' } },
  { year: 2025, years: '2023–25', title: 'Contextual Stochastic Bilevel Optimization', where: 'Rutgers Statistics (January 2025); Cornell ORIE Young Researchers Workshop and Rutgers MSIS (October 2024); INFORMS (2023–24); ISMP (July 2024); INFORMS Optimization Society (March 2024); ICSP (July 2023); SIAM Conference on Optimization (May 2023).', links: { slides: 'https://drive.google.com/file/d/1729gi0WbZVRC34wkuj974j08zJL-pzKy/view', paper: 'csbo' } },
  { year: 2024, years: '2024', title: 'Summary of SGD and Biased Gradient Methods', where: 'Guest lectures, Rutgers Department of Statistics.', links: { slides: 'https://drive.google.com/file/d/10DDCPmjYOYGINY0mpZ7OoqGfzBFwaUpj/view' } },
  { year: 2024, years: '2024', title: 'Stochastic Optimization Under Hidden Convexity', where: '25th International Symposium on Mathematical Programming.', links: { slides: 'https://drive.google.com/file/d/1IhNqMVBZf35TSFdMbgN-hRfg325hgZEi/view', paper: 'hidden-convexity' } },
  { year: 2024, years: '2022–24', title: 'Global Convergence via Hidden Convexity in Network Revenue Management', where: 'German Operations Research Conference (September 2024); Frankfurt School and University of Sydney (November 2023); Swiss OR Day (June 2023); University of Zurich (May 2023); MIT (September 2022); INFORMS and ICCOPT (2022); EPFL (March 2022).', links: { slides: 'https://drive.google.com/file/d/1p0PubXCHPttr5IS55d5uLT7e--WRet-L/view', paper: 'nrm' } },
  { year: 2022, years: '2022', title: 'Generalization Bounds of Nonconvex-(Strongly)-Concave Stochastic Minimax Optimization', where: 'EPFL CIS Poster NeurIPS event.', links: { slides: 'https://drive.google.com/file/d/1RQa1woIl18-g7W51rhalUnlaXopBgem_/view', paper: 'minimax-generalization' } },
  { year: 2021, years: '2021', title: 'On the Bias-Variance-Cost Tradeoff of Gradient Methods for Stochastic Optimization With Biased Oracles', where: 'NeurIPS, ETH Zurich, and INFORMS.', links: { slides: 'https://drive.google.com/file/d/1iIXPoB-D4R1mY4a5L0Wj3zpgd5CTK1Br/view', paper: 'bvc' } },
];

const POSTERS = [
  { title: 'Contextual Stochastic Bilevel Optimization', url: 'https://drive.google.com/file/d/137Z_X_7PR0rgXHWcouRgQzZMWivnI8Ja/view', paper: 'csbo' },
  { title: 'Stochastic Bilevel Optimization With Lower-Level Contextual Markov Decision Processes', url: 'https://drive.google.com/file/d/1087ViFE1xFlYhFbPwCFClexMjOPziyJJ/view' },
];
