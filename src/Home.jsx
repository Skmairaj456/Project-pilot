import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { startSmooth, stopSmooth, scrollTo } from './lib/smooth'
import { getRestoreY } from './lib/router'
import { useOffscreenPause } from './hooks/useOffscreenPause'
import Preloader, { shouldSkipPreloader } from './components/fx/Preloader'
import Cursor from './components/fx/Cursor'
import ScrollProgress from './components/ScrollProgress'
import Header from './components/Header'
import Hero from './components/home/Hero'
import Marquee from './components/home/Marquee'
import Warp from './components/home/Warp'
import Manifesto from './components/home/Manifesto'
import Services from './components/home/Services'
import Work from './components/home/Work'
import Process from './components/home/Process'
import WhyUs from './components/home/WhyUs'
import Testimonials from './components/home/Testimonials'
import FAQ from './components/home/FAQ'
import CTA from './components/home/CTA'
import Footer from './components/home/Footer'

export default function Home() {
  useOffscreenPause('main section, footer')
  const [skip] = useState(shouldSkipPreloader)
  const [ready, setReady] = useState(skip)
  const [loaderGone, setLoaderGone] = useState(skip)

  useEffect(() => {
    startSmooth()
    return () => stopSmooth()
  }, [])

  useEffect(() => {
    if (!loaderGone) return
    ScrollTrigger.refresh()
    const y = getRestoreY()
    if (y) {
      scrollTo(y, { immediate: true })
      return
    }
    const hash = window.location.hash
    if (hash && hash !== '#top') {
      const id = setTimeout(() => scrollTo(hash, { immediate: true }), 80)
      return () => clearTimeout(id)
    }
  }, [loaderGone])

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(onLoad)
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])

  return (
    <>
      {!loaderGone && <Preloader onReveal={() => setReady(true)} onDone={() => setLoaderGone(true)} />}
      <Cursor />
      <ScrollProgress />
      <div className="fx-grain" aria-hidden="true" />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero ready={ready} />
        <Marquee />
        <Warp />
        <Manifesto />
        <Services />
        <Work />
        <Process />
        <WhyUs />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
