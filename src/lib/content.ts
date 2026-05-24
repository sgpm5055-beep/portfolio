// Single source of truth for all portfolio copy and metrics.
// All metrics sourced verbatim from SG_CV_Strategic.docx — do not embellish.

export const profile = {
  name: "Shekhar Gupta",
  title: "Senior Product Leader",
  tagline: "Building AI-native systems that ship weekly.",
  location: "Gurugram, India",
  email: "sg.pm5055@gmail.com",
  linkedin: "https://linkedin.com/in/shekhar-pm5055",
  linkedinHandle: "linkedin.com/in/shekhar-pm5055",
  cvUrl: "/cv/SG_CV_Strategic.pdf",
  summary:
    "6+ years leading product strategy, roadmap, and delivery across AI-native systems and SaaS platforms. Production voice agents, CRM platforms, and real-time intelligence engines — each driven by a clear strategic bet on where the highest-leverage opportunity existed.",
} as const;

export const strategicBets = [
  {
    id: "bet-1",
    label: "Bet 01",
    title: "AI over headcount.",
    body: "Modelled that outbound CAC and CM2 margins wouldn't hold as the team scaled. Bet on a multilingual AI voice agent instead of more SDRs.",
    proof: "2.6× revenue at 25% of the headcount.",
  },
  {
    id: "bet-2",
    label: "Bet 02",
    title: "Build over buy.",
    body: "The incumbent CRM's lack of AI and customizability was the binding constraint on conversion velocity. Built FulCrm + SuperConnect for full data ownership and AI-native workflows.",
    proof: "Dropout 20.33% → 9.82%.",
  },
  {
    id: "bet-3",
    label: "Bet 03",
    title: "Close the loop, in real time.",
    body: "Managers had only post-mortem reviews of call quality. Built an intelligence platform scoring 100% of calls in real time, with diarization and hot-lead identification.",
    proof: "3% of leads → 38% of conversions.",
  },
] as const;

export type Metric = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  sub?: string;
};

export type CaseStudyContent = {
  id: string;
  index: string;
  name: string;
  org: string;
  dates: string;
  oneLiner: string;
  bet: string;
  constraint: string;
  build: string[];
  metrics: Metric[];
  demoCaption: string;
};

