import { useEffect, useRef } from 'react'

const CHAMPAGNE = [212, 196, 168]
const ORANGE = [245, 155, 92]

/**
 * Interactive "terrain" of pixel dots: waves drift on their own, dots part around the
 * pointer, and a click/tap sends a shockwave. Wanders on its own when idle (and on touch).
 */
export default function HeroField({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, dots = [], raf = 0, running = false
    const gap = window.innerWidth < 640 ? 20 : 24
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, last: -1e9 }
    const ripples = []

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width; h = r.height
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = []
      for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) dots.push(x, y)
      if (!running) draw(performance.now())
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      if (t - mouse.last > 2500) {
        mouse.tx = w * (0.62 + 0.26 * Math.sin(t * 0.00031))
        mouse.ty = h * (0.5 + 0.28 * Math.sin(t * 0.00043 + 1.3))
      }
      mouse.x += (mouse.tx - mouse.x) * 0.09
      mouse.y += (mouse.ty - mouse.y) * 0.09
      const R = Math.min(200, w * 0.22)

      for (let i = ripples.length - 1; i >= 0; i--) if ((t - ripples[i].t) > 1800) ripples.splice(i, 1)

      for (let i = 0; i < dots.length; i += 2) {
        const gx = dots[i], gy = dots[i + 1]
        const wave = Math.sin(gx * 0.0105 + t * 0.00065) * Math.cos(gy * 0.0125 - t * 0.0005)
        let x = gx, y = gy + wave * 7
        const dx = x - mouse.x, dy = y - mouse.y
        const d = Math.sqrt(dx * dx + dy * dy) || 1
        let f = 0
        if (d < R) {
          f = 1 - d / R; f *= f
          x += (dx / d) * f * 30; y += (dy / d) * f * 30
        }
        let rf = 0
        for (let k = 0; k < ripples.length; k++) {
          const rp = ripples[k]
          const age = (t - rp.t) / 1000
          const rdx = gx - rp.x, rdy = gy - rp.y
          const rd = Math.sqrt(rdx * rdx + rdy * rdy) || 1
          const diff = Math.abs(rd - age * 620)
          if (diff < 70) {
            const s = (1 - diff / 70) * Math.max(0, 1 - age / 1.8)
            if (s > rf) rf = s
            x += (rdx / rd) * s * 16; y += (rdy / rd) * s * 16
          }
        }
        const k = Math.min(1, Math.max(f, rf))
        const a = 0.12 + (wave + 1) * 0.14 + k * 0.75
        const size = 1 + (wave + 1) * 0.45 + k * 2
        const r = CHAMPAGNE[0] + (ORANGE[0] - CHAMPAGNE[0]) * k
        const g = CHAMPAGNE[1] + (ORANGE[1] - CHAMPAGNE[1]) * k
        const b = CHAMPAGNE[2] + (ORANGE[2] - CHAMPAGNE[2]) * k
        ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${a.toFixed(3)})`
        ctx.fillRect(x - size / 2, y - size / 2, size, size)
      }
      if (running) raf = requestAnimationFrame(draw)
    }

    const start = () => { if (!running && !reduce) { running = true; raf = requestAnimationFrame(draw) } }
    const stop = () => { running = false; cancelAnimationFrame(raf) }

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left, y = e.clientY - r.top
      if (x < 0 || y < 0 || x > r.width || y > r.height) return
      mouse.tx = x; mouse.ty = y; mouse.last = performance.now()
    }
    const onDown = (e) => {
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left, y = e.clientY - r.top
      if (x < 0 || y < 0 || x > r.width || y > r.height) return
      if (e.target instanceof Element && e.target.closest('a, button')) return
      ripples.push({ x, y, t: performance.now() })
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([en]) => (en.isIntersecting ? start() : stop()))
    io.observe(canvas)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    // opening shockwave
    setTimeout(() => ripples.push({ x: w * 0.62, y: h * 0.5, t: performance.now() }), 600)

    return () => {
      stop(); ro.disconnect(); io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [])

  return <canvas ref={canvasRef} className={`block w-full h-full ${className}`} aria-hidden="true" />
}
