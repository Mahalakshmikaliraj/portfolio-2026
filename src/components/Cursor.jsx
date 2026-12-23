import { useEffect, useRef } from 'react'

// Splash cursor: a small WebGL fluid that trails the pointer in ink and bursts on click.
// Ink colours follow the site palette (cobalt, lilac, orange). Falls back to the normal cursor
// when WebGL2 or reduced-motion says no.

const VERT = `
precision highp float;
attribute vec2 aPosition;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform vec2 texelSize;
void main () {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`

const FRAG_SPLAT = `
precision highp float;
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec4 color;
uniform vec2 point;
uniform float radius;
void main () {
  vec2 p = vUv - point;
  p.x *= aspectRatio;
  vec4 splat = exp(-dot(p, p) / radius) * color;
  gl_FragColor = texture2D(uTarget, vUv) + splat;
}`

const FRAG_ADVECTION = `
precision highp float;
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform float dt;
uniform float dissipation;
void main () {
  vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
  vec4 result = texture2D(uSource, coord);
  float decay = 1.0 + dissipation * dt;
  gl_FragColor = result / decay;
}`

const FRAG_DIVERGENCE = `
precision highp float;
precision highp sampler2D;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform sampler2D uVelocity;
void main () {
  float L = texture2D(uVelocity, vL).x;
  float R = texture2D(uVelocity, vR).x;
  float T = texture2D(uVelocity, vT).y;
  float B = texture2D(uVelocity, vB).y;
  vec2 C = texture2D(uVelocity, vUv).xy;
  if (vL.x < 0.0) { L = -C.x; }
  if (vR.x > 1.0) { R = -C.x; }
  if (vT.y > 1.0) { T = -C.y; }
  if (vB.y < 0.0) { B = -C.y; }
  float div = 0.5 * (R - L + T - B);
  gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
}`

const FRAG_CURL = `
precision highp float;
precision highp sampler2D;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform sampler2D uVelocity;
void main () {
  float L = texture2D(uVelocity, vL).y;
  float R = texture2D(uVelocity, vR).y;
  float T = texture2D(uVelocity, vT).x;
  float B = texture2D(uVelocity, vB).x;
  float vorticity = R - L - T + B;
  gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
}`

const FRAG_VORTICITY = `
precision highp float;
precision highp sampler2D;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curl;
uniform float dt;
void main () {
  float L = texture2D(uCurl, vL).x;
  float R = texture2D(uCurl, vR).x;
  float T = texture2D(uCurl, vT).x;
  float B = texture2D(uCurl, vB).x;
  float C = texture2D(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C;
  force.y *= -1.0;
  vec2 velocity = texture2D(uVelocity, vUv).xy;
  velocity += force * dt;
  velocity = min(max(velocity, -1000.0), 1000.0);
  gl_FragColor = vec4(velocity, 0.0, 1.0);
}`

const FRAG_PRESSURE = `
precision highp float;
precision highp sampler2D;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main () {
  float L = texture2D(uPressure, vL).x;
  float R = texture2D(uPressure, vR).x;
  float T = texture2D(uPressure, vT).x;
  float B = texture2D(uPressure, vB).x;
  float divergence = texture2D(uDivergence, vUv).x;
  float pressure = (L + R + B + T - divergence) * 0.25;
  gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
}`

const FRAG_GRADIENT = `
precision highp float;
precision highp sampler2D;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main () {
  float L = texture2D(uPressure, vL).x;
  float R = texture2D(uPressure, vR).x;
  float T = texture2D(uPressure, vT).x;
  float B = texture2D(uPressure, vB).x;
  vec2 velocity = texture2D(uVelocity, vUv).xy;
  velocity.xy -= vec2(R - L, T - B);
  gl_FragColor = vec4(velocity, 0.0, 1.0);
}`

const FRAG_CLEAR = `
precision highp float;
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D uTexture;
uniform float value;
void main () {
  gl_FragColor = value * texture2D(uTexture, vUv);
}`

const FRAG_DISPLAY = `
precision highp float;
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D uTexture;
void main () {
  gl_FragColor = texture2D(uTexture, vUv);
}`

// Ink palette: cobalt, lilac, orange, sky.
const PALETTE = [
  [0.12, 0.23, 1.0],
  [0.79, 0.72, 1.0],
  [1.0, 0.36, 0.16],
  [0.4, 0.62, 1.0],
]

