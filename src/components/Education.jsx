import { useRef, useState } from 'react'
import { educationList, certificationList } from '../data/projects.js'
import CardSwap, { Card } from './CardSwap.jsx'

function CapIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4 2.5 8.6 12 13.2l9.5-4.6L12 4Z" />
      <path d="M6.2 11.4v4.2c0 1.6 2.6 2.9 5.8 2.9s5.8-1.3 5.8-2.9v-4.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M21.5 8.6v4.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function EduCard({ item, i }) {
  return (
    <div className={`edu-card tone-${item.tone}`} data-reveal="up" style={{ '--edu-i': i }}>
      <div className="edu-card-inner">
        <span className="edu-shine" aria-hidden="true" />
        <span className="edu-badge" aria-hidden="true">
          <CapIcon />
        </span>
        <span className="edu-body">
          <span className="edu-label">
            <span className="cert-dot" aria-hidden="true" />
            {item.label}
          </span>
          <span className="edu-name display">{item.name}</span>
        </span>
      </div>
    </div>
  )
}

function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3h10v4.2a5 5 0 0 1-10 0V3Z" />
      <path d="M7 4.6H4v.9A3 3 0 0 0 7 8.5M17 4.6h3v.9a3 3 0 0 1-3 3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 12.2v3.6M9.2 18.6h5.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="7.6" y="18" width="8.8" height="2.6" rx="1.1" />
      <path d="m12 5 .6 1.3 1.4.2-1 .9.3 1.4-1.3-.7-1.3.7.3-1.4-1-.9 1.4-.2L12 5Z" fill="#fff8e3" />
    </svg>
  )
}

function SealIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="9" r="5.6" />
      <path
        d="m12 6.5.8 1.7 1.9.3-1.4 1.3.3 1.9-1.6-.9-1.6.9.3-1.9L9.3 8.5l1.9-.3.8-1.7Z"
        fill="#3a2a08"
      />
      <path d="M8.6 13.7 7.2 21l4.8-2.5L16.8 21l-1.4-7.3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

export default function Education() {
  const swapRef = useRef(null)
  const [front, setFront] = useState(0)

  return (
    <section className="section education" id="education">
      <div className="section-inner">
        <div className="section-head" data-reveal="up">
          <span className="eyebrow eyebrow-lilac">Education // 05</span>
          <h2 className="section-title">Papers &amp; proof</h2>
        </div>

        <div className="edu-grid">
          <div className="edu-col">
            <h3>
              Education
              <span className="trophy trophy-edu" aria-hidden="true">
                <CapIcon />
              </span>
            </h3>
            <div className="edu-card-grid">
              {educationList.map((item, i) => (
                <EduCard key={item.name} item={item} i={i} />
              ))}
            </div>
          </div>
          <div className="edu-col">
            <h3>
              Certifications
              <span className="trophy" aria-hidden="true">
                <TrophyIcon />
              </span>
            </h3>
            <div className="cert-swap" data-reveal="up">
              <CardSwap
                ref={swapRef}
                width={360}
                height={224}
                cardDistance={24}
                verticalDistance={32}
                depth={80}
                skewAmount={4}
                visibleCards={4}
                autoplay={false}
                draggable
                speed={1}
                bounce={0.3}
                parallax={0.4}
                hoverSpread={0.1}
                dim={0.35}
                cardRadius={18}
                theme="light"
                onChange={(index) => setFront(index)}
                onCardClick={(index) => {
                  if (index === front) swapRef.current?.next()
                }}
              >
                {certificationList.map((item, i) => (
                  <Card key={item.name} customClass="cert-swap-card">
                    <div className="cert-inner" style={{ '--cert-i': i }}>
                      <span className="cert-seal" aria-hidden="true">
                        <SealIcon />
                      </span>
                      <span className="cert-label">
                        <span className="cert-dot" aria-hidden="true" />
                        {item.label}
                      </span>
                      <span className="cert-name display">{item.name}</span>
                      <span className="cert-foot">
                        <span className="cert-line" aria-hidden="true" />
                        <span className="cert-stamp">Certified</span>
                      </span>
                    </div>
                  </Card>
                ))}
              </CardSwap>
              <p className="cert-swap-hint">Tap the front card to move it back.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
