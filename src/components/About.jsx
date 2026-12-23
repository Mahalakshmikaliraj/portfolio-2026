import { useEffect, useRef, useState } from 'react'

export default function About() {
  const bentoRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = bentoRef.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setInView(true)
        })
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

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

        <div
          ref={bentoRef}
          className={`about-bento ${inView ? 'is-in' : ''}`}
          aria-label="About Mahalakshmi K"
        >
          <div className="bento-cell bento-wide" style={{ '--i': 0 }}>
            <span className="bento-k">Role</span>
            <span className="bento-v">AI Developer at Catnip Infotech (client place)</span>
          </div>
          <div className="bento-cell" style={{ '--i': 1 }}>
            <span className="bento-k">Focus</span>
            <span className="bento-v">Data Analytics, AI & RPA, UI/UX</span>
          </div>
          <div className="bento-cell" style={{ '--i': 2 }}>
            <span className="bento-k">Degree</span>
            <span className="bento-v">B.Sc. CS, PGDCA</span>
          </div>
          <div className="bento-cell bento-wide" style={{ '--i': 3 }}>
            <span className="bento-k">Now</span>
            <span className="bento-v">
              Building automation flows and dashboards. Open to Data Analytics roles.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