export default function Cursor() {
  const canvasRef = useRef(null)
  const tagRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const tag = tagRef.current
    if (!canvas) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      depth: false,
      stencil: false,
      antialias: false,
      powerPreference: 'high-performance',
    })
    if (!gl || !gl.getExtension('EXT_color_buffer_float')) return

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const params = {
      SIM: coarse ? 96 : 128,
      DYE: coarse ? 320 : 512,
      DENSITY: 1.0,
      VELOCITY: 0.22,
      PRESSURE: 0.8,
      ITERS: coarse ? 12 : 18,
      CURL: 28,
      RADIUS: 0.0024,
      FORCE: 6000,
      BURST: 7,
    }

    // ---- shaders ----
    const makeProgram = (vsSource, fsSource) => {
      const compile = (type, source) => {
        const shader = gl.createShader(type)
        gl.shaderSource(shader, source)
        gl.compileShader(shader)
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          console.warn('[splash cursor] shader error:', gl.getShaderInfoLog(shader))
          return null
        }
        return shader
      }
      const vs = compile(gl.VERTEX_SHADER, vsSource)
      const fs = compile(gl.FRAGMENT_SHADER, fsSource)
      if (!vs || !fs) return null
      const program = gl.createProgram()
      gl.attachShader(program, vs)
      gl.attachShader(program, fs)
      gl.bindAttribLocation(program, 0, 'aPosition')
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.warn('[splash cursor] link error:', gl.getProgramInfoLog(program))
        return null
      }
      const uniforms = {}
      const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS)
      for (let i = 0; i < count; i++) {
        const name = gl.getActiveUniform(program, i).name
        uniforms[name] = gl.getUniformLocation(program, name)
      }
      return { bind: () => gl.useProgram(program), u: uniforms }
    }

    const splatP = makeProgram(VERT, FRAG_SPLAT)
    const advectP = makeProgram(VERT, FRAG_ADVECTION)
    const divP = makeProgram(VERT, FRAG_DIVERGENCE)
    const curlP = makeProgram(VERT, FRAG_CURL)
    const vortP = makeProgram(VERT, FRAG_VORTICITY)
    const pressureP = makeProgram(VERT, FRAG_PRESSURE)
    const gradientP = makeProgram(VERT, FRAG_GRADIENT)
    const clearP = makeProgram(VERT, FRAG_CLEAR)
    const displayP = makeProgram(VERT, FRAG_DISPLAY)
    if (!splatP || !advectP || !divP || !curlP || !vortP || !pressureP || !gradientP || !clearP || !displayP) {
      return
    }

    // ---- full-screen quad ----
    const quad = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, quad)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW)
    const quadIndex = gl.createBuffer()
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, quadIndex)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.enableVertexAttribArray(0)

    const blit = (target) => {
      if (target) {
        gl.viewport(0, 0, target.width, target.height)
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo)
      } else {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
        gl.bindFramebuffer(gl.FRAMEBUFFER, null)
      }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0)
    }

    // ---- framebuffers ----
    const createFBO = (w, h, filter) => {
      const texture = gl.createTexture()
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null)
      const fbo = gl.createFramebuffer()
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0)
      gl.viewport(0, 0, w, h)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      return {
        texture,
        fbo,
        width: w,
        height: h,
        texelSizeX: 1 / w,
        texelSizeY: 1 / h,
        attach(id) {
          gl.activeTexture(gl.TEXTURE0 + id)
          gl.bindTexture(gl.TEXTURE_2D, texture)
          return id
        },
      }
    }

    const createDoubleFBO = (w, h, filter) => {
      let read = createFBO(w, h, filter)
      let write = createFBO(w, h, filter)
      return {
        get width() {
          return read.width
        },
        get height() {
          return read.height
        },
        get texelSizeX() {
          return read.texelSizeX
        },
        get texelSizeY() {
          return read.texelSizeY
        },
        get read() {
          return read
        },
        get write() {
          return write
        },
        swap() {
          const t = read
          read = write
          write = t
        },
      }
    }

    const getResolution = (resolution) => {
      let aspect = gl.drawingBufferWidth / gl.drawingBufferHeight
      if (aspect < 1) aspect = 1 / aspect
      const min = Math.round(resolution)
      const max = Math.round(resolution * aspect)
      if (gl.drawingBufferWidth > gl.drawingBufferHeight) return { width: max, height: min }
      return { width: min, height: max }
    }

    let velocity, dye, divergence, curl, pressure

    const initFramebuffers = () => {
      const sim = getResolution(params.SIM)
      const dyeRes = getResolution(params.DYE)
      velocity = createDoubleFBO(sim.width, sim.height, gl.LINEAR)
      dye = createDoubleFBO(dyeRes.width, dyeRes.height, gl.LINEAR)
      divergence = createFBO(sim.width, sim.height, gl.NEAREST)
      curl = createFBO(sim.width, sim.height, gl.NEAREST)
      pressure = createDoubleFBO(sim.width, sim.height, gl.NEAREST)
    }

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const w = Math.max(2, Math.floor(canvas.clientWidth * dpr))
      const h = Math.max(2, Math.floor(canvas.clientHeight * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        return true
      }
      return false
    }

    const correctRadius = (radius) => {
      const aspect = canvas.width / canvas.height
      return aspect > 1 ? radius * aspect : radius
    }
    const correctDeltaX = (delta) => {
      const aspect = canvas.width / canvas.height
      return aspect < 1 ? delta * aspect : delta
    }
    const correctDeltaY = (delta) => {
      const aspect = canvas.width / canvas.height
      return aspect > 1 ? delta / aspect : delta
    }

    // ---- splats ----
    const splat = (x, y, dx, dy, rgb, amount) => {
      const aspect = canvas.width / canvas.height
      const radius = correctRadius(params.RADIUS)
      splatP.bind()
      gl.uniform1i(splatP.u.uTarget, velocity.read.attach(0))
      gl.uniform1f(splatP.u.aspectRatio, aspect)
      gl.uniform2f(splatP.u.point, x, y)
      gl.uniform4f(splatP.u.color, dx, dy, 0, 0)
      gl.uniform1f(splatP.u.radius, radius)
      blit(velocity.write)
      velocity.swap()

      splatP.bind()
      gl.uniform1i(splatP.u.uTarget, dye.read.attach(0))
      gl.uniform1f(splatP.u.aspectRatio, aspect)
      gl.uniform2f(splatP.u.point, x, y)
      gl.uniform4f(splatP.u.color, rgb[0] * amount, rgb[1] * amount, rgb[2] * amount, amount)
      gl.uniform1f(splatP.u.radius, radius)
      blit(dye.write)
      dye.swap()
    }

    // ---- simulation step ----
    const step = (dt) => {
      gl.disable(gl.BLEND)

      curlP.bind()
      gl.uniform2f(curlP.u.texelSize, velocity.texelSizeX, velocity.texelSizeY)
      gl.uniform1i(curlP.u.uVelocity, velocity.read.attach(0))
      blit(curl)

      vortP.bind()
      gl.uniform2f(vortP.u.texelSize, velocity.texelSizeX, velocity.texelSizeY)
      gl.uniform1i(vortP.u.uVelocity, velocity.read.attach(0))
      gl.uniform1i(vortP.u.uCurl, curl.attach(1))
      gl.uniform1f(vortP.u.curl, params.CURL)
      gl.uniform1f(vortP.u.dt, dt)
      blit(velocity.write)
      velocity.swap()

      divP.bind()
      gl.uniform2f(divP.u.texelSize, velocity.texelSizeX, velocity.texelSizeY)
      gl.uniform1i(divP.u.uVelocity, velocity.read.attach(0))
      blit(divergence)

      clearP.bind()
      gl.uniform1i(clearP.u.uTexture, pressure.read.attach(0))
      gl.uniform1f(clearP.u.value, params.PRESSURE)
      blit(pressure.write)
      pressure.swap()

      pressureP.bind()
      gl.uniform2f(pressureP.u.texelSize, velocity.texelSizeX, velocity.texelSizeY)
      gl.uniform1i(pressureP.u.uDivergence, divergence.attach(0))
      for (let i = 0; i < params.ITERS; i++) {
        gl.uniform1i(pressureP.u.uPressure, pressure.read.attach(1))
        blit(pressure.write)
        pressure.swap()
      }

      gradientP.bind()
      gl.uniform2f(gradientP.u.texelSize, velocity.texelSizeX, velocity.texelSizeY)
      gl.uniform1i(gradientP.u.uPressure, pressure.read.attach(0))
      gl.uniform1i(gradientP.u.uVelocity, velocity.read.attach(1))
      blit(velocity.write)
      velocity.swap()

      advectP.bind()
      gl.uniform2f(advectP.u.texelSize, velocity.texelSizeX, velocity.texelSizeY)
      gl.uniform1i(advectP.u.uVelocity, velocity.read.attach(0))
      gl.uniform1i(advectP.u.uSource, velocity.read.attach(0))
      gl.uniform1f(advectP.u.dt, dt)
      gl.uniform1f(advectP.u.dissipation, params.VELOCITY)
      blit(velocity.write)
      velocity.swap()

      gl.uniform2f(advectP.u.texelSize, dye.texelSizeX, dye.texelSizeY)
      gl.uniform1i(advectP.u.uVelocity, velocity.read.attach(0))
      gl.uniform1i(advectP.u.uSource, dye.read.attach(1))
      gl.uniform1f(advectP.u.dissipation, params.DENSITY)
      blit(dye.write)
      dye.swap()
    }

    const render = () => {
      gl.disable(gl.BLEND)
      displayP.bind()
      gl.uniform1i(displayP.u.uTexture, dye.read.attach(0))
      blit(null)
    }

    // ---- pointer input ----
    let colorIndex = 0
    let colorTimer = 0
    let lastX = null
    let lastY = null

    const toUv = (clientX, clientY) => ({
      x: clientX / window.innerWidth,
      y: 1 - clientY / window.innerHeight,
    })

    const onMove = (e) => {
      if (e.pointerType === 'touch' && !e.isPrimary) return
      const { x, y } = toUv(e.clientX, e.clientY)
      if (lastX === null) {
        lastX = x
        lastY = y
        return
      }
      const dx = correctDeltaX(x - lastX)
      const dy = correctDeltaY(y - lastY)
      lastX = x
      lastY = y
      if (Math.abs(dx) + Math.abs(dy) < 0.0002) return
      splat(x, y, dx * params.FORCE, dy * params.FORCE, PALETTE[colorIndex], 0.42)
    }

    const onDown = (e) => {
      const { x, y } = toUv(e.clientX, e.clientY)
      lastX = x
      lastY = y
      colorIndex = (colorIndex + 1) % PALETTE.length
      colorTimer = 0
      for (let i = 0; i < params.BURST; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = 260 + Math.random() * 340
        const rgb = PALETTE[(colorIndex + i) % PALETTE.length]
        splat(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, rgb, 1.15)
      }
    }

    const onUp = () => {
      lastX = null
      lastY = null
    }

    // ---- hover tag (desktop only) ----
    let tx = window.innerWidth / 2
    let ty = window.innerHeight / 2
    let cx = tx
    let cy = ty
    let hover = false

    const onOver = (e) => {
      if (!tag) return
      const t = e.target
      const hit = t && t.closest && t.closest('a, button, [role="button"]')
      hover = !!hit
      if (hit) {
        let label = 'VIEW'
        if (hit.tagName === 'BUTTON' || hit.getAttribute('role') === 'button') label = 'OPEN'
        if (hit.tagName === 'A' && (hit.getAttribute('href') || '').startsWith('mailto:')) label = 'MAIL'
        if (hit.dataset.cursorLabel) label = hit.dataset.cursorLabel
        tag.textContent = label
      }
    }
    const onTagMove = (e) => {
      tx = e.clientX
      ty = e.clientY
    }

    // ---- start ----
    document.documentElement.classList.add('splash-on')
    resizeCanvas()
    try {
      initFramebuffers()
    } catch (err) {
      console.warn('[splash cursor] init failed:', err && err.message)
      return
    }
    if (fine) document.documentElement.classList.add('cursor-on')

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('pointercancel', onUp, { passive: true })
    if (fine) {
      window.addEventListener('mousemove', onTagMove, { passive: true })
      document.addEventListener('mouseover', onOver)
    }

    let raf = 0
    let lastTime = performance.now()
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.033)
      lastTime = now
      if (resizeCanvas()) initFramebuffers()
      colorTimer += dt
      if (colorTimer > 0.55) {
        colorTimer = 0
        colorIndex = (colorIndex + 1) % PALETTE.length
      }
      step(dt)
      render()
      if (fine && tag) {
        cx += (tx - cx) * 0.28
        cy += (ty - cy) * 0.28
        tag.style.transform = `translate3d(${cx + 34}px, ${cy + 16}px, 0) scale(${hover ? 1 : 0.85})`
        tag.classList.toggle('is-hover', hover)
      }
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('splash-on')
      document.documentElement.classList.remove('cursor-on')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      window.removeEventListener('mousemove', onTagMove)
      document.removeEventListener('mouseover', onOver)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="splash-cursor" aria-hidden="true" />
      <div ref={tagRef} className="cursor-tag" aria-hidden="true">
        VIEW
      </div>
    </>
  )
}
