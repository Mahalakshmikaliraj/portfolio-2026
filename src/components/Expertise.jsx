import { useEffect, useRef, useState } from 'react'
import { expertiseAreas, toolkit } from '../data/projects.js'
import ToolDialog from './ToolDialog.jsx'
import ToolIcon from './ToolIcon.jsx'

const cards = [
  ...expertiseAreas.map((area) => ({ ...area, kind: 'tools' })),
  {
    num: '04',
    key: 'coordination',
    title: 'Project Coordination',
    tone: 'green',
    text: 'My role is AI Developer, and I work at the client place. In my first 3 months I also handled project coordination: project documents, client calls, requirements and work with the developers.',
    skills: ['Project documents', 'Client communication', 'Requirement gathering', 'Developer coordination', 'Word', 'PDF', 'PowerPoint'],
    graphic: 'nodes',
    kind: 'skills',
  },
]

function SkillIcon({ name }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }
  if (name === 'Project documents') {
    return (
      <svg {...common}>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5M9 13h6M9 17h4" />
      </svg>
    )
  }
  if (name === 'Client communication') {
    return (
      <svg {...common}>
        <path d="M21 12a8 8 0 0 1-8 8H4l2.3-3.2A8 8 0 1 1 21 12Z" />
        <circle cx="8.5" cy="12" r="1" fill="currentColor" stroke="none" />
        <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
        <circle cx="15.5" cy="12" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (name === 'Requirement gathering') {
    return (
      <svg {...common}>
        <rect x="5" y="4.5" width="14" height="16.5" rx="2" />
        <path d="M9 4.5V3.8A1.3 1.3 0 0 1 10.3 2.5h3.4A1.3 1.3 0 0 1 15 3.8v.7" />
        <path d="m8.8 11.8 1.6 1.6 3.4-3.6M8.8 17h6.4" />
      </svg>
    )
  }
  if (name === 'Word') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#2B579A" />
        <text x="12" y="16.5" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff" fontFamily="Arial, sans-serif">W</text>
      </svg>
    )
  }
  if (name === 'PDF') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#D32F2F" />
        <text x="12" y="15" textAnchor="middle" fontSize="8" fontWeight="700" fill="#ffffff" fontFamily="Arial, sans-serif">PDF</text>
      </svg>
    )
  }
  if (name === 'PowerPoint') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#D24726" />
        <text x="12" y="16.5" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff" fontFamily="Arial, sans-serif">P</text>
      </svg>
    )
  }
  return (
    <svg {...common}>
      <path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.5 5.5l-3 13" />
    </svg>
  )
}

function AreaGraphic({ type }) {
  if (type === 'bars') {
    return (
      <svg className="g-bars" viewBox="0 0 120 120" aria-hidden="true">
        <rect x="10" y="72" width="18" height="38" rx="3" />
        <rect x="36" y="50" width="18" height="60" rx="3" />
        <rect x="62" y="26" width="18" height="84" rx="3" />
        <rect x="88" y="58" width="18" height="52" rx="3" />
      </svg>
    )
  }
  if (type === 'flow') {
    return (
      <svg className="g-flow" viewBox="0 0 120 120" aria-hidden="true">
        <rect x="8" y="14" width="44" height="26" rx="7" />
        <rect x="68" y="14" width="44" height="26" rx="7" />
        <rect x="38" y="78" width="44" height="26" rx="7" />
        <path d="M52 27h16M90 40v25H60" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="5 4" />
      </svg>
    )
  }
  if (type === 'nodes') {
    return (
      <svg className="g-nodes" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M32 60h16M72 60h16" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="5 4" />
        <circle cx="20" cy="60" r="12" />
        <circle cx="60" cy="60" r="12" />
        <circle cx="100" cy="60" r="12" />
      </svg>
    )
  }
  return (
    <svg className="g-shapes" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="44" cy="46" r="28" />
      <rect x="54" y="54" width="50" height="50" rx="6" />
      <path d="M16 108 42 66l26 42Z" />
    </svg>
  )
}

