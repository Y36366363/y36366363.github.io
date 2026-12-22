// Publications
const publications = [
  {
    title: "Can Players Follow the Equilibrium? Auditing Observation Rules in Imperfect-Information Games",
    authors: "<b>Jialiang Yao</b>",
    venue: "arXiv:2612.34651 [cs.GT], 2026",
    links: [
      { text: "arXiv", url: "https://arxiv.org/abs/2612.34651" },
      { text: "Asymmetric Information Puzzles", url: "https://github.com/Y36366363/Asymmetric_Information_Puzzles" }
    ],
    abstract: "Can a player follow an optimal strategy using only the information the game allows? I audited observation rules in one-die Liar’s Dice and four-round Goofspiel. In Goofspiel, letting the second bidder see each sealed bid lowered the first bidder’s equilibrium value from 0 to −2 points. I identified 97 pairs of game histories that look identical to the second bidder under the original rules but require different response probabilities under every optimal strategy for that player in the game with revealed bids. I also tested how language models translate written rules into tables of what each player can see. Of the 240 tables, 19 were incorrect. Local checks missed 12 of those errors. Those 12 tables either exposed a private handbook or hid a public label.",
    citation: `<pre><code>@misc{yao2026observation,
  title = {Can Players Follow the Equilibrium? Auditing Observation Rules in Imperfect-Information Games},
  author = {Yao, Jialiang},
  year = {2026},
  eprint = {2612.34651},
  archivePrefix = {arXiv},
  primaryClass = {cs.GT},
  url = {https://arxiv.org/abs/2612.34651}
}</code></pre>`,
    isNew: true,
    isPreprint: true,
    isSelected: true
  },
  {
    title: "Strategic Imitation of Public Votes in a Hidden-Role Game",
    authors: "<b>Jialiang Yao</b>",
    venue: "arXiv:2612.20800 [cs.MA], 2026",
    links: [
      { text: "arXiv", url: "https://arxiv.org/abs/2612.20800" },
      { text: "Mafia Werewolf Lab", url: "https://github.com/Y36366363/Mafia_Werewolf_Lab" }
    ],
    abstract: "A mafia player can imitate an innocent player by casting the same vote. Can the town spot the imitation by also checking whom the voter publicly nominated? I varied nominations and votes independently in a 16-player simulation with scripted agents. Across 8,192 paired openings, checking both actions improved the town’s win rate by 2.45 percentage points over checking votes alone when the mafia copied only the vote, and by 2.42 points over checking nominations alone when it copied only the nomination. Both gains persisted in a fresh sample with a different night-targeting rule. When the mafia copied both actions, all three checks produced the same winners in each sample.",
    citation: `<pre><code>@misc{yao2026strategic,
  title = {Strategic Imitation of Public Votes in a Hidden-Role Game},
  author = {Yao, Jialiang},
  year = {2026},
  eprint = {2612.20800},
  archivePrefix = {arXiv},
  primaryClass = {cs.MA},
  url = {https://arxiv.org/abs/2612.20800}
}</code></pre>`,
    isNew: true,
    isPreprint: true,
    isSelected: true
  },
  {
    title: "Inference for robust-reference distance-profile correlation: regular theory and finite-sample behavior",
    authors: "<b>Jialiang Yao</b> and Johan F. Hoorn",
    venue: "arXiv:2612.00297 [stat.ME], 2026",
    links: [
      { text: "arXiv", url: "https://arxiv.org/abs/2612.00297" },
      { text: "Code and verification", url: "https://github.com/Y36366363/rho_p" }
    ],
    abstract: "Distance-profile correlation measures whether the same units depart strongly from their marginal reference levels, regardless of the direction of departure. We study an estimator that fits, in each margin, a Huber location at a scale set by the median and the median absolute deviation (MAD), and then correlates the absolute deviations from these references. For independent and identically distributed pairs from a fixed law that satisfies regularity conditions, we derive the complete influence function and a consistent plug-in variance estimator. The influence function carries uncertainty through the median, the MAD, the Huber location and the joint moments of the two distances, and it keeps the dependence within each pair. At zero correlation, weaker moment conditions suffice. Outside this theory, a shared-sign example with zero density at the median shows that fitting can create association: the two fitted references err in the same direction and the fitted scale collapses, so distances that are independent in the population show large sample correlation. Within the theory, intervals can still undercover. For skewed lognormal laws, Wald intervals undercover even with the population references, and diagnostics point to dependence between the estimate and its standard error rather than to reference estimation. A Fisher transformation helps little. In a Gaussian benchmark, where reference estimation has no first-order effect, coverage estimates are .936–.946 for nominal .95 intervals. Fitted references are therefore part of the estimator and must be carried into inference, and strongly skewed distances need better-calibrated intervals.",
    citation: `<pre><code>@misc{yao2026profile,
  title = {Inference for robust-reference distance-profile correlation: regular theory and finite-sample behavior},
  author = {Yao, Jialiang and Hoorn, Johan F.},
  year = {2026},
  eprint = {2612.00297},
  archivePrefix = {arXiv},
  primaryClass = {stat.ME},
  url = {https://arxiv.org/abs/2612.00297}
}</code></pre>`,
    isNew: true,
    isPreprint: true,
    isSelected: true
  },
  {
    title: "Evolving dynamics of tuberculosis and emerging HIV co-infection in China: Age-period-cohort analysis and projections to 2035",
    authors: "Yang Zhu, Wenxi Wang, Tinglong Chen, Ruiwen Liu, <b>Jialiang Yao</b>, Yuqi Cai, Vivian Y. Guo, Jing Gu, Yuantao Hao, Stuart Gilmour, Chun Hao, Jinghua Li",
    venue: "Journal of Infection and Public Health, 19(6), 103236, 2026",
    links: [
      {
        text: "Paper",
        url: "https://doi.org/10.1016/j.jiph.2026.103236"
      },
      {
        text: "PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/42092213/"
      }
    ],
    abstract: "This study applies age-period-cohort and Bayesian age-period-cohort models to analyze and project the burden of tuberculosis, drug-resistant tuberculosis, and HIV/TB co-infection in China.",
    citation: `<pre><code>@article{zhu2026evolving,
  title   = {Evolving dynamics of tuberculosis and emerging HIV co-infection in China: Age-period-cohort analysis and projections to 2035},
  author  = {Zhu, Yang and Wang, Wenxi and Chen, Tinglong and Liu, Ruiwen and Yao, Jialiang and Cai, Yuqi and Guo, Vivian Y. and Gu, Jing and Hao, Yuantao and Gilmour, Stuart and Hao, Chun and Li, Jinghua},
  journal = {Journal of Infection and Public Health},
  volume  = {19},
  number  = {6},
  pages   = {103236},
  year    = {2026},
  doi     = {10.1016/j.jiph.2026.103236}
}</code></pre>`,
    isNew: true,
    isPreprint: false,
    isSelected: true
  }
];

