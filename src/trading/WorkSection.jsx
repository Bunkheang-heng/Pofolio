import { useRef, useState } from "react";
import { githubStats, moreProjects } from "../data/githubProjects";
import { tradingSites } from "../data/trading";
import ExternalArrow from "./ExternalArrow";
import "./work.css";

const tradingProjects = moreProjects.filter((project) => project.tag === "Fx");

const projectNotes = {
  "SuperFx Agent": { category: "AI & analysis", mark: "01", title: "Research before execution.", tags: ["Multi-agent", "Forex", "MT5"] },
  "Ben10-Fx": { category: "The trading vault", mark: "02", title: "A home for the trading work.", tags: ["Expert advisors", "Books", "Tickets"] },
  turtle_quant: { category: "Quantitative experiments", mark: "03", title: "Turn an idea into a rule.", tags: ["Research", "Rules", "Backtesting"] },
  "Trading Club": { category: "Learning & community", mark: "04", title: "Make the thinking shareable.", tags: ["AUPP", "Playbook", "Risk"] },
};

const tabs = [
  { id: "sites", label: "Live sites", count: tradingSites.length },
  { id: "code", label: "Code", count: tradingProjects.length },
];

function ProjectGraphic({ mark }) {
  if (mark === "01") {
    return (
      <>
        <span className="agent-node node-a">CONTEXT</span>
        <span className="agent-node node-b">RESEARCH</span>
        <span className="agent-node node-c">ANALYSIS</span>
        <span className="agent-connection" />
      </>
    );
  }
  if (mark === "02") {
    return (
      <>
        <span className="vault-outline" />
        <span className="vault-symbol">FX</span>
        <span className="vault-code">BOOKS / EAs / TICKETS</span>
      </>
    );
  }
  if (mark === "03") {
    return (
      <>
        <span className="quant-formula">idea <span>→</span> rule</span>
        <span className="quant-bars">▁ ▃ ▂ ▅ ▃ ▆ ▄ █</span>
      </>
    );
  }
  return (
    <>
      <span className="club-page page-back" />
      <span className="club-page page-front">POI<br /><span>FVG / RISK</span></span>
    </>
  );
}

function TradingProject({ project }) {
  const note = projectNotes[project.name];
  return (
    <a className={`trade-project trade-project-${note.mark}`} href={project.url} target="_blank" rel="noreferrer">
      <div className="trade-project-top"><span>{note.mark} / {note.category}</span><ExternalArrow /></div>
      <div className="trade-project-graphic" aria-hidden="true"><ProjectGraphic mark={note.mark} /></div>
      <div className="trade-project-copy">
        <p>{note.title}</p>
        <h3>{project.name}</h3>
        <p className="trade-project-detail">{project.detail}</p>
        <div className="trade-project-tags">{note.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </div>
      <div className="trade-project-bottom">Explore repository <ExternalArrow /></div>
    </a>
  );
}

function SitePreview({ site }) {
  if (site.image) {
    return <img src={site.image} alt={`${site.name} website preview`} loading="lazy" width="1200" height="750" />;
  }
  return (
    <div className="site-mock" aria-hidden="true">
      <span className="site-mock-brand">{site.name.toUpperCase()} <small>ACADEMY</small></span>
      <span className="site-mock-title">Video lessons for serious learners.</span>
      <div className="site-mock-modules">
        {site.modules.map((module, index) => (
          <span key={module}><b>{String(index + 1).padStart(2, "0")}</b>{module}<i>▶</i></span>
        ))}
      </div>
    </div>
  );
}

function SiteCard({ site }) {
  return (
    <a className="site-card" href={site.url} target="_blank" rel="noreferrer">
      <div className="site-browser">
        <div className="site-browser-bar">
          <span className="site-browser-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="site-browser-url">{site.domain}</span>
        </div>
        <div className="site-browser-view"><SitePreview site={site} /></div>
      </div>
      <div className="site-copy">
        <div className="site-meta">
          <span>{site.mark} / {site.kind}</span>
          <span className="site-live"><span className="trader-live-dot" aria-hidden="true" />LIVE</span>
        </div>
        <h3>{site.name}</h3>
        <p className="site-title">{site.title}</p>
        <p className="site-detail">{site.detail}</p>
        <div className="trade-project-tags">{site.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </div>
      <div className="site-bottom">Visit {site.domain.split("/")[0]} <ExternalArrow /></div>
    </a>
  );
}

export default function WorkSection() {
  const [active, setActive] = useState("sites");
  const tabRefs = useRef({});

  function onTabKeyDown(event) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const index = tabs.findIndex((tab) => tab.id === active);
    const next = tabs[(index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
    setActive(next.id);
    tabRefs.current[next.id]?.focus();
  }

  return (
    <section className="trade-section trade-projects-section trade-work" id="work" aria-labelledby="work-title">
      <div className="trade-section-heading">
        <div>
          <p className="trade-eyebrow">04 / THE WORK</p>
          <h2 id="work-title">Where code<br />meets the <span>markets.</span></h2>
        </div>
        <p>Live products I designed and built for traders,<br />and the code behind my research and tools.</p>
      </div>

      <div className="work-toolbar">
        <div className="work-tabs" role="tablist" aria-label="Trading work">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              ref={(node) => { tabRefs.current[tab.id] = node; }}
              type="button"
              role="tab"
              id={`work-tab-${tab.id}`}
              aria-selected={active === tab.id}
              aria-controls={`work-panel-${tab.id}`}
              tabIndex={active === tab.id ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={onTabKeyDown}
            >
              {tab.label} <span>{String(tab.count).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
        <a className="trade-secondary-link" href={githubStats.profile} target="_blank" rel="noreferrer">All code on GitHub <ExternalArrow /></a>
      </div>

      <div className="site-grid" role="tabpanel" id="work-panel-sites" aria-labelledby="work-tab-sites" hidden={active !== "sites"}>
        {tradingSites.map((site) => <SiteCard key={site.name} site={site} />)}
      </div>
      <div className="trade-project-grid" role="tabpanel" id="work-panel-code" aria-labelledby="work-tab-code" hidden={active !== "code"}>
        {tradingProjects.map((project) => <TradingProject key={project.name} project={project} />)}
      </div>
    </section>
  );
}
