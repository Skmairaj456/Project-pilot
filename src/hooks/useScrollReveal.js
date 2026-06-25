import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Scroll-scrubbed reveal — motion stays tied to scroll position (fluid on scroll up/down).
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const {
    y = 18,
    start = 'top 92%',
    end = 'top 62%',
    scrub = true,
  } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const anim = gsap.fromTo(
      el,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start,
          end,
          scrub,
        },
      }
    )

    return () => {
      anim.kill()
      anim.scrollTrigger?.kill()
    }
  }, [y, start, end, scrub])

  return ref
}
