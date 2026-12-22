import { useEffect, useRef, useState } from 'react'
import { expertiseAreas, toolkit } from '../data/projects.js'
import ToolDialog from './ToolDialog.jsx'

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
  const openerRef = useRef(null)
  const listRef = useRef(null)

  // Slide the 3 cards in from the left when the row is in view.
  // Clear them when it leaves, so the slide plays again on the next visit.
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
        entries.forEach((e) => set(e.isIntersecting))
      },
      { threshold: 0.2 },
    )
    io.observe(list)
    return () => io.disconnect()
  }, [])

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
          <p className="expertise-hint">Select any tool to open its own page and see what I can do with it.</p>
        </div>
        <div className="expertise-list" ref={listRef}>
          {expertiseAreas.map((area, pi) => (
            <article
              key={area.key}
              className={`expertise-panel tone-${area.tone}`}
              style={{ '--panel-i': pi }}
            >
              <span className="expertise-num display">{area.num}</span>
              <div className="expertise-main">
                <h3 className="display expertise-title">{area.title}</h3>
                <p className="expertise-text">{area.text}</p>
                <ul className="chip-row">
                  {area.tools.map((tool, ti) => (
                    <li key={tool} style={{ '--chip-i': ti }}>
                      <button
                        type="button"
                        className="chip chip-btn"
                        onClick={(e) => open(tool, e)}
                        aria-haspopup="dialog"
                      >
                        {tool}
                        <span className="chip-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="expertise-graphic">
                <AreaGraphic type={area.graphic} />
              </div>
            </article>
          ))}

          <article className="expertise-panel expertise-panel-wide tone-lilac" style={{ '--panel-i': 3 }}>
            <span className="expertise-num display">04</span>
            <div className="expertise-main">
              <span className="eyebrow eyebrow-lilac">Also — project work</span>
              <h3 className="display expertise-title">Project Coordination</h3>
              <p className="expertise-text">
                My role at Catnip Infotech is AI Developer, and I work at the client place. In my first 3 months I
                also handled project coordination. I prepared project documents, connected with the client,
                gathered requirements and worked with the developers to close the gaps. After that I moved fully
                into AI development.
              </p>
              <ul className="chip-row" aria-label="Coordination skills">
                {['Project documents', 'Client communication', 'Requirement gathering', 'Developer coordination'].map(
                  (skill, i) => (
                    <li key={skill} className="chip" style={{ '--chip-i': i }}>
                      {skill}
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div className="expertise-graphic">
              <AreaGraphic type="flow" />
            </div>
          </article>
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
