import { educationList, certificationList } from '../data/projects.js'

function Ticket({ item }) {
  return (
    <div className={`ticket tone-${item.tone}`} data-reveal="up">
      <span className="ticket-side">
        <span className="ticket-dot" aria-hidden="true" />
        {item.label}
      </span>
      <span className="ticket-name">{item.name}</span>
    </div>
  )
}

export default function Education() {
  return (
    <section className="section education" id="education">
      <div className="section-inner">
        <div className="section-head" data-reveal="up">
          <span className="eyebrow eyebrow-lilac">Education // 05</span>
          <h2 className="section-title">Papers &amp; proof</h2>
        </div>

        <div className="edu-grid">
          <div className="edu-col">
            <h3>Education</h3>
            <div className="ticket-grid">
              {educationList.map((item) => (
                <Ticket key={item.name} item={item} />
              ))}
            </div>
          </div>
          <div className="edu-col">
            <h3>Certifications</h3>
            <div className="ticket-grid two">
              {certificationList.map((item) => (
                <Ticket key={item.name} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
