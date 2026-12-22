import { useEffect, useRef, useState } from 'react'

const EMAIL = 'mahalakshmikaliraj6@gmail.com'

const cards = [
  {
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    external: false,
    tone: 'cobalt',
    icon: 'mail',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/mahalakshmi-k',
    href: 'https://linkedin.com/in/mahalakshmi-k',
    external: true,
    tone: 'lilac',
    icon: 'linkedin',
  },
  {
    label: 'Behance',
    value: 'behance.net/mahasri1',
    href: 'https://behance.net/mahasri1',
    external: true,
    tone: 'orange',
    icon: 'behance',
  },
]

function SignalRings() {
  return (
    <div className="signal" aria-hidden="true">
      <span className="signal-ring signal-ring-a" />
      <span className="signal-ring signal-ring-b" />
      <span className="signal-ring signal-ring-c" />
      <span className="signal-core">
        <svg viewBox="0 0 24 24">
          <rect x="3" y="5.5" width="18" height="13" rx="2.6" />
          <path d="m4.2 7.5 7.8 5.8 7.8-5.8" />
        </svg>
      </span>
    </div>
  )
}

function CardIcon({ type }) {
  if (type === 'mail') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5.5" width="18" height="13" rx="2.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="m4.2 7.5 7.8 5.8 7.8-5.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <text
          x="12"
          y="16.4"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="800"
          fontFamily="Geist, system-ui, sans-serif"
          fill="currentColor"
          letterSpacing="-0.3"
        >
          in
        </text>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <text
        x="12"
        y="16.2"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="800"
        fontFamily="Geist, system-ui, sans-serif"
        fill="currentColor"
        letterSpacing="-0.4"
      >
        Bē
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

        <div className="contact-stage" data-reveal="up">
          <SignalRings />
          <div className="contact-main">
            <span className="contact-kicker">Send me a message</span>
            <a className="contact-mail" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <div className="contact-actions">
              <button type="button" className={`contact-copy${copied ? ' is-done' : ''}`} onClick={copyEmail}>
                {copied ? 'Copied ✓' : 'Copy email'}
              </button>
              <span className="contact-hint">or tap the address to open your mail app</span>
            </div>
          </div>
        </div>

        <div className="contact-cards">
          {cards.map((c) => (
            <a
              key={c.label}
              className={`contact-card tone-${c.tone}`}
              href={c.href}
              {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              data-reveal="up"
            >
              <span className="contact-card-icon" aria-hidden="true">
                <CardIcon type={c.icon} />
              </span>
              <span className="contact-card-body">
                <span className="contact-card-label">{c.label}</span>
                <span className="contact-card-value">{c.value}</span>
              </span>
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
