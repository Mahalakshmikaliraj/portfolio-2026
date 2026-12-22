const cards = [
  {
    label: 'Email',
    value: 'mahalakshmikaliraj6@gmail.com',
    href: 'mailto:mahalakshmikaliraj6@gmail.com',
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

export default function Contact() {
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
        <a className="contact-mail" href="mailto:mahalakshmikaliraj6@gmail.com" data-reveal="up">
          mahalakshmikaliraj6@gmail.com
        </a>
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
