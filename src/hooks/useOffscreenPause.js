import { useEffect } from 'react'

/** Pauses CSS animations inside matching elements while they are out of view. */
export function useOffscreenPause(selector) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.target.classList.toggle('fx-offscreen', !en.isIntersecting)),
      { rootMargin: '15% 0px' }
    )
    document.querySelectorAll(selector).forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [selector])
}
