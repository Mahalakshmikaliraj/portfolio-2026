import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { toolkit, projects } from '../data/projects.js'
import ToolIcon from './ToolIcon.jsx'

export default function ToolDialog({ index, onClose, onPrev, onNext }) {
  const tool = toolkit[index]
  const closeRef = useRef(null)
  const used = projects.filter((p) => tool.projects.includes(p.id))

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (closeRef.current) closeRef.current.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onNext()
      else if (e.key === 'ArrowLeft') onPrev()
    }

    // A header or menu link (#about, #work ...) closes this tool page and jumps to the section.
    const goToHash = (id) => {
      onClose()
      setTimeout(() => {
        const target = id ? document.getElementById(id) : null
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        else window.scrollTo({ top: 0, behavior: 'smooth' })
      }, 80)
    }

    const onDocClick = (e) => {
      const a = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null
      if (!a) return
      e.preventDefault()
      const id = a.getAttribute('href').slice(1)
      history.replaceState(null, '', '#' + id)
      goToHash(id)
    }

    const onHashChange = () => goToHash(location.hash.slice(1))

    window.addEventListener('keydown', onKey)
    document.addEventListener('click', onDocClick, true)
    window.addEventListener('hashchange', onHashChange)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onDocClick, true)
      window.removeEventListener('hashchange', onHashChange)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose, onPrev, onNext])

  return createPortal(
    <div className={`casefile tooldlg tone-${tool.tone}`} role="dialog" aria-modal="true" aria-labelledby="tool-title">
      <div className="casefile-inner">
        <div className="casefile-bar">
          <span className="casefile-count">
            Tool {tool.num} / {String(toolkit.length).padStart(2, '0')}
          </span>
          <button ref={closeRef} type="button" className="casefile-close" onClick={onClose}>
            Close ✕
          </button>
        </div>

        <div className="casefile-grid">
          <div className="casefile-info">
            <span className="cat-pill">{tool.areaLabel}</span>
            <h2 id="tool-title" className="casefile-title display">
              {tool.name}
            </h2>
            <p className="casefile-summary">{tool.intro}</p>

            <div className="casefile-block">
              <h3>What I can do with it</h3>
              <ul className="tool-what">
                {tool.what.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="casefile-block">
              <h3>Used in</h3>
              {used.length > 0 ? (
                <ul className="chip-row">
                  {used.map((p) => (
                    <li key={p.id} className="chip">
                      {p.num} · {p.title}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="casefile-role">Part of my toolkit. No case file linked yet.</p>
              )}
            </div>

            <p className="casefile-draft">
              Capability text is a draft. Edit it in <code>src/data/projects.js</code>.
            </p>

            <div className="casefile-nav">
              <button type="button" className="btn btn-ghost btn-dark" onClick={onClose}>
                ← Back to all
              </button>
              <button type="button" className="btn btn-ghost btn-dark" onClick={onPrev}>
                Previous
              </button>
              <button type="button" className="btn btn-primary btn-dark" onClick={onNext}>
                Next →
              </button>
            </div>
          </div>

          <div className="casefile-visual">
            <div className="visual-card">
              <div className="visual-card-head">
                <span>{tool.areaLabel} tool</span>
                <span>{tool.num}</span>
              </div>
              <div className="visual-frame">
                <div className="tool-frame">
                  <span className="tool-frame-area">{tool.areaLabel}</span>
                  <span className="tool-badge">
                    <ToolIcon name={tool.name} />
                  </span>
                  <span className="tool-frame-count">
                    {used.length > 0 ? `${used.length} case ${used.length > 1 ? 'files' : 'file'}` : 'Core skill'}
                  </span>
                </div>
              </div>
              <p className="visual-note">Tool file — a short view of what I can do with {tool.name}.</p>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
