import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { projects } from '../data/projects.js'
import BgvConsole from './BgvConsole.jsx'
import ToolIcon from './ToolIcon.jsx'

function FlowVisual() {
  return (
    <svg viewBox="0 0 420 300" aria-hidden="true">
      <rect x="20" y="24" width="150" height="56" rx="10" className="v-box" />
      <text x="95" y="57" textAnchor="middle" className="v-label">
        Read file
      </text>
      <line x1="170" y1="52" x2="250" y2="52" className="v-line" />
      <rect x="250" y="24" width="150" height="56" rx="10" className="v-box v-accent" />
      <text x="325" y="57" textAnchor="middle" className="v-label v-label-inv">
        Extract data
      </text>
      <line x1="325" y1="80" x2="325" y2="170" className="v-line" />
      <rect x="250" y="170" width="150" height="56" rx="10" className="v-box v-accent" />
      <text x="325" y="203" textAnchor="middle" className="v-label v-label-inv">
        Update record
      </text>
      <line x1="250" y1="198" x2="170" y2="198" className="v-line" />
      <rect x="20" y="170" width="150" height="56" rx="10" className="v-box" />
      <text x="95" y="203" textAnchor="middle" className="v-label">
        Validate rules
      </text>
      <text x="20" y="280" className="v-small">
        PROCESS PLACEHOLDER — NOT A REAL SCREENSHOT
      </text>
    </svg>
  )
}

function PosterVisual({ mark }) {
  return (
    <div className="poster-frame" aria-hidden="true">
      <span className="poster-tag">Visual coming soon</span>
      <span className="poster-mark display">{mark}</span>
      <span className="poster-ribbon">Placeholder</span>
    </div>
  )
}

function GalleryVisual({ project: p }) {
  const images = p.gallery
  const [index, setIndex] = useState(0)
  const trackRef = useRef(null)
  const rafRef = useRef(0)

  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

  const trackIndex = () => {
    const track = trackRef.current
    if (!track) return
    const base = track.getBoundingClientRect().left
    let best = 0
    let bestDist = Infinity
    Array.from(track.children).forEach((child, i) => {
      const dist = Math.abs(child.getBoundingClientRect().left - base)
      if (dist < bestDist) {
        bestDist = dist
        best = i
      }
    })
    setIndex(best)
  }

  const onScroll = () => {
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(trackIndex)
  }

  const goTo = (i) => {
    const track = trackRef.current
    if (!track) return
    const target = Math.max(0, Math.min(images.length - 1, i))
    const slide = track.children[target]
    if (!slide) return
    const left = slide.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' })
    setIndex(target)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(index - 1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(index + 1)
    }
  }

  return (
    <div className="gallery">
      <div className="gallery-viewport">
        <div
          className="gallery-track"
          ref={trackRef}
          onScroll={onScroll}
          onKeyDown={onKeyDown}
          tabIndex={0}
          role="region"
          aria-label={`${p.title} images. Swipe or use the arrows to move between images.`}
        >
          {images.map((img, i) => (
            <figure className="gallery-slide" key={img.src}>
              <img
                src={img.src}
                alt={img.alt}
                width="1280"
                height="720"
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                draggable="false"
              />
            </figure>
          ))}
        </div>
        <button
          type="button"
          className="gallery-arrow gallery-prev"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          aria-label="Previous image"
        >
          ←
        </button>
        <button
          type="button"
          className="gallery-arrow gallery-next"
          onClick={() => goTo(index + 1)}
          disabled={index === images.length - 1}
          aria-label="Next image"
        >
          →
        </button>
      </div>

      <div className="gallery-foot">
        <span className="gallery-caption">{images[index].caption}</span>
        <span className="gallery-counter" aria-hidden="true">
          {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </span>
      </div>

      <div className="gallery-dots" role="group" aria-label="Choose an image">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            className={`gallery-dot${i === index ? ' is-active' : ''}`}
            aria-label={`Image ${i + 1} of ${images.length}: ${img.caption}`}
            aria-current={i === index ? 'true' : undefined}
            onClick={() => goTo(i)}
          />
        ))}
      </div>

      {p.link && (
        <a className="gallery-all" href={p.link} target="_blank" rel="noreferrer">
          {p.galleryAllLabel || 'See all images on Behance'}
          <span aria-hidden="true"> ↗</span>
        </a>
      )}
    </div>
  )
}

