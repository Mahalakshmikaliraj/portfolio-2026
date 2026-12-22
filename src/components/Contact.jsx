import { useEffect, useRef, useState } from 'react'

const EMAIL = 'mahalakshmikaliraj6@gmail.com'

const cards = [
  {
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/mahalakshmi-k',
    href: 'https://linkedin.com/in/mahalakshmi-k',
    external: true,
  },
  {
    label: 'Behance',
    value: 'behance.net/mahasri1',
    href: 'https://behance.net/mahasri1',
    external: true,
  },
]

function Postmark() {
  return (
    <svg className="postmark" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <path id="pm-ring" d="M60 14a46 46 0 1 1 0 92a46 46 0 1 1 0-92" />
      </defs>
      <circle className="pm-ring-line" cx="60" cy="60" r="58" />
      <circle className="pm-ring-line" cx="60" cy="60" r="30" />
      <text className="pm-text">
        <textPath href="#pm-ring" startOffset="0">
          MAHALAKSHMI K · PORTFOLIO 2026 · OPEN TO WORK ·
        </textPath>
      </text>
      <text className="pm-core" x="60" y="64" textAnchor="middle">
        2026
      </text>
    </svg>
  )
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (e) {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(ta)
      return ok
    } catch (e2) {
      return false
    }
  }
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const copyEmail = async () => {
    const ok = await copyToClipboard(EMAIL)
    if (!ok) return
    setCopied(true)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopied(false), 1600)
  }

  return (
    <section className="section contact" id="contact">
      <div className="section-inner">
        <span className="eyebrow eyebrow-orange" data-reveal="up">
          Contact // 06
        </span>
        <h2 className="display contact-title" data-reveal="up">
          Let&apos;s make
          <br />
          something useful<span className="star">.</span>
        </h2>
        <p className="contact-note" data-reveal="up">
          Open to Data Analytics roles. Currently an AI Developer at Catnip Infotech.
        </p>

        <div className="postcard" data-reveal="up">
          <div className="postcard-head">
            <span className="postcard-kicker">Postcard — drop me a line</span>
            <span className="postcard-stamp" aria-hidden="true">
              <span className="stamp-inner">
                <span className="stamp-mark display">
                  M<span className="stamp-dot">.</span>
                </span>
                <span className="stamp-year">2026</span>
              </span>
              <Postmark />
            </span>
          </div>

          <a className="postcard-mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>

          <div className="postcard-actions">
            <button type="button" className={`postcard-copy${copied ? ' is-done' : ''}`} onClick={copyEmail}>
              {copied ? 'Copied ✓' : 'Copy email'}
            </button>
            <span className="postcard-hint">or tap the address to open your mail app</span>
          </div>

          <div className="postcard-foot">
            <span>To: recruiters &amp; teams</span>
            <span>From: Mahalakshmi K</span>
          </div>
        </div>

        <div className="contact-cards">
          {cards.map((c) => (
            <a
              key={c.label}
              className="contact-card"
              href={c.href}
              {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              data-reveal="up"
            >
              <span className="contact-card-label">{c.label}</span>
              <span className="contact-card-value">{c.value}</span>
              <span className="contact-card-arrow" aria-hidden="true">
                {c.external ? '↗' : '→'}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
