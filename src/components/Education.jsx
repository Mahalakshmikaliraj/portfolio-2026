import { educationList, certificationList } from '../data/projects.js'

function Ticket({ item }) {
  return (
    <div className={`ticket tone-${item.tone}`} data-reveal="up">
      <span className="ticket-side">
        <span className="ticket-dot" aria-hidden="true" />
        {item.label}
      </span>
      <span className="ticket-name">{item.name}</span>
    </div>
  )
}

function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3h10v4.2a5 5 0 0 1-10 0V3Z" />
      <path d="M7 4.6H4v.9A3 3 0 0 0 7 8.5M17 4.6h3v.9a3 3 0 0 1-3 3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 12.2v3.6M9.2 18.6h5.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="7.6" y="18" width="8.8" height="2.6" rx="1.1" />
      <path d="m12 5 .6 1.3 1.4.2-1 .9.3 1.4-1.3-.7-1.3.7.3-1.4-1-.9 1.4-.2L12 5Z" fill="var(--accent-2)" />
    </svg>
  )
}

function SealIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="9" r="5.6" />
      <path
        d="m12 6.5.8 1.7 1.9.3-1.4 1.3.3 1.9-1.6-.9-1.6.9.3-1.9L9.3 8.5l1.9-.3.8-1.7Z"
        fill="var(--tone-ink, #111111)"
      />
      <path d="M8.6 13.7 7.2 21l4.8-2.5L16.8 21l-1.4-7.3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

function CertCard({ item, i }) {
  return (
    <div className={`cert-card tone-${item.tone}`} data-reveal="up" style={{ '--cert-i': i }}>
      <div className="cert-inner">
        <span className="cert-seal" aria-hidden="true">
          <SealIcon />
        </span>
        <span className="cert-label">
          <span className="cert-dot" aria-hidden="true" />
          {item.label}
        </span>
        <span className="cert-name display">{item.name}</span>
        <span className="cert-foot">
          <span className="cert-line" aria-hidden="true" />
          <span className="cert-stamp">Certified</span>
        </span>
      </div>
    </div>
  )
}

export default function Education() {
  return (
    <section className="section education" id="education">
      <div className="section-inner">
        <div className="section-head" data-reveal="up">
          <span className="eyebrow eyebrow-lilac">Education // 05</span>
          <h2 className="section-title">Papers &amp; proof</h2>
        </div>

        <div className="edu-grid">
          <div className="edu-col">
            <h3>Education</h3>
            <div className="ticket-grid">
              {educationList.map((item) => (
                <Ticket key={item.name} item={item} />
              ))}
            </div>
          </div>
          <div className="edu-col">
            <h3>
              Certifications
              <span className="trophy" aria-hidden="true">
                <TrophyIcon />
              </span>
            </h3>
            <div className="cert-grid">
              {certificationList.map((item, i) => (
                <CertCard key={item.name} item={item} i={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