// Publication filters used by the website
const getPreprints = () =>
  publications.filter(publication => publication.isPreprint);

const getSelectedPreprints = () =>
  publications.filter(
    publication => publication.isPreprint && publication.isSelected
  );

const getPublications = () =>
  publications.filter(publication => !publication.isPreprint);

const getSelectedPublications = () =>
  publications.filter(
    publication => !publication.isPreprint && publication.isSelected
  );

const getAllPublications = () =>
  publications.filter(publication => !publication.isPreprint);

// Backward-compatible variables used by the template
const preprints = getSelectedPreprints();
const selectedPublications = getSelectedPublications();
const fullPublications = getAllPublications();


// Selected research and engineering projects
const projects = [
  {
    title: "Asymmetric Information Puzzles",
    category: "research",
    type: "Strategic AI Evaluation Platform",
    status: "Active research",
    role: "Independent researcher and developer",
    description: "I built this bilingual game lab to check what each player can see before evaluating how they play. In games such as Goofspiel and Liar’s Dice, I change one observation rule at a time and solve the game again to measure the effect on optimal play. I also test whether language models preserve those rules when they describe what players know.",
    github: "https://github.com/Y36366363/Asymmetric_Information_Puzzles",
    paper: "https://arxiv.org/abs/2612.34651",
    homepage: "https://y36366363.github.io/Asymmetric_Information_Puzzles/",
    badges: [
      {
        url: "https://github.com/Y36366363/Asymmetric_Information_Puzzles/stargazers",
        img: "https://img.shields.io/github/stars/Y36366363/Asymmetric_Information_Puzzles"
      }
    ],
    isSelected: true
  },

    {
    title: "Mafia Werewolf Lab",
    category: "research",
    type: "Strategic Communication and Coordination",
    status: "Active research",
    role: "Independent researcher and developer",
    description: "A controlled simulation platform studying how public claims, voting recommendations, and adversarial responses affect team outcomes in hidden-role games. Rule-based agents receive only permitted observations, and experiments use matched simulations and replay checks. The current implementation focuses on a police-mafia ruleset; LLM agents and Werewolf-specific roles are future extensions.",
    github: "https://github.com/Y36366363/Mafia_Werewolf_Lab",
    paper: "https://arxiv.org/abs/2612.20800",
    homepage: "",
    badges: [
      {
        url: "https://github.com/Y36366363/Mafia_Werewolf_Lab/stargazers",
        img: "https://img.shields.io/github/stars/Y36366363/Mafia_Werewolf_Lab"
      }
    ],
    isSelected: true
  },

  {
    title: "ρ_P",
    category: "research",
    type: "Statistical Methodology",
    status: "arXiv preprint",
    role: "First author, with Johan F. Hoorn",
    description: "We study how estimating a reference level for each variable affects the correlation between their absolute deviations. The repository includes the simulation records and handwritten derivations.",
    github: "https://github.com/Y36366363/rho_p",
    paper: "https://arxiv.org/abs/2612.00297",
    badges: [
      {
        url: "https://github.com/Y36366363/rho_p/stargazers",
        img: "https://img.shields.io/github/stars/Y36366363/rho_p"
      }
    ],
    isSelected: true
  },

  {
    title: "Population Sandbox",
    category: "research",
    type: "Household and Demographic Simulation",
    status: "Research scoping",
    role: "Independent researcher and developer",
    description: "A household-level simulation project studying how housing conditions and childcare constraints may shape fertility-related decisions. The current phase focuses on narrowing assumptions, defining measurable outcomes, and building reproducible experiments rather than modeling an entire population system.",
    github: "https://github.com/Y36366363/Population_simu",
    homepage: "https://y36366363.github.io/Population_simu/",
    badges: [
      {
        url: "https://github.com/Y36366363/Population_simu/stargazers",
        img: "https://img.shields.io/github/stars/Y36366363/Population_simu"
      }
    ],
    isSelected: true
  },

  {
    title: "Psycho Agent",
    category: "exploratory",
    type: "Safety-Bounded Human–AI Research Prototype",
    status: "Exploratory research",
    role: "Independent researcher and developer",
    description: "An exploratory system for studying safety-bounded human–AI support. The current evaluation uses a frozen synthetic dialogue study and explicitly separates engineering tests from evidence about human outcomes; professional review and interdisciplinary collaboration are still required.",
    github: "https://github.com/Y36366363/Psycho_Agent",
    homepage: "",
    badges: [
      {
        url: "https://github.com/Y36366363/Psycho_Agent/stargazers",
        img: "https://img.shields.io/github/stars/Y36366363/Psycho_Agent"
      }
    ],
    isSelected: true
  },

  {
    title: "Mahjong Card Reader",
    category: "engineering",
    type: "Riichi Mahjong Engineering Project",
    status: "Engineering showcase",
    role: "Independent designer and developer",
    description: "A multilingual Riichi Mahjong engineering project combining formatted hand analysis, scoring, explainable heuristic opponents, seeded simulations, and desktop/browser interfaces. It demonstrates work in game logic, validation, reproducibility, interface design, and cross-platform development.",
    github: "https://github.com/Y36366363/Mahjong_card_reader",
    homepage: "https://y36366363.github.io/Mahjong_card_reader/",
    badges: [
      {
        url: "https://github.com/Y36366363/Mahjong_card_reader/stargazers",
        img: "https://img.shields.io/github/stars/Y36366363/Mahjong_card_reader"
      }
    ],
    isSelected: true
  },

];

// Project filters used by the website
const getSelectedProjects = () =>
  projects.filter(project => project.isSelected);

const getAllProjects = () => projects;


// These sections will be completed after the core pages are stable.
const researchExperience = [];
const teaching = [];
const academicServices = [];
const talks = [];
const honors = [];
