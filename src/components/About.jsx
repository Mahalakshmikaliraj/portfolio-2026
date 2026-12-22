import { useEffect, useMemo, useRef, useState } from 'react'

const lines = [
  'I am Mahalakshmi K — a multidisciplinary professional working across data analytics, AI and RPA automation, and UI/UX and creative design.',
  'My base is computer science. I hold a B.Sc. in Computer Science and a PGDCA, and I added focused training in UI/UX and graphic design.',
  'My role at Catnip Infotech is AI Developer, and I work at the client place. In my first 3 months I also handled project coordination: I prepared project documents, gathered client requirements and coordinated with developers. After that I moved fully into AI development, where I work now.',
  'I am working toward data analytics roles. I clean data with Python and Pandas, query with SQL and PostgreSQL, and build dashboards in Power BI.',
  'I like problems that need both logic and design.',
]

export default function About() {
  const termRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [shown, setShown] = useState(0)

  const starts = useMemo(() => {
    let s = 0
    return lines.map((l) => {
      const v = s
      s += l.length
      return v
    })
  }, [])
  const total = useMemo(() => lines.reduce((n, l) => n + l.length, 0), [])

  // Type when the terminal is in view. Clear and replay each time it comes back.
  useEffect(() => {
    const el = termRef.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(0)
            setInView(true)
          } else {
            setInView(false)
            setShown(0)
          }
        })
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!inView) return
    const reduce =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(total)
      return
    }
    let n = 0
    const id = setInterval(() => {
      n = Math.min(total, n + 1)
      setShown(n)
      if (n >= total) clearInterval(id)
    }, 20)
    return () => clearInterval(id)
  }, [inView, total])

  const typing = inView && shown < total
  let curLine = -1
  if (typing) {
    curLine = lines.findIndex((l, i) => shown - starts[i] < l.length)
    if (curLine === -1) curLine = lines.length - 1
  }

  return (
    <section className="section about" id="about">
      <div className="section-inner about-inner">
        <div className="about-left" data-reveal="up">
          <span className="eyebrow eyebrow-lilac">About // 01</span>
          <h2 className="section-title">
            Logic on one side.
            <br />
            <span className="txt-outline">Design</span> on the other.
          </h2>
          <ul className="chip-row about-tags" aria-label="Main areas">
            <li className="chip">Analytics</li>
            <li className="chip">Automation</li>
            <li className="chip">Design</li>
            <li className="chip">Project Coordination</li>
          </ul>
        </div>

        <div className="terminal" ref={termRef} data-reveal="up">
          <div className="terminal-bar">
            <span className="terminal-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="terminal-file">about_mahalakshmi.txt</span>
          </div>
          <div className="terminal-body" aria-label="About Mahalakshmi K">
            {lines.map((line, i) => {
              const visible = Math.max(0, Math.min(line.length, shown - starts[i]))
              return (
                <p key={i} className="terminal-line">
                  <span className="prompt" aria-hidden="true">
                    ›
                  </span>
                  <span className="tl-text">{line.slice(0, visible)}</span>
                  {typing && i === curLine && <span className="caret" aria-hidden="true" />}
                  <span className="tl-rest" aria-hidden="true">
                    {line.slice(visible)}
                  </span>
                </p>
              )
            })}
            <p className="terminal-line terminal-tail">
              <span className="prompt" aria-hidden="true">
                ›
              </span>
              {inView && !typing && <span className="caret" aria-hidden="true" />}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
