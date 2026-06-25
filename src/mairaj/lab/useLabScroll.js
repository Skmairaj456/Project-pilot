import { useEffect, useRef } from 'react'
import { useMotionValue, useScroll } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Drives scroll progress + GSAP scrub animations for the continuous lab corridor.
 * No blur on content — opacity and position only.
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
      gsap.to(cameraRef.current, {
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.4,
        },
        y: () => -window.innerHeight * 0.06,
        ease: 'none',
      })

      gsap.utils.toArray('.lab-morph-out').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 1, scale: 1 },
          {
            opacity: 0,
            scale: 0.96,
            ease: 'power1.in',
            scrollTrigger: {
              trigger: el,
              start: 'top 18%',
              end: 'top -5%',
              scrub: 1,
            },
          }
        )
      })

      gsap.utils.toArray('.lab-morph-in').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              end: 'top 45%',
              scrub: 1.2,
            },
          }
        )
      })

      const character = rootRef.current.querySelector('.lab-character')
      if (character) {
        gsap.to(character, {
          opacity: 0,
          y: -40,
          scale: 0.96,
          ease: 'power1.in',
          scrollTrigger: {
            trigger: character,
            start: 'top top',
            end: 'bottom 30%',
            scrub: 1,
          },
        })
      }

      gsap.utils.toArray('.lab-floating-proto').forEach((el, i) => {
        gsap.to(el, {
          y: 120 + i * 30,
          x: (i % 2 === 0 ? -1 : 1) * 40,
          scale: 0.7,
          opacity: 0,
          ease: 'power1.inOut',
          scrollTrigger: {
            trigger: rootRef.current.querySelector('[data-beat="studio"]'),
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5,
          },
        })
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return { rootRef, cameraRef, scrollProgress, scrollYProgress }
}
