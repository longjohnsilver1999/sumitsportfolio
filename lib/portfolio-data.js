// This is the only file you need to edit to personalise the website.
// Keep every claim accurate and replace the portfolio-case-study copy with
// your real projects, employers, qualifications and measurable outcomes.

export const portfolio = {
  name: "Sumit Katyal",
  initials: "SK",
  role: "Backend & Full Stack Developer",
  location: "India",
  linkedin: "https://www.linkedin.com/in/sumit-k-ab8664167/",
  email: "",
  resumeUrl: "",
  availability: "Available for challenging, uncontrolled environments",
  headline: "I build robust backend systems and data-driven platforms for finance and market research. Current PGDM student actively seeking placement opportunities.",
  introduction:
    "I am a developer with a deep interest in market research analytics and finance. I thrive in unstructured environments and build modular, scalable systems. Currently pursuing CFA L1 and my 2nd year PGDM at FORE School of Management, I am looking for roles where I can leverage my technical and financial acumen to drive business impact.",
  proofPoints: [
    { value: "01", label: "Full Stack & Backend" },
    { value: "02", label: "Quantitative Finance" },
    { value: "03", label: "Market Research" },
  ],
  focusAreas: [
    {
      title: "Backend Architecture",
      description:
        "Building modular monoliths and scalable microservices using Next.js, FastAPI, and robust databases like PostgreSQL.",
      icon: "shield",
    },
    {
      title: "Algorithmic Trading & Quant",
      description:
        "Developing platforms for quantitative finance, sentiment-adjusted models, and algo-trading applications.",
      icon: "trend",
    },
    {
      title: "Market Intelligence",
      description:
        "Creating dashboards and data pipelines that provide actionable insights into markets like the automotive industry.",
      icon: "dashboard",
    },
  ],
  skillGroups: [
    {
      label: "Engineering",
      skills: ["Backend Development", "Full Stack", "Next.js", "FastAPI", "PostgreSQL", "System Design"],
    },
    {
      label: "Finance & Analytics",
      skills: ["Market Research", "Quantitative Finance", "Algo Trading", "CFA Level 1 Candidate"],
    },
    {
      label: "Working style",
      skills: ["Uncontrolled Environments", "Autonomous Problem Solving", "Process Improvement", "End-to-End Ownership"],
    },
  ],
  projects: [
    {
      id: "algop",
      category: "Finance",
      number: "01",
      title: "Algop",
      subtitle: "Algo Trading Platform",
      summary:
        "An AI Studio application designed to facilitate algorithmic trading. Enables users to deploy intelligent trading strategies locally.",
      question: "How can AI enhance systematic trading decisions?",
      deliverables: ["AI Studio Integration", "Local Execution Environment", "Trading Logic"],
      tools: ["Node.js", "Gemini API", "Algorithmic Trading"],
      accent: "signal",
      image: "/project-algop.svg",
    },
    {
      id: "omni-auto",
      category: "Market Research",
      number: "02",
      title: "OmniAuto Quant",
      subtitle: "B2B Automotive Intelligence",
      summary:
        "A portfolio-grade B2B automotive market intelligence and quantitative finance platform built as a modular monolith.",
      question: "How do we model sentiment, residuals, and hedges in the auto market?",
      deliverables: ["Next.js Dashboard", "FastAPI Quant Engine", "PostgreSQL & Celery", "Financial Modeling"],
      tools: ["Next.js", "FastAPI", "PostgreSQL", "Docker", "Python Decimal"],
      accent: "violet",
      image: "/project-omniauto.svg",
    },
    {
      id: "indian-auto",
      category: "Data Pipelines",
      number: "03",
      title: "Indian Auto Project",
      subtitle: "Market Data Platform",
      summary:
        "A focused data engineering project targeting the Indian automotive market, scraping and normalizing large datasets for analysis.",
      question: "How can we structure scattered market data into clear signals?",
      deliverables: ["Data Pipelines", "Automated Scrapers", "Normalized Database"],
      tools: ["Python", "Data Engineering", "Web Scraping"],
      accent: "amber",
      image: "/project-indianauto.svg",
    },
  ],
  approach: [
    {
      step: "01",
      title: "Understand the Market",
      description:
        "Start with deep domain research, focusing on the financial or analytical problem before writing code.",
    },
    {
      step: "02",
      title: "Architect the Backend",
      description:
        "Design modular, reliable systems that can scale and handle complex data transformations.",
    },
    {
      step: "03",
      title: "Build the Logic",
      description:
        "Implement quantitative models, data pipelines, and APIs that power the core intelligence of the platform.",
    },
    {
      step: "04",
      title: "Deliver the Interface",
      description:
        "Create full-stack dashboards that make complex backend data easy for stakeholders to understand and act upon.",
    },
  ],
};
