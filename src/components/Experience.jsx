import { experienceList } from '../data/projects.js'

export default function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="section-inner">
        <div className="section-head" data-reveal="up">
          <span className="eyebrow eyebrow-lime">Journey // 04</span>
          <h2 className="display section-title">Where I&apos;ve worked</h2>
        </div>
        <ol className="timeline">
          {experienceList.map((item) => (
            <li key={item.role + item.company} className={`timeline-item tone-${item.tone}`} data-reveal="up">
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-head">
                <h3 className="timeline-role">{item.role}</h3>
                {item.current && <span className="timeline-badge timeline-badge-now">Current</span>}
                {item.period && <span className="timeline-badge">{item.period}</span>}
              </div>
              <p className="timeline-company">
                {item.company}
                <span className="field-tag">{item.field}</span>
              </p>
              {item.summary && <p className="timeline-desc">{item.summary}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
