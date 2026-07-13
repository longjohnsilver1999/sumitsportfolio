"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  CloseIcon,
  FocusIcon,
  LinkedinIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from "./Icons";

const navItems = [
  ["About", "about"],
  ["Work", "work"],
  ["Skills", "skills"],
  ["Approach", "approach"],
];

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function MetricLine({ label, value, change, width }) {
  return (
    <div className="metric-line">
      <div className="metric-copy">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="metric-track" aria-hidden="true">
        <span style={{ width: `${width}%` }} />
      </div>
      <small>{change}</small>
    </div>
  );
}

function HeroConsole() {
  return (
    <div className="hero-console" aria-label="Decorative analytics dashboard">
      <div className="console-topbar">
        <div>
          <span className="console-kicker">Decision intelligence</span>
          <strong>Monthly signal review</strong>
        </div>
        <span className="live-pill"><i />Live view</span>
      </div>

      <div className="console-metrics">
        <div className="console-card featured">
          <span>Performance index</span>
          <strong>84.6</strong>
          <small>Illustrative interface</small>
        </div>
        <div className="console-card">
          <span>Confidence</span>
          <strong>High</strong>
          <small>Controls passed</small>
        </div>
      </div>

      <div className="chart-panel">
        <div className="chart-heading">
          <div>
            <span>Actual vs plan</span>
            <strong>Trend direction</strong>
          </div>
          <span className="chart-period">6M</span>
        </div>
        <svg className="line-chart" viewBox="0 0 560 180" role="img" aria-label="Illustrative upward line chart">
          <defs>
            <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity=".28" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g className="chart-grid">
            <path d="M0 30h560M0 75h560M0 120h560M0 165h560" />
          </g>
          <path className="chart-area" d="M0 148 C70 142 75 110 145 118 S240 132 290 84 390 90 440 55 505 44 560 26 V180 H0Z" />
          <path className="chart-line" d="M0 148 C70 142 75 110 145 118 S240 132 290 84 390 90 440 55 505 44 560 26" />
          <g className="chart-dots">
            <circle cx="145" cy="118" r="4" />
            <circle cx="290" cy="84" r="4" />
            <circle cx="440" cy="55" r="4" />
            <circle cx="560" cy="26" r="5" />
          </g>
        </svg>
        <div className="chart-labels" aria-hidden="true">
          <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
        </div>
      </div>

      <div className="driver-panel">
        <span className="driver-title">Key drivers</span>
        <MetricLine label="Revenue momentum" value="Positive" change="Signal strengthened" width={82} />
        <MetricLine label="Cost pressure" value="Watch" change="Requires context" width={58} />
        <MetricLine label="Data quality" value="Ready" change="Checks completed" width={91} />
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, body }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {body && <p>{body}</p>}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card ${project.accent} slide-up`}>
      {project.image && (
        <div className="project-thumbnail">
          <img src={project.image} alt={project.title} loading="lazy" />
        </div>
      )}
      <div className="project-number">{project.number}</div>
      <div className="project-meta">
        <span>{project.category}</span>
        <span>{project.subtitle}</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <div className="project-question">
        <span>Decision question</span>
        <strong>{project.question}</strong>
      </div>
      <div className="project-deliverables">
        {project.deliverables.map((item) => <span key={item}>{item}</span>)}
      </div>
      <div className="project-footer">
        <div className="tool-row">
          {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
        </div>
        <span className="round-arrow"><ArrowUpRight size={17} /></span>
      </div>
    </article>
  );
}

export default function PortfolioClient({ portfolio }) {
  const [theme, setTheme] = useState("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const stored = window.localStorage.getItem("sumit-portfolio-theme");
    const preferred = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    setTheme(stored || preferred);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("sumit-portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(portfolio.projects.map((project) => project.category))],
    [portfolio.projects]
  );

  const visibleProjects = filter === "All"
    ? portfolio.projects
    : portfolio.projects.filter((project) => project.category === filter);

  const contactHref = portfolio.email
    ? `mailto:${portfolio.email}?subject=Portfolio%20enquiry%20for%20Sumit%20K.`
    : portfolio.linkedin;

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress / 100})` }} />
      <header className="site-header">
        <a className="brand" href="#top" aria-label={`${portfolio.name} home`}>
          <span className="brand-mark">{portfolio.initials}</span>
          <span className="brand-copy"><strong>{portfolio.name}</strong><small>{portfolio.role}</small></span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <button key={id} onClick={() => scrollToId(id)}>{label}</button>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <a className="header-linkedin" href={portfolio.linkedin} target="_blank" rel="noreferrer">
            <LinkedinIcon /><span>LinkedIn</span><ArrowUpRight size={15} />
          </a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu">
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navItems.map(([label, id]) => (
              <button key={id} onClick={() => { scrollToId(id); setMenuOpen(false); }}>{label}</button>
            ))}
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer">View LinkedIn <ArrowUpRight size={16} /></a>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="hero section-shell fade-in">
          <div className="hero-copy slide-up">
            <div className="status-row">
              <span className="status-dot"><i /></span>
              <span>{portfolio.availability}</span>
            </div>
            <span className="eyebrow">Finance × data × decisions</span>
            <h1>{portfolio.headline}</h1>
            <p className="hero-intro">{portfolio.introduction}</p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => scrollToId("work")}>Explore my thinking <ArrowUpRight /></button>
              <a className="text-button" href={portfolio.linkedin} target="_blank" rel="noreferrer">View professional profile <LinkedinIcon /></a>
            </div>
            <div className="proof-strip">
              {portfolio.proofPoints.map((item) => (
                <div key={item.value}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-visual slide-up">
            <div className="hero-image-container">
              <img src="/profile.jpg" alt={portfolio.name} className="hero-profile-large" onError={(e) => e.target.style.display='none'} />
              <div className="hero-image-glow"></div>
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div>
            <span>Financial analysis</span><i />
            <span>Dashboard design</span><i />
            <span>Management reporting</span><i />
            <span>Data storytelling</span><i />
            <span>Decision support</span><i />
            <span>Financial analysis</span><i />
            <span>Dashboard design</span><i />
            <span>Management reporting</span><i />
          </div>
        </div>

        <section id="about" className="section section-shell fade-in">
          <SectionHeading
            eyebrow="What I bring"
            title="Analysis that respects both the numbers and the people using them."
            body="My portfolio is designed around a simple principle: a report is valuable only when the reader can understand the signal, trust the logic and decide what to do next."
          />
          <div className="focus-grid">
            {portfolio.focusAreas.map((area, index) => (
              <article className="focus-card" key={area.title}>
                <div className="focus-icon"><FocusIcon type={area.icon} /></div>
                <span className="focus-index">0{index + 1}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="section project-section fade-in">
          <div className="section-shell">
            <div className="project-heading-row">
              <SectionHeading
                eyebrow="Selected work structure"
                title="Case studies built around decisions—not decoration."
                body="These are honest portfolio concepts, ready to be replaced with your verified project screenshots, business context and outcomes."
              />
              <div className="filters" aria-label="Filter projects">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={filter === category ? "active" : ""}
                    onClick={() => setFilter(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            <div className="project-grid">
              {visibleProjects.map((project) => <ProjectCard project={project} key={project.id} />)}
            </div>
          </div>
        </section>

        <section id="skills" className="section section-shell skills-section fade-in">
          <div className="skills-intro">
            <SectionHeading
              eyebrow="Capabilities"
              title="A practical toolkit for financial insight and clear reporting."
              body="The strongest portfolio does not list every tool. It shows how the tools support better questions, better controls and better decisions."
            />
            <div className="analyst-note">
              <span>Analyst note / 001</span>
              <p>Clarity is not a visual style. It is the result of deciding what matters, what does not, and what the audience needs next.</p>
            </div>
          </div>
          <div className="skill-groups">
            {portfolio.skillGroups.map((group, index) => (
              <article className="skill-group" key={group.label}>
                <div className="skill-group-head">
                  <span>0{index + 1}</span>
                  <h3>{group.label}</h3>
                </div>
                <div className="skill-list">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="approach" className="section approach-section fade-in">
          <div className="section-shell">
            <SectionHeading
              eyebrow="How I work"
              title="A four-step path from raw data to useful action."
              body="This process keeps analysis anchored to the business question and makes the final recommendation easier to trust."
            />
            <div className="approach-grid">
              {portfolio.approach.map((item) => (
                <article className="approach-card" key={item.step}>
                  <span>{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-shell">
          <div className="contact-card">
            <div className="contact-orbit" aria-hidden="true"><span>{portfolio.initials}</span></div>
            <div>
              <span className="eyebrow">Let’s connect</span>
              <h2>Good analysis starts with a good question.</h2>
              <p>Connect with me to discuss financial analysis, dashboards, reporting or opportunities where clear data can improve a decision.</p>
            </div>
            <a className="contact-button" href={contactHref} target={portfolio.email ? undefined : "_blank"} rel="noreferrer">
              {portfolio.email ? "Send an email" : "Connect on LinkedIn"}<ArrowUpRight />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <div className="brand footer-brand">
          <span className="brand-mark">{portfolio.initials}</span>
          <span className="brand-copy"><strong>{portfolio.name}</strong><small>{portfolio.role}</small></span>
        </div>
        <p>Designed as a decision-first portfolio for finance and analytics.</p>
        <a href={portfolio.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
      </footer>
    </>
  );
}
