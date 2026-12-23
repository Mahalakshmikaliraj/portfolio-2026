import { useRef, useState } from 'react'
import { projects } from '../data/projects.js'
import CaseFile from './CaseFile.jsx'
import SpotlightCard from './SpotlightCard.jsx'

export default function Projects() {
  const [active, setActive] = useState(null)
  const openerRef = useRef(null)

  const open = (i, e) => {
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
    setActive((i) => (i === null ? i : (i + dir + projects.length) % projects.length))
  }

  return (
    <section className="section projects" id="work">
      <div className="section-inner">
        <div className="projects-head" data-reveal="up">
          <div>
            <span className="eyebrow eyebrow-orange">Work // 03</span>
            <h2 className="display section-title">Case Files</h2>
          </div>
          <p className="projects-hint">Seven files. Select one to open it.</p>
        </div>

        <ol className="case-list">
          {projects.map((p, i) => (
            <li key={p.id} className={`case-item tone-${p.tone}${p.featured ? ' is-featured' : ''}`} data-reveal="up">
              <SpotlightCard
                className="case-spot"
                spotlightColor="#6b87ff"
                intensity={0.3}
                spotlightSize={340}
                softness={0.8}
                borderGlow={0.45}
                proximity={60}
                theme="dark"
              >
                <button type="button" className="case-row" onClick={(e) => open(i, e)} aria-haspopup="dialog">
                  <span className="case-num display">{p.num}</span>
                  <span className="case-title">{p.title}</span>
                  <span className="case-meta">
                    {p.featured && <span className="case-feature">★ Featured</span>}
                    <span className="case-cat">{p.catLabel}</span>
                    <span className="case-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                  <span className="case-peek" aria-hidden="true">
                    {p.mark}
                  </span>
                </button>
              </SpotlightCard>
            </li>
          ))}
        </ol>
      </div>

      {active !== null && (
        <CaseFile
          key={projects[active].id}
          project={projects[active]}
          index={active}
          onClose={close}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      )}
    </section>
  )
}