export default function Expertise() {
  const [active, setActive] = useState(null)
  const [cardIndex, setCardIndex] = useState(0)
  const [nudged, setNudged] = useState(false)
  const openerRef = useRef(null)
  const listRef = useRef(null)
  const rafRef = useRef(0)
  const nudgedRef = useRef(false)

  // Slide the cards in when the row is in view, and nudge the row once to hint swipe.
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const panels = list.querySelectorAll('.expertise-panel')
    const set = (on) => panels.forEach((p) => p.classList.toggle('is-in', on))
    if (!('IntersectionObserver' in window)) {
      set(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          set(e.isIntersecting)
          if (e.isIntersecting && !nudgedRef.current) {
            nudgedRef.current = true
            setNudged(true)
          }
        })
      },
      { threshold: 0.2 },
    )
    io.observe(list)
    return () => io.disconnect()
  }, [])

  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

  const trackIndex = () => {
    const list = listRef.current
    if (!list) return
    const base = list.getBoundingClientRect().left
    let best = 0
    let bestDist = Infinity
    Array.from(list.children).forEach((child, i) => {
      const dist = Math.abs(child.getBoundingClientRect().left - base)
      if (dist < bestDist) {
        bestDist = dist
        best = i
      }
    })
    setCardIndex(best)
  }

  const onScroll = () => {
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(trackIndex)
  }

  const goTo = (index) => {
    const list = listRef.current
    if (!list) return
    const target = Math.max(0, Math.min(cards.length - 1, index))
    const card = list.children[target]
    if (!card) return
    const left = card.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' })
    setCardIndex(target)
  }

  const open = (name, e) => {
    const i = toolkit.findIndex((t) => t.name === name)
    if (i === -1) return
    openerRef.current = e.currentTarget
    setActive(i)
  }

  const close = () => {
    setActive(null)
    requestAnimationFrame(() => {
      if (openerRef.current) openerRef.current.focus({ preventScroll: true })
    })
  }

  const step = (dir) => {
    setActive((i) => (i === null ? i : (i + dir + toolkit.length) % toolkit.length))
  }

  return (
    <section className="section expertise" id="expertise">
      <div className="section-inner">
        <div className="section-head expertise-head" data-reveal="up">
          <span className="eyebrow eyebrow-cobalt">Expertise // 02</span>
          <h2 className="display section-title">Three ways I solve problems</h2>
          <p className="expertise-hint">
            Swipe the cards to see all four. Tap a tool to open its own page and see what I can do with it.
          </p>
        </div>

        <div
          className={`expertise-list${nudged ? ' is-nudge' : ''}`}
          ref={listRef}
          onScroll={onScroll}
          tabIndex={0}
          role="region"
          aria-label="Expertise cards. Swipe or use the dots and arrows to move between cards."
        >
          {cards.map((card, ci) => (
            <article
              key={card.key}
              className={`expertise-panel tone-${card.tone}`}
              style={{ '--panel-i': ci }}
            >
              <span className="expertise-num display">{card.num}</span>
              <div className="expertise-main">
                <h3 className="display expertise-title">{card.title}</h3>
                <p className="expertise-text">{card.text}</p>
                {card.kind === 'tools' ? (
                  <ul className="tool-tiles">
                    {card.tools.map((tool, ti) => (
                      <li key={tool} style={{ '--chip-i': ti }}>
                        <button
                          type="button"
                          className="tool-tile"
                          onClick={(e) => open(tool, e)}
                          aria-haspopup="dialog"
                        >
                          <span className="tool-tile-icon">
                            <ToolIcon name={tool} />
                          </span>
                          <span className="tool-tile-name">{tool}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="chip-row" aria-label="Coordination skills">
                    {card.skills.map((skill, i) => (
                      <li key={skill} className="chip chip-skill" style={{ '--chip-i': i }}>
                        {['Word', 'PDF', 'PowerPoint'].includes(skill) ? (
                          <ToolIcon name={skill} />
                        ) : (
                          <SkillIcon name={skill} />
                        )}
                        {skill}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="expertise-graphic">
                <AreaGraphic type={card.graphic} />
              </div>
            </article>
          ))}
        </div>

        <div className="expertise-controls">
          <span className="expertise-swipe" aria-hidden="true">
            Swipe
            <span className="expertise-swipe-arrow">→</span>
          </span>
          <div className="expertise-dots" role="group" aria-label="Choose an expertise card">
            {cards.map((card, i) => (
              <button
                key={card.key}
                type="button"
                className={`expertise-dot${i === cardIndex ? ' is-active' : ''}`}
                aria-label={`Card ${i + 1} of ${cards.length}: ${card.title}`}
                aria-current={i === cardIndex ? 'true' : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <div className="expertise-tail">
            <span className="expertise-counter" aria-hidden="true">
              {String(cardIndex + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="expertise-arrow"
              onClick={() => goTo(cardIndex - 1)}
              disabled={cardIndex === 0}
              aria-label="Previous card"
            >
              ←
            </button>
            <button
              type="button"
              className="expertise-arrow"
              onClick={() => goTo(cardIndex + 1)}
              disabled={cardIndex === cards.length - 1}
              aria-label="Next card"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {active !== null && (
        <ToolDialog
          key={toolkit[active].num}
          index={active}
          onClose={close}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      )}
    </section>
  )
}
