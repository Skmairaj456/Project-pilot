import { useEffect, useRef } from 'react'
import { useMotionValue, useScroll } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Drives scroll progress + GSAP scrub animations for the continuous lab corridor.
 */
export function useLabScroll() {
  const rootRef = useRef(null)
  const cameraRef = useRef(null)
  const scrollProgress = useMotionValue(0)

  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ['start start', 'end end'],
  })

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => scrollProgress.set(v))
    return unsub
  }, [scrollYProgress, scrollProgress])

  useEffect(() => {
    if (!rootRef.current || !cameraRef.current) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.lab-morph-out').forEach((el) => {
        if (el.closest('[data-beat="studio"]')) return
        gsap.fromTo(
          el,
          { opacity: 1 },
          {
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 16%',
              end: 'top -4%',
              scrub: true,
            },
          }
        )
      })

      gsap.utils.toArray('.lab-morph-in').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 98%',
              end: 'top 58%',
              scrub: true,
            },
          }
        )
      })

      const studio = rootRef.current.querySelector('[data-beat="studio"]')
      const studioFade = studio?.querySelector('.lab-studio-fade')
      if (studio && studioFade) {
        gsap.fromTo(
          studioFade,
          { opacity: 1 },
          {
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: studio,
              start: '58% top',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      }
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return { rootRef, cameraRef, scrollProgress, scrollYProgress }
}
