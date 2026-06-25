import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/** Shared ScrollTrigger tuning for smoother scroll-linked motion site-wide. */
export function useGsapScroll() {
  useEffect(() => {
    ScrollTrigger.config({ limitCallbacks: true })

    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotion = () => ScrollTrigger.refresh()
    mq.addEventListener('change', onMotion)

    return () => {
      window.removeEventListener('load', onLoad)
      mq.removeEventListener('change', onMotion)
    }
  }, [])
}
