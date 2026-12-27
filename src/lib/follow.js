import { gsap } from 'gsap'

/**
 * Glides a 0–1 value towards the scroll position instead of jumping with it.
 *
 * Fingers move a page in bursts: drag, pause, drag. Animation tied straight to the scroll
 * freezes and leaps with them. This is a critically damped spring, so it eases into motion,
 * eases to rest and never overshoots. It is exact for any frame length and sleeps when settled.
 */
export function createFollower(onChange) {
  // touch scrolling arrives raw; a mouse wheel is already smoothed by Lenis and needs less
  const stiffness = window.matchMedia('(pointer: coarse)').matches ? 11 : 24
  let value = 0, velocity = 0, goal = 0, running = false

  const tick = (_, delta) => {
    const dt = Math.min(delta, 100) / 1000
    const offset = value - goal
    const push = (velocity + stiffness * offset) * dt
    const decay = Math.exp(-stiffness * dt)
    value = goal + (offset + push) * decay
    velocity = (velocity - stiffness * push) * decay
    if (Math.abs(value - goal) < 0.0002 && Math.abs(velocity) < 0.002) {
      value = goal
      stop()
    }
    onChange(value)
  }
  const stop = () => {
    velocity = 0
    running = false
    gsap.ticker.remove(tick)
  }

  return {
    set(next) {
      goal = next
      if (running || goal === value) return
      running = true
      gsap.ticker.add(tick)
    },
    /** Go there at once: first layout, resizes, returning to a saved position. */
    snap(next) {
      stop()
      value = goal = next
      onChange(value)
    },
    stop,
  }
}
