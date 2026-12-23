export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Games' | 'AI & Agents' | 'Quant & Finance' | 'Platforms' | 'Research';
  tagline: string;
  description: string;
  tags: string[];
  metrics?: string;
  shortUrl?: string;
  featured: boolean;
  demoUrl?: string;
  githubUrl?: string;
  highlights: string[];
  badge?: string;
}

export interface Experience {
  role: string;
  company: string;
  client?: string;
  period: string;
  location: string;
  impactMetrics: string[];
  description: string[];
  technologies: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string;
  badge?: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Kasthuri Rangan",
    fullName: "Kasthuri Rangan Sampath Kumar",
    nickname: "Kash",
    tagline: "Manager, Data Science & Analytics at LatentView Analytics · Causal Inference · 3D & AI Builder",
    heroWittySubtitle: "I measure incremental lift on 9M+ users by day, architect 3D WebGL games by night, and refuse to accept any claim that can't survive a rigorous causal inference test.",
    location: "Mountain View, CA",
    email: "saiskrangan@gmail.com",
    altEmail: "skrangan@ymail.com",
    phone: "+1 (669) 204-1115",
    github: "https://github.com/skrangan",
    linkedin: "https://www.linkedin.com/in/kasthuri-rangan-sampath-kumar/",
    domain: "kash.sh",
    status: "Leading Data Science & Causal Inference at LatentView Analytics in Mountain View, CA",
  },

  stats: [
    { label: "Incremental Wallet Users", value: "9M+", detail: "Driven via A/B & Causal Inference for enterprise payments", icon: "TrendingUp" },
    { label: "Olympics Campaign MAU", value: "6M+", detail: "Measured with observational causal inference", icon: "Award" },
    { label: "Workflow Automation", value: "5x", detail: "Cut 5-day cycle to <4 hrs using Gen AI agent", icon: "Zap" },
    { label: "Engineering & Data Team", value: "22", detail: "Cross-functional analytics team led at LatentView", icon: "Users" },
    { label: "Data Science Experience", value: "12+ Yrs", detail: "Enterprise Big Data, ML, & MLOps maturity", icon: "Briefcase" },
    { label: "3D Game Acts Shipped", value: "5", detail: "Jailer 2 stealth-action with PostgreSQL saves", icon: "Gamepad2" },
  ],

  projects: [
    {
      id: "hukum2",
      title: "HUKUM 2: Jailer 2",
      subtitle: "3D Superstar Rajinikanth Action-Stealth Game",
      category: "Games",
      tagline: "Custom articulated 3D Rajinikanth character, 360° specs flip, Aruval combat, and 5 Jailer 2 movie Acts.",
      description: "Play as 'Tiger' Muthuvel Pandian across 5 iconic Jailer 2 movie set-pieces built in Three.js — featuring custom outfits (Shack White, Silk Veshti, Safari Jacket), 3-hit Aruval machete combos, cigar toss barrel blasts, Pollachi coconut-rickshaw-fireworks chain reactions, CinemaScope Narasimha & Mathew cameos, live radar, and self-hosted PostgreSQL progression.",
      tags: ["Three.js", "WebGL", "CinemaScope 3D", "UnrealBloom", "PostgreSQL", "Express"],
      metrics: "5 Jailer 2 Acts · Rajini 360° Specs Flip · PostgreSQL Leaderboard",
      shortUrl: "kash.sh/hukum2",
      featured: true,
      badge: "Jailer 2 3D",
      demoUrl: "/hukum2/",
      githubUrl: "https://github.com/skrangan/hukum2-the-sniper-protocol",
      highlights: [
        "Custom articulated 3D Rajinikanth character with gold aviators, lit cigar, Aruval machete slash arcs, 360° Spectacle Flip [R], and collar-flick finishers.",
        "Signature movie set-pieces: Mylapore Bazaar coconut -> auto-rickshaw -> fireworks chain with Viji's vision cone, Attappadi Bridge with Vimal & Moorthy, and physical 3D Narasimha & Mathew cameos [3].",
        "Self-hosted PostgreSQL operative registration, session restore, live 2D tactical radar, and global Aura leaderboard on kash.sh."
      ]
    },
    {
      id: "novaguard",
      title: "NovaGuard: Agent Sheriff",
      subtitle: "Autonomous AI Estate Governance & Control Plane",
      category: "AI & Agents",
      tagline: "Multi-persona control plane for AI governance, identity isolation, and automated CUJ compliance scanning.",
      description: "An enterprise AI estate control plane built to govern autonomous agent systems. Designed with Google Material Glassmorphism, offering Executive, Auditor, and IT Admin workbenches, automated compliance scanners, and co-signed autonomous policy evaluators.",
      tags: ["Python", "FastAPI", "AI Governance", "Pydantic", "Glassmorphism UI", "Cloud Audit"],
      metrics: "Multi-Persona Control · Real-time Policy Engine · Compliance Automation",
      shortUrl: "kash.sh/novaguard",
      featured: true,
      badge: "AI Security",
      demoUrl: "/novaguard",
      githubUrl: "https://github.com/skrangan/novaguard-agent-sheriff",
      highlights: [
        "Executive workbench tracking estate-wide risk exposure, SOC2 audit countdowns, and auditor recommendations.",
        "Auditor CUJ checklist with automated compliance scanning and immutable cloud audit trail simulation.",
        "IT Admin workbench for agent identity badges, split service accounts, and active vulnerability remediation journeys."
      ]
    },
    {
      id: "stock-options",
      title: "Stock & Options Quantitative Analyzer",
      subtitle: "Derivatives Engine · REST API v1 · MCP Server",
      category: "Quant & Finance",
      tagline: "Real-time Black-Scholes Greeks, Max Pain, Expected Move, Dealer GEX — plus REST API & MCP for AI agents.",
      description: "A mathematical finance engine built on FastAPI, NumPy, Pandas, and SciPy. Computes ATM Greeks (Delta, Gamma, Theta, Vega, Rho), Max Pain, Expected Move, Dealer GEX, 2-week outlook verdicts, and option P&L simulations — accessible in the browser or directly by AI agents via MCP (kash.sh/mcp) and OpenAPI 3.1 REST (/api/v1).",
      tags: ["FastAPI", "MCP Server", "OpenAPI 3.1", "Black-Scholes", "GEX", "Options Math"],
      metrics: "Path A Greeks & GEX · MCP @ kash.sh/mcp · Free Key for Members",
      shortUrl: "kash.sh/stocks",
      featured: true,
      badge: "MCP + API",
      demoUrl: "/stocks/",
      githubUrl: "https://github.com/skrangan/stock-option-analyzer",
      highlights: [
        "Path A chain analytics: ATM Greeks, Chain IV, Expected Move, Max Pain, Put/Call Ratio, and Dealer GEX.",
        "Connect your AI agent (Claude, ChatGPT, Gemini, Muse) natively via Streamable HTTP MCP at https://kash.sh/mcp.",
        "Token-authenticated REST API v1 (/api/v1) with OpenAPI 3.1 contract, SWR freshness metadata, and batch watchlist scans."
      ]
    },
    {
      id: "breaking-bats",
      title: "Breaking Bats Cricket Club",
      subtitle: "Full-Stack Club Management & Match Ops",
      category: "Platforms",
      tagline: "Dedicated club management platform for Bay Area cricket leagues, team rosters, and stats.",
      description: "A production management app designed for the Breaking Bats cricket club in the San Francisco Bay Area. Handles match scheduling, player statistics, team rosters, and attendance tracking with a responsive React frontend and Supabase backend.",
      tags: ["React 18", "Vite", "Supabase", "PostgreSQL", "Tailwind CSS"],
      metrics: "Active Bay Area Club · Live Match Tracker · Hosted on kash.sh",
      shortUrl: "kash.sh/breaking-bats",
      featured: false,
      badge: "Club Ops",
      demoUrl: "/breaking-bats/",
      githubUrl: "https://github.com/skrangan/breaking-bats",
      highlights: [
        "Managed player rosters, batting/bowling statistics, and game performance histories.",
        "Integrated Supabase database with Row-Level Security for team admin operations.",
        "Created an athlete-friendly mobile-first UI for rapid sideline score and availability entry."
      ]
    },
    {
      id: "mortgage-calc",
      title: "Visual Mortgage & Amortization Engine",
      subtitle: "Interactive Real Estate Financial Tool",
      category: "Quant & Finance",
      tagline: "Precision amortization calculator featuring real-time equity growth charts and payment schedules.",
      description: "A modern financial calculator that models 15/30-year fixed and adjustable-rate mortgages. Visualizes the exact principal vs. interest payment breakdown per month, tax impact, and early payoff acceleration curves.",
      tags: ["TypeScript", "React", "Tailwind CSS", "Vite", "Financial Modeling"],
      metrics: "kash.sh Member Auth · Real-Time Curves · Hosted on GCE",
      shortUrl: "kash.sh/mortgage",
      featured: false,
      demoUrl: "/mortgage/",
      githubUrl: "https://github.com/skrangan/mortgage-calculator",
      highlights: [
        "Engineered real-time amortization table generator with extra principal prepayment simulations.",
        "Interactive graphical split illustrating total interest saved over loan lifecycle.",
        "Designed clean, accessible UI built with Tailwind CSS and zero third-party layout bloat."
      ]
    },
    {
      id: "crypto-arbitrage",
      title: "Crypto Arbitrage Empirical Feasibility",
      subtitle: "Quantitative Graph Analysis & Reality Check",
      category: "Research",
      tagline: "Empirical proof demonstrating why retail cross-exchange crypto arbitrage fails after slippage and gas fees.",
      description: "A quantitative graph-theory research study implementing the Bellman-Ford negative-cycle detection algorithm across live crypto orderbooks. Empirically demonstrated that theoretical triangle arbitrage profits evaporate under real-world slippage and gas.",
      tags: ["Python", "Bellman-Ford", "Graph Theory", "Quantitative Research", "Empirical Finance"],
      metrics: "Bellman-Ford Graph · Real Orderbooks · Published Report",
      shortUrl: "kash.sh/crypto",
      featured: false,
      badge: "Research",
      demoUrl: "/crypto",
      githubUrl: "https://github.com/skrangan/crypto-arbitrage-analysis",
      highlights: [
        "Modeled multi-currency exchange rates as directed graphs with log-transformed negative weights.",
        "Analyzed tick-by-tick orderbook depth across major exchanges to measure realistic liquidity absorption.",
        "Published comprehensive empirical report explaining microstructural market barriers for retail quantitative traders."
      ]
    },
    {
      id: "interval-timer",
      title: "Precision Interval & Tabata Timer",
      subtitle: "Web Audio HIIT & Circuit Workout Engine",
      category: "Platforms",
      tagline: "Zero-dependency programmable interval timer for high-intensity training with audio cues.",
      description: "A snappy, zero-dependency interval timer built with vanilla JavaScript and Web Audio. Designed for Tabata, circuit training, and running intervals with custom sound synthesizers that work seamlessly on mobile browsers.",
      tags: ["JavaScript", "Web Audio API", "CSS3", "Mobile Web"],
      metrics: "kash.sh Member Auth · Web Audio Synth · Hosted on GCE",
      shortUrl: "kash.sh/timer",
      featured: false,
      demoUrl: "/timer/",
      githubUrl: "https://github.com/skrangan/interval-timer",
      highlights: [
        "Leveraged Web Audio API oscillators for crisp, lag-free audio countdowns without external audio file latency.",
        "Responsive, bold countdown display engineered for visibility from across the gym floor.",
        "Pure vanilla implementation with zero build steps and 100% offline capability."
      ]
    }
  ],

  experiences: [
    {
      role: "Manager, Data Science & Analytics",
      company: "LatentView Analytics",
      client: "Enterprise Client: Google (Payments Growth & Marketing)",
      period: "Aug 2019 – Present",
      location: "Mountain View, CA",
      impactMetrics: [
        "9M+ Incremental Google Wallet Users",
        "6M+ MAU Lift Measured on Olympics Campaign",
        "Single Analytics POC for Google Payments Leadership"
      ],
      description: [
        "Owned Communications Lifecycle Analytics end-to-end for Google Payments — audience size estimation, performance reporting, and incremental impact calculation.",
        "Designed and executed rigorous randomized A/B tests and observational causal-inference studies (propensity score matching, synthetic controls) to measure incremental campaign lift on core North Star metrics.",
        "Guided payments messaging and feature adoption strategies by translating experimental data into recommendations directly adopted by Google product and marketing leadership."
      ],
      technologies: ["Python", "SQL", "Causal Inference", "Propensity Matching", "A/B Testing", "Internal Google Platforms", "BigQuery"]
    },
    {
      role: "Analytics Lead (Partner & Monetization Practice)",
      company: "LatentView Analytics",
      client: "Enterprise Client: YouTube (Partners & Monetization)",
      period: "Engagement Lead",
      location: "San Bruno / Mountain View, CA",
      impactMetrics: [
        "Led Cross-Functional Team of 22",
        "5-Day Workflow Cut to <4 Hours (Jetski AI)",
        "30+ Standardized Partner Dashboards"
      ],
      description: [
        "Led a team of 22 data scientists and analysts across 12 stakeholder groups (product, marketing, monetization) delivering a unified YouTube Partner analytics roadmap.",
        "Reduced ad-hoc reporting requests across 12 stakeholder orgs by launching self-serve analytics products covering partner revenue, content performance, and user retention.",
        "Architected 'Jetski', an agent-based Gen AI automation with human-in-the-loop review, reducing a 5-day reporting cycle to under 4 hours."
      ],
      technologies: ["Looker", "Gen AI Agents (Jetski)", "Python", "Colab", "Data Pipelines", "BigQuery"]
    },
    {
      role: "Lead Analytics Consultant",
      company: "LatentView Analytics",
      client: "Enterprise Client: eBay Marketplace",
      period: "Engagement Project",
      location: "San Jose, CA",
      impactMetrics: [
        "66% Finance Team Migration in 3 Months",
        "Unified Buyer/Seller NPS Dashboards"
      ],
      description: [
        "Migrated 66% of eBay's Finance-vertical dashboards and users to self-service analytics platform Tellius within 3 months, closing the gap between BI and Business teams.",
        "Engineered Buyer Satisfaction Dashboard tracking monthly Net Promoter Scores by geography, product category, and user segment."
      ],
      technologies: ["Tellius", "Tableau", "SparkSQL", "Snowflake", "Teradata", "Python", "R"]
    },
    {
      role: "Machine Learning Analytics Consultant",
      company: "LatentView Analytics",
      client: "Enterprise Client: Williams Sonoma",
      period: "Engagement Project",
      location: "San Francisco, CA",
      impactMetrics: [
        "16% Higher Marketing Lift vs Prior Model",
        "Highest MLOps Maturity Tier"
      ],
      description: [
        "Built an ML category propensity model predicting 14/30-day purchase likelihood, driving 16% higher marketing campaign lift than legacy targeting.",
        "Elevated the platform to the highest MLOps maturity tier on Azure Databricks for reliable, mission-critical production re-use."
      ],
      technologies: ["Python", "PySpark", "Scala", "Azure Databricks", "Azure Data Factory", "MLOps"]
    },
    {
      role: "Marketing Performance Analytics Lead",
      company: "LatentView Analytics",
      client: "Enterprise Client: Expedia Group & Adobe",
      period: "Engagement Project",
      location: "San Francisco, CA",
      impactMetrics: [
        "Recovered Spend Efficiency 10% → 49% YoY",
        "Unified EMEA Marketing Funnel"
      ],
      description: [
        "Led team of 5 unifying EMEA marketing data across products and geographies into a single impressions-to-purchase funnel dashboard.",
        "Recovered Expedia's marketing spend efficiency from 10% to 49% YoY post-COVID through incremental lift attribution and Google Ads spend optimization."
      ],
      technologies: ["Hive", "PowerBI", "Presto", "Python", "Tableau", "Oracle", "PySpark"]
    },
    {
      role: "Associate",
      company: "Cognizant",
      client: "eBay Marketplace",
      period: "Feb 2019 – Jul 2019",
      location: "Chennai, India",
      impactMetrics: ["Multi-source Buyer/Seller NPS Modeling"],
      description: [
        "Analyzed multi-source customer survey data to model NPS trends and customer sentiment across global eBay geographies."
      ],
      technologies: ["Excel", "R", "Python", "Tableau", "Teradata", "MySQL"]
    },
    {
      role: "Senior Systems Engineer",
      company: "Infosys",
      client: "American Investment Bank",
      period: "Jul 2014 – Mar 2018",
      location: "Chennai, India",
      impactMetrics: ["Hadoop Golden Record Unification", "Promoted from Systems Engineer"],
      description: [
        "Delivered enterprise data warehousing solutions for commercial and investment banking, unifying utility and facility records into a single Hadoop-based golden record."
      ],
      technologies: ["Teradata", "Unix", "Informatica 9.6", "Hive", "Sqoop", "Autosys"]
    }
  ],

  education: [
    {
      degree: "Master of Science in Analytics",
      institution: "Georgia Institute of Technology",
      period: "Aug 2025 – Present",
      details: "Rigorous quantitative coursework in Computational Data Analytics, Deterministic & Stochastic Optimization, Machine Learning, and Big Data Systems.",
      badge: "In Progress · Top Global Program"
    },
    {
      degree: "Advanced Program in Data Science",
      institution: "Indian Institute of Management, Calcutta (IIM-C)",
      period: "Mar 2018 – Mar 2019",
      details: "Executive diploma in statistical inference, machine learning, econometric modeling, and executive business strategy.",
      badge: "IIM-C Certified"
    },
    {
      degree: "B.Tech in Information Technology",
      institution: "Adhiyamaan College of Engineering",
      period: "2010 – 2014",
      details: "Strong foundation in data structures, algorithms, relational database architecture, and computer systems.",
      badge: "Engineering IT"
    }
  ],

  skills: {
    statisticalInference: [
      "A/B Testing & Randomization",
      "Observational Causal Inference",
      "Propensity Score Matching (PSM)",
      "Synthetic Controls & DiD",
      "Hypothesis Testing",
      "Multi-Touch Attribution",
      "Cohort & Segmentation"
    ],
    programming: [
      "Python (NumPy, SciPy, Pandas)",
      "SQL (BigQuery, SparkSQL, Teradata)",
      "R & Econometrics",
      "PySpark & Distributed Compute",
      "TypeScript & React 18",
      "Three.js & WebGL",
      "Unix Shell & Bash"
    ],
    platformsAndCloud: [
      "Google Cloud Platform (BigQuery, Cloud Run, GCE)",
      "Snowflake",
      "Azure Databricks & ADF",
      "Hadoop & Hive",
      "PostgreSQL",
      "Docker & Containers",
      "Caddy & Reverse Proxies"
    ],
    visualizationAndBi: [
      "Looker & LookML",
      "Tableau",
      "Power BI",
      "Tellius",
      "D3.js / Canvas Charting"
    ],
    aiAndAutomation: [
      "Gen AI Agentic Workflows",
      "LLM Guardrails & Governance",
      "Prompt Optimization",
      "MLOps Maturity Architecture",
      "Predictive Propensity Modeling"
    ]
  },

  witticisms: [
    {
      quote: "If an experiment doesn't move a North Star metric, it wasn't a growth strategy — it was just an expensive team meeting.",
      author: "Kash on Causal Rigor"
    },
    {
      quote: "Correlation is not causation. But with a good slide deck, it sure makes executives confident.",
      author: "Kash on Product Analytics"
    },
    {
      quote: "Why write a static resume when you can build a 4-chapter 3D sniper game in Three.js and host it on your own GCP VM?",
      author: "Kash on Side Projects"
    },
    {
      quote: "Cutting a 5-day reporting cycle to 4 hours with AI isn't laziness. It is an aggressive act of self-care.",
      author: "Kash on Workflow Automation"
    }
  ]
};
