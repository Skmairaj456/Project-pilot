import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis = null
let tick = null

const GLIDE = { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) }

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Start Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in sync. */
export function startSmooth() {
  if (lenis || prefersReducedMotion()) return lenis
  lenis = new Lenis({
    // lerp follows the wheel continuously; a fixed duration restarts its easing on every notch
    lerp: 0.12,
    smoothWheel: true,
  })
  lenis.on('scroll', ScrollTrigger.update)
  tick = (time) => lenis && lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export function stopSmooth() {
  if (!lenis) return
  gsap.ticker.remove(tick)
  lenis.destroy()
  lenis = null
}

/** Scroll to an element, selector, or pixel position. */
export function scrollTo(target, opts = {}) {
  if (typeof target === 'number' || target === '#top') {
    const y = target === '#top' ? 0 : target
    if (lenis) lenis.scrollTo(y, { ...GLIDE, ...opts })
    else window.scrollTo({ top: y, behavior: opts.immediate ? 'auto' : 'smooth' })
    return
  }
  const found = typeof target === 'string' ? document.querySelector(target) : target
  if (!found) return
  // a pinned section moves within its spacer, so the spacer marks where it really starts
  const el = found.closest('.pin-spacer') || found
  const offset = -Number(found.dataset.scrollGap || 0)
  if (lenis) lenis.scrollTo(el, { ...GLIDE, offset, ...opts })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: opts.immediate ? 'auto' : 'smooth' })
}

export function lockScroll(on) {
  if (lenis) (on ? lenis.stop() : lenis.start())
  document.documentElement.style.overflow = on ? 'hidden' : ''
}
