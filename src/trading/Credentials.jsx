import { tradingCertificates } from "../data/trading";
import ExternalArrow from "./ExternalArrow";
import "./credentials.css";

function CredentialCard({ cert }) {
  return (
    <article className="credential-card">
      <div className="credential-top"><span>{cert.mark} / {cert.kind}</span><time>{cert.date}</time></div>
      <a
        className={`credential-frame credential-frame-${cert.orientation}`}
        href={cert.file}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open the ${cert.title} certificate`}
      >
        <img src={cert.preview} alt={`${cert.title} certificate issued by ${cert.issuer}`} loading="lazy" />
      </a>
      <div className="credential-copy">
        <p className="credential-issuer">{cert.issuer}</p>
        <h3>{cert.title}</h3>
        <p className="credential-detail">{cert.detail}</p>
        <div className="trade-project-tags">{cert.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </div>
      <div className="credential-links">
        <a href={cert.file} target="_blank" rel="noreferrer">View certificate <ExternalArrow /></a>
        {cert.verifyUrl && <a href={cert.verifyUrl} target="_blank" rel="noreferrer">Verify on Coursera <ExternalArrow /></a>}
      </div>
    </article>
  );
}

export default function Credentials() {
  return (
    <section className="trade-section trade-credentials" id="credentials" aria-labelledby="credentials-title">
      <div className="trade-section-heading">
        <div>
          <p className="trade-eyebrow">05 / THE CREDENTIALS</p>
          <h2 id="credentials-title">Proof on<br />the <span>record.</span></h2>
        </div>
        <p>A funded-trader evaluation passed and the coursework behind the process.<br />Open any certificate to see the original.</p>
      </div>
      <div className="credential-grid">
        {tradingCertificates.map((cert) => <CredentialCard key={cert.title} cert={cert} />)}
      </div>
    </section>
  );
}
