import { useEffect, useRef } from 'react'

function hexToRgb(value) {
  const hex = value.trim().replace('#', '')
  if (hex.length === 3) {
    return [0, 1, 2].map((i) => parseInt(hex[i] + hex[i], 16))
  }
  return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)]
}

export default function MeshCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas.parentElement
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -9999, y: -9999 }
    let w = 0
    let h = 0
    let nodes = []
    let raf = 0
    let visible = true

    function size() {
      const box = parent.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = box.width
      h = box.height
      canvas.width = Math.max(1, w * dpr)
      canvas.height = Math.max(1, h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // keep the mesh light on small screens
      const count = Math.round((w * h) / 24000)
      nodes = Array.from({ length: Math.min(count, 90) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: 1.3 + Math.random() * 1.3,
      }))
    }

    function palette() {
      const s = getComputedStyle(document.documentElement)
      return {
        cobalt: hexToRgb(s.getPropertyValue('--accent') || '#1f3bff'),
        orange: hexToRgb(s.getPropertyValue('--accent-2') || '#ff5c28'),
        dark: document.documentElement.getAttribute('data-theme') === 'dark',
      }
    }

    function draw() {
      const p = palette()
      const [cr, cg, cb] = p.cobalt
      const [or, og, ob] = p.orange
      ctx.clearRect(0, 0, w, h)

      const max = 130
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < max) {
            const near =
              Math.hypot(a.x - pointer.x, a.y - pointer.y) < 170 ||
              Math.hypot(b.x - pointer.x, b.y - pointer.y) < 170
            const t = 1 - d / max
            ctx.strokeStyle = near
              ? `rgba(${or},${og},${ob},${t * 0.5})`
              : `rgba(${cr},${cg},${cb},${t * (p.dark ? 0.34 : 0.24)})`
            ctx.lineWidth = near ? 1.1 : 0.7
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      for (const n of nodes) {
        const near = Math.hypot(n.x - pointer.x, n.y - pointer.y) < 170
        ctx.fillStyle = near
          ? `rgba(${or},${og},${ob},0.9)`
          : `rgba(${cr},${cg},${cb},${p.dark ? 0.6 : 0.45})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, near ? n.r + 0.8 : n.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    function frame() {
      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > w) n.vx *= -1
        if (n.y < 0 || n.y > h) n.vy *= -1
      }
      draw()
      raf = requestAnimationFrame(frame)
    }

    function start() {
      if (reduced) {
        draw()
        return
      }
      if (!raf) raf = requestAnimationFrame(frame)
    }

    function stop() {
      cancelAnimationFrame(raf)
      raf = 0
    }

    function onPointerMove(e) {
      const r = canvas.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
    }
    function onPointerLeave() {
      pointer.x = -9999
      pointer.y = -9999
      if (reduced) draw()
    }

    size()
    start()

    parent.addEventListener('pointermove', onPointerMove)
    parent.addEventListener('pointerleave', onPointerLeave)

    const ro = new ResizeObserver(() => {
      size()
      if (reduced) draw()
    })
    ro.observe(parent)

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting
        if (visible) start()
        else stop()
      },
      { threshold: 0 },
    )
    io.observe(parent)

    // redraw once when the theme flips
    const mo = new MutationObserver(() => {
      if (reduced) draw()
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      parent.removeEventListener('pointermove', onPointerMove)
      parent.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-mesh" aria-hidden="true" />
}
