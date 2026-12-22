import MeshCanvas from './MeshCanvas.jsx'

function Marquee() {
  const items = ['Data Analytics', 'AI & RPA Automation', 'UI/UX & Creative Design']
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1, 2].map((copy) => (
          <span key={copy} className="marquee-group">
            {items.map((item) => (
              <span key={item} className="marquee-item">
                {item} <b>✦</b>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid-bg" aria-hidden="true" />
      <MeshCanvas />
      <div className="hero-art hero-art-a" aria-hidden="true">
        <svg viewBox="0 0 400 300">
          <rect x="20" y="20" width="360" height="260" rx="16" />
          <line x1="20" y1="80" x2="380" y2="80" />
          <circle cx="48" cy="50" r="5" />
          <circle cx="68" cy="50" r="5" />
          <circle cx="88" cy="50" r="5" />
          <rect x="48" y="110" width="90" height="130" rx="8" />
          <rect x="158" y="140" width="90" height="100" rx="8" />
          <rect x="268" y="100" width="90" height="140" rx="8" />
          <line x1="270" y1="200" x2="290" y2="160" />
          <line x1="290" y1="160" x2="305" y2="150" />
          <line x1="305" y1="150" x2="325" y2="120" />
        </svg>
      </div>
      <div className="hero-art hero-art-b" aria-hidden="true">
        <svg viewBox="0 0 300 300">
          <rect x="20" y="30" width="140" height="70" rx="12" />
          <rect x="140" y="170" width="140" height="70" rx="12" />
          <path d="M160 65 H 230 Q 250 65 250 90 V 150 Q 250 170 220 170" />
          <circle cx="85" cy="135" r="8" />
          <path d="M85 143 V 270" />
        </svg>
      </div>
      <div className="hero-inner">
        <div className="hero-top">
          <span className="eyebrow eyebrow-lime">Portfolio — 2026</span>
        </div>

        <p className="hero-name-big display">
          Mahalakshmi K<span className="logo-dot" aria-hidden="true">.</span>
        </p>

        <h1 className="hero-title display" aria-label="Turning Data into Insights, Ideas into Design, and Processes into Automation.">
          <span className="hero-line">
            <span className="hero-line-inner" style={{ animationDelay: '0.05s' }}>
              Turning <span className="txt-outline">Data</span>
            </span>
          </span>
          <span className="hero-line">
            <span className="hero-line-inner" style={{ animationDelay: '0.16s' }}>
              Into <span className="hl hl-orange">Insights</span>,
            </span>
          </span>
          <span className="hero-line">
            <span className="hero-line-inner" style={{ animationDelay: '0.27s' }}>
              Ideas Into <span className="hl hl-lilac">Design</span>,
            </span>
          </span>
          <span className="hero-line">
            <span className="hero-line-inner" style={{ animationDelay: '0.38s' }}>
              And Processes
            </span>
          </span>
          <span className="hero-line">
            <span className="hero-line-inner" style={{ animationDelay: '0.49s' }}>
              Into <span className="hl hl-cobalt">Automation</span>.
            </span>
          </span>
        </h1>

        <div className="hero-chips hero-chips-inline" aria-hidden="true">
          <span className="chip-sticker chip-a">Data Analytics</span>
          <span className="chip-sticker chip-b">AI &amp; RPA</span>
          <span className="chip-sticker chip-c">UI/UX &amp; Design</span>
        </div>

        <div className="hero-float" aria-hidden="true">
          <span className="float-chip chip-a">Data Analytics</span>
          <span className="float-chip chip-b">AI &amp; RPA Automation</span>
          <span className="float-chip chip-c">UI/UX &amp; Creative Design</span>
        </div>

        <div className="hero-bottom">
          <div className="hero-id">
            <p className="hero-role">Multidisciplinary Professional — Analytics, Automation &amp; Design.</p>
            <p className="hero-status">
              <span className="status-dot" aria-hidden="true" />
              Currently AI Developer at Catnip Infotech · Open to Data Analytics roles
            </p>
          </div>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#work">
              See the work <span aria-hidden="true">↓</span>
            </a>
            <a className="btn btn-ghost" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
      </div>
      <Marquee />
    </section>
  )
}
