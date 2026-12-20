import { useState } from "react";
import WorldSwitch from "../components/WorldSwitch";
import { githubStats } from "../data/githubProjects";
import { pairs, tradingCertificates } from "../data/trading";
import { StrategySections, DevelopmentSection } from "./StrategySections";
import SmartMoneyVisualizer from "./SmartMoneyVisualizer";
import WorkSection from "./WorkSection";
import Credentials from "./Credentials";
import Playbook from "./Playbook";
import ExternalArrow from "./ExternalArrow";

const EMAIL = "bunkheangheng99@gmail.com";
const fundedCert = tradingCertificates[0];

const navLinks = [
  ["Approach", "approach"],
  ["Strategies", "strategies"],
  ["Development", "development"],
  ["Work", "work"],
  ["Credentials", "credentials"],
  ["Playbook", "playbook"],
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <header className="trade-header">
      <a className="trade-brand" href="#trading-home" aria-label="Ben10-Fx trading portfolio home">
        <span className="trade-brand-symbol" aria-hidden="true">↗</span>
        <span>BEN10<span className="brand-divider"> / </span>FX<small>BUN KHEANG HENG</small></span>
      </a>
      <button className="trade-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="trading-nav" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "Close −" : "Explore +"}
      </button>
      <nav className={`trade-nav ${menuOpen ? "is-open" : ""}`} id="trading-nav" aria-label="Trading navigation">
        {navLinks.map(([label, id]) => <a key={id} href={`#${id}`} onClick={close}>{label}</a>)}
        <a className="trade-nav-contact" href="#trading-contact" onClick={close}>Let’s connect <ExternalArrow /></a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="trade-hero trade-section" id="trading-home" aria-labelledby="trading-hero-title">
      <div className="trade-hero-copy">
        <p className="trade-eyebrow"><span className="trade-dot" /> THE OTHER SIDE OF BUN KHEANG HENG</p>
        <h1 id="trading-hero-title">Trade<br />the <span>plan.</span></h1>
        <p className="trade-hero-lead">Trader & strategy developer.<br />EA, indicator & tool developer.</p>
        <p className="trade-hero-intro">I trade, develop strategies, and build Expert Advisors, custom indicators, and trading tools. My work connects price-action frameworks, systematic rules, and code.</p>
        <div className="trade-hero-actions">
          <a className="trade-button" href="#work">Explore my trading work <ExternalArrow /></a>
          <a className="trade-secondary-link" href="#strategies">Explore my strategies <span aria-hidden="true">↓</span></a>
        </div>
        <div className="trade-hero-signature">
          <span aria-hidden="true">BKH.</span>
          <p>Bun Kheang Heng<small>EA, indicator & strategy developer · Phnom Penh, KH</small></p>
        </div>
      </div>

      <div className="trade-hero-chart">
        <figure className="trade-trader-card trade-trader-card-hero">
          <div className="trader-card-topbar">
            <span className="trader-status-pill"><span className="trader-live-dot" aria-hidden="true" />ACTIVE TRADER & EA DEVELOPER</span>
            <span className="trader-id-tag">BEN10_FX // KH</span>
          </div>
          <div className="trade-trader-photo">
            <img src="/images/me.png" alt="Bun Kheang Heng — Trader & Strategy Developer" width="1024" height="1536" fetchPriority="high" />
            <a className="hero-proof" href="#credentials">
              <img src={fundedCert.preview} alt="" width="880" height="1100" />
              <span className="hero-proof-copy">
                <span className="hero-proof-label">✓ FUNDED TRADER</span>
                <strong>{fundedCert.issuer}</strong>
                <small>Certified · {fundedCert.date}</small>
              </span>
              <span className="hero-proof-arrow" aria-hidden="true">↓</span>
            </a>
          </div>
          <figcaption>
            <div className="figcaption-main">
              <span className="trade-eyebrow">TRADER & STRATEGY DEVELOPER</span>
              <strong>Bun Kheang Heng</strong>
              <span className="trade-trader-location">EA, Indicator & Strategy Architect · Phnom Penh, Cambodia</span>
            </div>
            <div className="trader-card-badges"><span>MQL5</span><span>PYTHON</span><span>PRICE ACTION</span></div>
            <span className="trade-trader-mark" aria-hidden="true">↗</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function MarketStrip() {
  return (
    <div className="trade-market-strip" aria-label="Markets I follow">
      <span className="market-strip-label">ON MY RADAR</span>
      {pairs.map(([mark, symbol, name]) => (
        <span className="trade-market" key={symbol}>
          <span className="trade-market-mark" aria-hidden="true">{mark}</span>
          <strong>{symbol}</strong>
          <small>{name}</small>
        </span>
      ))}
    </div>
  );
}

function Approach() {
  return (
    <section className="trade-section trade-approach" id="approach" aria-labelledby="approach-title">
      <div className="trade-section-heading">
        <div>
          <p className="trade-eyebrow">01 / THE APPROACH</p>
          <h2 id="approach-title">Structure.<br />Patience. <span>Discipline.</span></h2>
        </div>
        <p>I trade with a plan. My process starts with<br className="desktop-break" /> context, a point of interest, and respect for risk.</p>
      </div>
      <div className="approach-grid">
        <article><span className="approach-step">01 — OBSERVE</span><span className="approach-icon" aria-hidden="true">⌁</span><h3>Read the structure.</h3><p>Study the context: swing points, breaks of structure, and where liquidity might be resting.</p><span className="approach-tags">BOS / CHoCH / LIQUIDITY</span></article>
        <article><span className="approach-step">02 — WAIT</span><span className="approach-icon" aria-hidden="true">⊕</span><h3>Have a point of interest.</h3><p>My playbook brings together order blocks, fair value gaps, and liquidity sweeps.</p><span className="approach-tags">POI / OB / FVG</span></article>
        <article><span className="approach-step">03 — RESPECT RISK</span><span className="approach-icon" aria-hidden="true">▱</span><h3>Risk comes before size.</h3><p>A defined plan is the foundation. I bring the same deliberate thinking to my research and trading tools.</p><span className="approach-tags">PLAN / PROCESS / DISCIPLINE</span></article>
      </div>
      <SmartMoneyVisualizer />
    </section>
  );
}

function Manifesto() {
  return (
    <section className="trade-manifesto trade-section" id="mindset" aria-labelledby="manifesto-title">
      <span className="manifesto-mark" aria-hidden="true">↗</span>
      <p className="trade-eyebrow">THE MINDSET</p>
      <h2 id="manifesto-title">Stay curious.<br />Keep a plan.<br /><span>Respect the risk.</span></h2>
      <p>From XAUUSD to quantitative experiments,<br />the process is the thread that connects it all.</p>
      <span className="manifesto-signature">BUN KHEANG HENG / BEN10-FX</span>
    </section>
  );
}

function Contact() {
  return (
    <section className="trade-section trade-contact" id="trading-contact" aria-labelledby="trading-contact-title">
      <div>
        <p className="trade-eyebrow">07 / LET’S CONNECT</p>
        <h2 id="trading-contact-title">Have a trading idea?<br />Let’s <span>build it.</span></h2>
        <p>Expert Advisors, custom indicators, and trading strategies.</p>
        <a className="trade-button" href={`mailto:${EMAIL}`}>Get in touch <ExternalArrow /></a>
        <a className="trade-contact-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>
      <a className="software-return" href="/">
        <span className="return-label">THERE’S ANOTHER WORLD</span>
        <span className="return-art" aria-hidden="true">&lt;/&gt;<span>✳</span></span>
        <h3>Meet the<br />software engineer.</h3>
        <p>AI, full-stack products, cybersecurity.<br />A completely different side of me.</p>
        <span className="return-bottom">Back to my software portfolio <ExternalArrow /></span>
      </a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="trade-footer">
      <div className="trade-footer-top">
        <a className="trade-brand" href="#trading-home">BEN10<span className="brand-divider"> / </span>FX</a>
        <p>Two worlds. One curious mind.<br />Phnom Penh, Cambodia.</p>
        <div>
          <a href="/">Software world <ExternalArrow /></a>
          <a href="/resume/">Resume <ExternalArrow /></a>
          <a href={githubStats.profile} target="_blank" rel="noreferrer">GitHub <ExternalArrow /></a>
          <a href={`mailto:${EMAIL}`}>Email <ExternalArrow /></a>
        </div>
      </div>
      <div className="trade-footer-bottom">
        <span>© {new Date().getFullYear()} Bun Kheang Heng</span>
        <span>Trading · EA development · Indicators · Strategy development</span>
        <a href="#trading-home">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default function TradingPortfolio() {
  return (
    <div className="trading-site">
      <a className="trade-skip-link" href="#trading-main">Skip to content</a>
      <WorldSwitch world="trading" />
      <Header />
      <main id="trading-main">
        <Hero />
        <MarketStrip />
        <Approach />
        <StrategySections />
        <DevelopmentSection />
        <WorkSection />
        <Credentials />
        <Playbook />
        <Manifesto />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