const notes = {
  flow: 'Process placeholder — replace with a real project image.',
  console:
    'Sample visual — the console layout is redrawn from the real tool. All names and numbers are fake, not client data.',
  'console-compact':
    'Sample visual — dashboard redrawn from the real tool. All names and numbers are fake, not client data.',
  poster: 'Poster placeholder — replace with real project artwork.',
  gallery: 'Selected images from the full project.',
}

export default function CaseFile({ project: p, index, onClose, onPrev, onNext }) {
  const closeRef = useRef(null)
  const casefileRef = useRef(null)
  const visualRef = useRef(null)
  const scrolledRef = useRef(false)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (closeRef.current) closeRef.current.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onNext()
      else if (e.key === 'ArrowLeft') onPrev()
    }

    // A header or menu link (#about, #work ...) closes this file and jumps to the section.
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

  useEffect(() => {
    if (p.visual !== 'gallery') return undefined
    const container = casefileRef.current
    if (!container) return undefined
    scrolledRef.current = false
    const markScrolled = () => {
      scrolledRef.current = true
    }
    container.addEventListener('scroll', markScrolled, { passive: true })
    container.addEventListener('wheel', markScrolled, { passive: true })
    container.addEventListener('touchstart', markScrolled, { passive: true })
    const timer = window.setTimeout(() => {
      if (scrolledRef.current) return
      const reduce =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (visualRef.current) {
        visualRef.current.scrollIntoView({
          behavior: reduce ? 'auto' : 'smooth',
          block: 'start',
        })
      }
    }, 3000)
    return () => {
      container.removeEventListener('scroll', markScrolled)
      container.removeEventListener('wheel', markScrolled)
      container.removeEventListener('touchstart', markScrolled)
      window.clearTimeout(timer)
    }
  }, [p.visual])

  return createPortal(
    <div ref={casefileRef} className={`casefile tone-${p.tone}`} role="dialog" aria-modal="true" aria-labelledby="casefile-title">
      <div className="casefile-inner">
        <div className="casefile-bar">
          <span className="casefile-count">
            Case File {p.num} / {String(projects.length).padStart(2, '0')}
          </span>
          <button ref={closeRef} type="button" className="casefile-close" onClick={onClose}>
            Close ✕
          </button>
        </div>

        <div className="casefile-grid">
          <div className="casefile-info">
            <span className="cat-pill">{p.catLabel}</span>
            <h2 id="casefile-title" className="casefile-title display">
              {p.title}
            </h2>
            <p className="casefile-summary">{p.summary}</p>
            {p.visual === 'gallery' && (
              <p className="casefile-scroll-hint">Images are below — scroll down ↓</p>
            )}

            <div className="casefile-block">
              <h3>Role</h3>
              <p className="casefile-role">{p.role}</p>
              {p.roleConfirm && <span className="role-flag">Draft role — to confirm</span>}
            </div>

            <div className="casefile-block">
              <h3>Tools used</h3>
              <ul className="tool-tiles">
                {p.tools.map((tool) => (
                  <li key={tool} className="tool-tile">
                    <span className="tool-tile-icon">
                      <ToolIcon name={tool} />
                    </span>
                    <span className="tool-tile-name">{tool}</span>
                  </li>
                ))}
              </ul>
            </div>

            {p.link && (
              <a className="casefile-link" href={p.link} target="_blank" rel="noreferrer">
                {p.linkLabel || 'View on Behance'}
                <span aria-hidden="true">↗</span>
              </a>
            )}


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

          <div ref={visualRef} className="casefile-visual">
            <div className="visual-card">
              <div className="visual-card-head">
                <span>{p.catLabel} visual</span>
                <span>{p.num}</span>
              </div>
              <div className="visual-frame">
                {p.visual === 'flow' && <FlowVisual />}
                {p.visual === 'console' && <BgvConsole variant="full" />}
                {p.visual === 'console-compact' && <BgvConsole variant="compact" />}
                {p.visual === 'poster' && <PosterVisual mark={p.mark} />}
                {p.visual === 'gallery' && p.gallery && <GalleryVisual project={p} />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
