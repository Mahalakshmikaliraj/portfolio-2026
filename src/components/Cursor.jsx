import { useEffect, useRef } from 'react'

// Soft light circle (inverts the colours under it) + a small mono tag on links and buttons.
export default function Cursor() {
  const orbRef = useRef(null)
  const tagRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || reduce.matches) return

    const orb = orbRef.current
    const tag = tagRef.current
    if (!orb || !tag) return
    document.documentElement.classList.add('cursor-on')

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let cx = x
    let cy = y
    let hover = false
    let raf = 0

    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
    }
    const onOver = (e) => {
      const t = e.target
      const hit = t && t.closest && t.closest('a, button, [role="button"]')
      hover = !!hit
      if (hit) {
        const tagName = hit.tagName
        let label = 'VIEW'
        if (tagName === 'BUTTON' || hit.getAttribute('role') === 'button') label = 'OPEN'
        if (tagName === 'A' && (hit.getAttribute('href') || '').startsWith('mailto:')) label = 'MAIL'
        if (hit.dataset.cursorLabel) label = hit.dataset.cursorLabel
        tag.textContent = label
      }
    }
    const loop = () => {
      cx += (x - cx) * 0.28
      cy += (y - cy) * 0.28
      orb.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(${hover ? 1.3 : 1})`
      tag.style.transform = `translate3d(${cx + 34}px, ${cy + 16}px, 0) scale(${hover ? 1 : 0.85})`
      orb.classList.toggle('is-hover', hover)
      tag.classList.toggle('is-hover', hover)
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver)
    raf = requestAnimationFrame(loop)

    return () => {
      document.documentElement.classList.remove('cursor-on')
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
    }
  }, [])

  return (
    <>
      <div ref={orbRef} className="cursor" aria-hidden="true" />
      <div ref={tagRef} className="cursor-tag" aria-hidden="true">
        VIEW
      </div>
    </>
  )
}
