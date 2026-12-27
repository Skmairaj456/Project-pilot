import { useEffect, useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import RocketMark from '../fx/RocketMark'
import { prefersReducedMotion } from '../../lib/smooth'
import { createFollower } from '../../lib/follow'

const WORD = 'PILOT'
const DOOR = WORD.indexOf('I')
const DARK = '#1a1a1a'
const LIGHT = '#f5f4f1'

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const range = (v, a, b) => clamp01((v - a) / (b - a))
const easeOut = (t) => 1 - (1 - t) ** 3
const easeInOut = (t) => t * t * (3 - 2 * t)

// The zoom runs over this slice of the pinned scroll; the rest is a beat on the far side.
const ZOOM_FROM = 0.04
const ZOOM_TO = 0.84

/**
 * Scroll-driven fly-through: the "I" in PILOT is a doorway. The camera flies into it and
 * the scene on the other side (real DOM, underneath the canvas) opens up.
 *
 * Every frame is a pure function of the (smoothed) scroll position, so it plays identically in reverse.
 * It is drawn on a canvas because scaling live text re-rasterises it at every zoom step.
 */
export default function Warp() {
  const section = useRef(null)
  const canvasRef = useRef(null)
  const meta = useRef(null)
  const side = useRef(null)
  const inside = useRef(null)
  const rocket = useRef(null)

  useEffect(() => {
    const sec = section.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = prefersReducedMotion()
    let W = 0, H = 0, dpr = 1, font = '', glyphs = [], door = null, maxZoom = 1, stars = []
    let enter = reduce ? 1 : 0, progress = 0, alive = true

    const measure = () => {
      W = canvas.clientWidth
      H = canvas.clientHeight
      if (!W || !H) return
      // cap the backing store so 4K / high-density screens stay fluid
      dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(5e6 / (W * H)))
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)

      const size = Math.min(W * 0.3, 480, H * 0.62)
      font = `700 ${size}px Geist, system-ui, sans-serif`
      ctx.font = font
      const track = -0.06 * size
      const widths = [...WORD].map((ch) => ctx.measureText(ch).width + track)
      const i = ctx.measureText('I')
      const cap = i.actualBoundingBoxAscent
      const base = H / 2 + cap / 2
      let x = (W - (widths.reduce((a, b) => a + b, 0) - track)) / 2
      glyphs = widths.map((w, k) => {
        const g = { ch: WORD[k], x, w: w - track, k }
        x += w
        return g
      })
      const left = glyphs[DOOR].x - i.actualBoundingBoxLeft
      const right = glyphs[DOOR].x + i.actualBoundingBoxRight
      door = { x: (left + right) / 2, y: base - cap / 2, w: right - left, h: cap, base }
      maxZoom = Math.max(W / door.w, H / door.h) * 1.12

      // deterministic star field: same sky on the way in and on the way back
      let seed = 7
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
      stars = Array.from({ length: W < 768 ? 70 : 150 }, () => ({
        a: rnd() * Math.PI * 2,
        r: (0.06 + rnd() * 0.94) * Math.hypot(W, H) * 0.6,
        d: 0.25 + rnd() * 0.6,
        o: 0.2 + rnd() * 0.6,
        c: rnd(),
      }))
      draw()
    }

    const draw = () => {
      if (!door) return
      const t = range(progress, ZOOM_FROM, ZOOM_TO)
      const z = t ** 1.25
      const open = t >= 1
      // exponential zoom = constant perceived speed, in both directions
      const s = Math.exp(Math.log(maxZoom) * z)

      // DOM layers
      const metaIn = range(enter, 0.7, 1) * (1 - range(progress, 0.02, 0.16))
      meta.current.style.opacity = metaIn
      side.current.style.opacity = metaIn
      const show = reduce ? 0 : easeInOut(range(t, 0.62, 0.95))
      inside.current.style.opacity = show
      inside.current.style.transform = `scale(${0.82 + 0.18 * show})`
      const fly = easeOut(range(t, 0.66, 1))
      rocket.current.style.transform = `translate(${(1 - fly) * -90}px, ${(1 - fly) * 90}px)`

      // the header reads this to pick light or dark text
      const theme = t > 0.9 ? 'light' : 'dark'
      if (sec.dataset.theme !== theme) {
        sec.dataset.theme = theme
        // the zoom can settle after scrolling has stopped, so tell the header to look again
        window.dispatchEvent(new Event('themechange'))
      }
      // shows only if a phone's viewport ever outgrows the sticky scene
      sec.style.backgroundColor = open ? LIGHT : DARK
      canvas.style.visibility = open ? 'hidden' : 'visible'
      if (open) return

      // the door drifts to the centre of the screen as we approach
      const pan = easeInOut(range(z, 0, 0.7))
      const px = door.x + (W / 2 - door.x) * pan
      const py = door.y + (H / 2 - door.y) * pan
      const dw = door.w * s, dh = door.h * s

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalAlpha = 1
      ctx.fillStyle = DARK
      ctx.fillRect(0, 0, W, H)

      // light spilling out of the doorway
      const glowR = Math.max(W, H) * (0.3 + 0.5 * z)
      const glow = ctx.createRadialGradient(px, py, 0, px, py, glowR)
      glow.addColorStop(0, 'rgba(242,161,46,.34)')
      glow.addColorStop(0.45, 'rgba(59,139,235,.12)')
      glow.addColorStop(1, 'rgba(26,26,26,0)')
      ctx.globalAlpha = enter * (0.35 + 0.65 * z)
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, W, H)

      // stars stretch into streaks as the zoom builds
      const trail = 0.02 + 0.4 * z
      ctx.lineCap = 'round'
      for (const st of stars) {
        const far = st.r * s ** st.d
        const near = far / (1 + trail * st.d)
        const cos = Math.cos(st.a), sin = Math.sin(st.a)
        const x1 = px + cos * near, y1 = py + sin * near
        if (x1 < 0 || y1 < 0 || x1 > W || y1 > H) continue
        ctx.globalAlpha = st.o * enter * (0.35 + 0.65 * Math.min(1, z * 2))
        ctx.strokeStyle = st.c > 0.82 ? '#f2a12e' : st.c < 0.16 ? '#3b8beb' : '#e8e2d9'
        ctx.lineWidth = 1 + st.d * (0.6 + z)
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(px + cos * far, py + sin * far)
        ctx.stroke()
      }

      // letters, skipping any that have already flown past the camera
      ctx.font = font
      ctx.fillStyle = LIGHT
      for (const g of glyphs) {
        const x0 = px + (g.x - door.x) * s
        if (g.k === DOOR || x0 > W || x0 + g.w * s < 0) continue
        const rise = easeOut(range(enter, 0.3 + g.k * 0.07, 0.72 + g.k * 0.07))
        ctx.globalAlpha = rise
        ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * x0, dpr * (py + (door.base - door.y) * s + (1 - rise) * door.h * 0.6))
        ctx.fillText(g.ch, 0, 0)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // the doorway: cut a hole to the scene behind, tinted with the brand gradient until we arrive
      const rise = easeOut(range(enter, 0.3 + DOOR * 0.07, 0.72 + DOOR * 0.07))
      const x = px - dw / 2, y = py - dh / 2 + (1 - rise) * door.h * 0.6
      ctx.globalAlpha = 1
      if (rise >= 1) ctx.clearRect(x, y, dw, dh)
      const tint = rise * (1 - easeInOut(range(z, 0.25, 0.75)))
      if (tint > 0) {
        const grad = ctx.createLinearGradient(x, y + dh, x + dw, y)
        grad.addColorStop(0, '#3b8beb')
        grad.addColorStop(0.5, '#d4b58c')
        grad.addColorStop(1, '#f2a12e')
        ctx.globalAlpha = tint
        ctx.fillStyle = grad
        ctx.fillRect(x, y, dw, dh)
      }
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(canvas)
    document.fonts?.load('700 100px Geist', WORD).then(() => alive && measure()).catch(() => {})

    const entering = createFollower((v) => { enter = v; draw() })
    const zooming = createFollower((v) => { progress = v; draw() })
    const triggers = reduce ? [] : [
      ScrollTrigger.create({
        trigger: sec, start: 'top bottom', end: 'top top',
        onUpdate: (st) => entering.set(st.progress),
        onRefresh: (st) => entering.snap(st.progress),
      }),
      ScrollTrigger.create({
        trigger: sec, start: 'top top', end: 'bottom bottom',
        onUpdate: (st) => zooming.set(st.progress),
        onRefresh: (st) => zooming.snap(st.progress),
      }),
    ]
    return () => {
      alive = false
      ro.disconnect()
      entering.stop()
      zooming.stop()
      triggers.forEach((t) => t.kill())
    }
  }, [])

  return (
    <section
      ref={section}
      data-theme="dark"
      className="relative h-[290lvh] motion-reduce:h-[100lvh] bg-charcoal"
      aria-label="Your digital co-pilot"
    >
      <div className="sticky top-0 h-[100lvh] overflow-hidden bg-platinum">
        {/* the far side of the door */}
        <div ref={inside} className="absolute inset-0 grid place-items-center text-center text-charcoal opacity-0 will-change-transform motion-reduce:hidden">
          <div className="fx-wrap">
            <span ref={rocket} className="inline-block will-change-transform"><RocketMark size={92} /></span>
            <p className="fx-display mt-6" style={{ fontSize: 'clamp(3.25rem, 10vw, 10rem)', lineHeight: 0.9 }}>
              Welcome <span className="fx-serif">aboard.</span>
            </p>
            <p className="mt-7 text-graphite/85 text-[16px] sm:text-[19px] leading-relaxed max-w-[36ch] mx-auto [text-wrap:balance]">
              You bring the destination. We build what gets you there.
            </p>
          </div>
        </div>

        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" role="img" aria-label="Pilot" />

        <div ref={meta} className="absolute inset-x-0 top-[17%] text-center fx-mono text-cream/70 pointer-events-none opacity-0 motion-reduce:opacity-100">
          Meet your digital co—
        </div>
        <div ref={side} className="absolute inset-x-0 top-[100svh] -translate-y-[calc(100%+1.75rem)] pointer-events-none opacity-0 motion-reduce:hidden">
          <div className="fx-wrap flex justify-between fx-mono text-cream/70">
            <span>ALT 35,000 FT</span>
            <span className="hidden sm:inline">Keep scrolling to step inside</span>
            <span>SPD 0.82 MACH</span>
          </div>
        </div>
      </div>
    </section>
  )
}
