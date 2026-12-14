import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const INTERACTIVE = '[data-cursor], a, button, [role="button"], input, textarea, select, label'

/** Blend-mode cursor: ring + dot. `data-cursor="View"` on any element shows a label bubble. */
export default function Cursor() {
  const ring = useRef(null)
  const dot = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState('')
  const [label, setLabel] = useState('')

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setEnabled(fine && !reduce)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('has-cursor')
    gsap.set([ring.current, dot.current], { xPercent: -50, yPercent: -50 })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08, ease: 'power3' })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.08, ease: 'power3' })
    let visible = false

    const onMove = (e) => {
      if (!visible) {
        gsap.set([ring.current, dot.current], { x: e.clientX, y: e.clientY })
        gsap.to([ring.current, dot.current], { opacity: 1, duration: 0.3 })
        visible = true
      }
      rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY)
      const t = e.target instanceof Element ? e.target.closest(INTERACTIVE) : null
      if (!t) { setMode(''); setLabel(''); return }
      const custom = t.getAttribute('data-cursor')
      if (custom) { setMode('label'); setLabel(custom) }
      else if (t.matches('input, textarea, select')) { setMode('text'); setLabel('') }
      else { setMode('hover'); setLabel('') }
    }
    const onLeave = () => { gsap.to([ring.current, dot.current], { opacity: 0, duration: 0.3 }); visible = false }
    const onDown = () => ring.current?.classList.add('is-down')
    const onUp = () => ring.current?.classList.remove('is-down')

    window.addEventListener('mousemove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    return () => {
      root.classList.remove('has-cursor')
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <>
      <div ref={ring} className="cursor-ring" data-mode={mode} aria-hidden="true">
        <span className="cursor-label">{label}</span>
      </div>
      <div ref={dot} className="cursor-dot" data-mode={mode} aria-hidden="true" />
    </>
  )
}
