import { useState } from "react";
import { plays } from "../data/trading";

const conceptGroups = {
  "All concepts": null,
  Structure: ["BOS", "CHoCH"],
  Liquidity: ["Sweep", "EQH", "EQL", "Inducement"],
  Zones: ["FVG", "OB", "POI", "Breaker", "Premium", "Discount", "Mitigation", "Imbalance"],
};

export default function Playbook() {
  const [group, setGroup] = useState("All concepts");
  const [query, setQuery] = useState("");
  const concepts = plays.filter(([code, definition]) =>
    (!conceptGroups[group] || conceptGroups[group].includes(code)) &&
    `${code} ${definition}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <section className="trade-section trade-playbook" id="playbook" aria-labelledby="playbook-title">
      <div className="trade-section-heading">
        <div>
          <p className="trade-eyebrow">06 / THE PLAYBOOK</p>
          <h2 id="playbook-title">Understand the<br />language of price.</h2>
        </div>
        <p>The concepts behind my approach.<br />One reference, always a student.</p>
      </div>
      <div className="playbook-toolbar">
        <div className="concept-filters" aria-label="Filter playbook concepts">
          {Object.keys(conceptGroups).map((label) => (
            <button type="button" key={label} aria-pressed={group === label} onClick={() => setGroup(label)}>{label}</button>
          ))}
        </div>
        <label className="concept-search">
          <span aria-hidden="true">⌕</span>
          <span className="trade-sr-only">Search playbook concepts</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a concept…" />
        </label>
      </div>
      <div className="concept-results" role="status">{concepts.length} {concepts.length === 1 ? "concept" : "concepts"}</div>
      <div className="concept-grid">
        {concepts.map(([code, definition], index) => (
          <details className="concept" key={code}>
            <summary>
              <span className="concept-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{code}</h3>
              <span className="concept-plus" aria-hidden="true">+</span>
            </summary>
            <p>{definition}</p>
          </details>
        ))}
      </div>
      {concepts.length === 0 && (
        <div className="concept-empty">
          <p>No concepts match “{query}” in {group.toLowerCase()}.</p>
          <button type="button" onClick={() => { setQuery(""); setGroup("All concepts"); }}>Clear filters <span aria-hidden="true">↗</span></button>
        </div>
      )}
    </section>
  );
}