export const caseStudies: CaseStudyContent[] = [
  {
    id: "hv-bot",
    index: "01",
    name: "HV Bot",
    org: "Hero Group · AI Voice Agent",
    dates: "Nov 2024 – Present",
    oneLiner: "A multilingual AI voice agent that replaced SDR scaling.",
    bet: "Outbound economics wouldn't scale linearly — so we bet AI-first over headcount.",
    constraint:
      "Hiring more SDRs would have blown CAC and pushed CM2 margins underwater. The team needed a way to multiply outbound capacity without multiplying cost.",
    build: [
      "Dual-bot architecture: a 'filler' LLM masks latency while the 'thinking' LLM reasons",
      "22 languages, sub-1 second response latency",
      "Memory graph for contextual reasoning across the call",
      "Fallback LLM chains for reliability under model failure",
    ],
    metrics: [
      { value: 1.8, suffix: "×", decimals: 1, label: "Conversion lift" },
      { value: 2.6, suffix: "×", decimals: 1, label: "Revenue increase" },
      { value: 25, suffix: "%", label: "Of original headcount" },
      { value: 22, label: "Languages supported" },
    ],
    demoCaption: "Live simulation of the dual-bot latency-masking architecture.",
  },
  {
    id: "superconnect",
    index: "02",
    name: "SuperConnect + HiPrLAP",
    org: "Hero Group · AI-native CRM",
    dates: "Nov 2024 – Present",
    oneLiner: "Built the CRM after deciding the incumbent was the bottleneck.",
    bet: "Full data ownership and AI-native workflows would unlock feature velocity the incumbent couldn't match.",
    constraint:
      "The existing CRM had no AI and no customizability — every workflow change took weeks and conversion was leaking at lead allocation.",
    build: [
      "AI-native CRM on Supabase + SuiteCRM serving 500+ users",
      "Lead scoring, auto-dialer, real-time pitch assist, integrated telephony",
      "HiPrLAP lead allocation engine for instant routing",
      "Background call sync pipeline rebuilt end-to-end",
    ],
    metrics: [
      { value: 9.82, suffix: "%", decimals: 2, label: "Dropout", sub: "from 20.33%" },
      { value: 42, suffix: "%", label: "Same-day counseling lift" },
      { value: 4.5, suffix: " min", decimals: 1, label: "Call sync", sub: "from 22 min" },
      { value: 97, suffix: "%", label: "Recording coverage", sub: "from 60%" },
    ],
    demoCaption:
      "Drag the allocation latency slider to see what HiPrLAP unlocked.",
  },
  {
    id: "findmycollege",
    index: "03",
    name: "FindMyCollege",
    org: "Hero Group · Discovery Platform",
    dates: "Nov 2024 – Present",
    oneLiner: "Migrated discovery from MongoDB to Neo4j for graph-based personalization.",
    bet: "Personalization at 10,900+ colleges needed graph traversal, not document lookups.",
    constraint:
      "MongoDB couldn't express the relational personalization students actually needed — region, ranking, course overlap, prior intent — without expensive joins.",
    build: [
      "Migrated 10,900+ colleges from MongoDB to Neo4j",
      "Deployed in-house LLM for content generation at scale",
      "Programmatic SEO engine across the long tail",
      "Graph-based personalization across courses, regions, intent",
    ],
    metrics: [
      { value: 20, suffix: "%+", label: "High-intent lead lift" },
      { value: 1, prefix: "#", label: "Branded search rank" },
      { value: 10900, suffix: "+", label: "Colleges in production" },
    ],
    demoCaption: "Hover any node to see graph-based personalization in action.",
  },
  {
    id: "insightarc",
    index: "04",
    name: "InsightARC",
    org: "Hero Group · Call Intelligence",
    dates: "Nov 2024 – Present",
    oneLiner:
      "Real-time call scoring that turned 3% of leads into 38% of conversions.",
    bet: "Closing the feedback loop between call quality and conversion outcomes — in real time, not post-mortem.",
    constraint:
      "Managers only had post-mortem reviews. There was no real-time signal on which calls were going well, which leads were hot, or which agents needed coaching now.",
    build: [
      "100% of calls scored automatically with AI",
      "Diarization across Hindi, English, and Hinglish",
      "Hot lead identification driving real-time prioritization",
      "V2: AI training engine + 26-parameter conversion signal model",
    ],
    metrics: [
      { value: 38, suffix: "%", label: "Of conversions from 3% Hot leads" },
      { value: 12, suffix: "×", label: "Purchase likelihood" },
      { value: 70, suffix: "%", label: "Intelligence cost reduction" },
      { value: 26, label: "Conversion signal parameters" },
    ],
    demoCaption:
      "Live transcript scoring against the 26-parameter signal model.",
  },
];

export const timeline = [
  {
    org: "Hero Group",
    role: "Product Manager — AI Sales Technology & Platform",
    dates: "Nov 2024 – Present",
    impact:
      "Owns strategy, roadmap, and delivery across 6 AI-native product lines. Weekly release cadence.",
  },
  {
    org: "upGrad",
    role: "Manager, Product — Doctorate Vertical",
    dates: "Aug 2023 – Nov 2024",
    impact:
      "Established funnel governance, led 7 growth associates, delivered 11% business growth.",
  },
  {
    org: "TimesPro (Times of India Group)",
    role: "Manager, Employability Programs",
    dates: "Jul 2021 – Jun 2023",
    impact:
      "Scaled revenue ₹30L → ₹4Cr/month (16.8% MoM). Built reusable experimentation playbook.",
  },
  {
    org: "Unacademy",
    role: "Associate Program Manager",
    dates: "Jun 2019 – Jun 2021",
    impact:
      "Launched Unacademy X zero → $100K quarterly (70% QoQ). 23% CAC reduction.",
  },
] as const;

export const coreCompetencies = [
  {
    label: "AI & Systems",
    items: [
      "Conversational AI",
      "Voice agents",
      "Prompt engineering",
      "Eval pipeline design",
      "RAG pipelines",
      "Memory graphs",
      "Fallback LLM architecture",
      "Agentic workflows",
    ],
  },
  {
    label: "Data & Analytics",
    items: [
      "SQL (advanced)",
      "PostHog",
      "Mixpanel",
      "Tableau",
      "Funnel instrumentation",
      "Cohort analysis",
      "A/B testing",
      "Leading-indicator frameworks",
    ],
  },
  {
    label: "Product",
    items: [
      "Product strategy",
      "Roadmap governance",
      "Prioritization frameworks",
      "Trade-off decisions",
      "PRD & spec writing",
      "User research",
      "Phased rollouts",
      "Cross-functional leadership",
    ],
  },
  {
    label: "Technical",
    items: [
      "Python",
      "JavaScript",
      "Supabase",
      "SuiteCRM",
      "Neo4j",
      "GraphQL",
      "AWS Lambda",
      "Redis",
    ],
  },
] as const;
