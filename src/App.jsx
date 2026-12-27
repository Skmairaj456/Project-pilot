import { useState, useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { gsap } from 'gsap'
import { useGsapScroll } from './hooks/useGsapScroll'
import Home from './Home'
import Book from './pages/Book'
import Contact from './pages/Contact'
import CaseStudy from './pages/CaseStudy'
import Founder from './pages/Founder'
import Service from './pages/Service'
import NotFound from './pages/NotFound'
import RocketMark from './components/fx/RocketMark'
import { scrollTo, prefersReducedMotion } from './lib/smooth'
import { getPage, saveScroll, setRestoreY } from './lib/router'
import { applySeo } from './lib/seo'

function Page({ page }) {
  switch (page.name) {
    case 'home': return <Home />
    case 'book': return <Book />
    case 'contact': return <Contact />
    case 'work': return <CaseStudy key={page.slug} slug={page.slug} />
    case 'service': return <Service key={page.slug} slug={page.slug} />
    case 'portfolio': return <Founder />
    default: return <NotFound />
  }
}

/** `path` is only passed when the page is rendered to HTML at build time. */
export default function App({ path }) {
  useGsapScroll()
  const [page, setPage] = useState(() => {
    if (path) return getPage(path)
    setRestoreY(window.history.state?.y)
    return getPage(window.location.pathname)
  })
  const curtain = useRef(null)

  useEffect(() => applySeo(window.location.pathname), [page])

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    let busy = false
    let here = window.location.pathname

    // After the first internal move the intro has done its job
    const skipIntro = () => { try { sessionStorage.setItem('pp-preloaded', '1') } catch { /* private mode */ } }

    const show = (url) => {
      skipIntro()
      window.scrollTo(0, 0)
      here = url.pathname
      flushSync(() => setPage(getPage(url.pathname)))
      document.getElementById('main')?.focus({ preventScroll: true })
    }

    const navigate = (url) => {
      if (busy) return
      saveScroll()
      const commit = () => {
        window.history.pushState(null, '', url.pathname + url.search + url.hash)
        setRestoreY(null)
        show(url)
      }
      if (prefersReducedMotion()) return commit()
      busy = true
      const el = curtain.current
      gsap.timeline({ onComplete: () => { busy = false } })
        .set(el, { visibility: 'visible', clipPath: 'inset(100% 0% 0% 0%)' })
        .fromTo(el.firstChild, { y: 90, x: -90, opacity: 0 }, { y: 0, x: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }, 0.05)
        .to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.45, ease: 'power3.inOut' }, 0)
        .call(commit)
        .to(el.firstChild, { y: -140, x: 140, opacity: 0, duration: 0.5, ease: 'power3.in' }, '+=0.12')
        .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.55, ease: 'power3.inOut' }, '<0.1')
        .set(el, { visibility: 'hidden' })
    }

    const onPop = (e) => {
      const url = new URL(window.location.href)
      const y = e.state?.y
      if (url.pathname === here) {
        scrollTo(y ?? (url.hash ? url.hash : 0))
        return
      }
      setRestoreY(y)
      show(url)
    }

    const onClick = (e) => {
      const link = e.target.closest?.('a')
      if (!link || !link.href || link.target === '_blank' || link.hasAttribute('download')) return
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const url = new URL(link.href)
      if (url.origin !== window.location.origin) return
      if (url.pathname === window.location.pathname) {
        const target = !url.hash || url.hash === '#top' ? 0 : document.getElementById(url.hash.slice(1))
        if (target === null) return
        e.preventDefault()
        saveScroll()
        if (url.hash && url.hash !== window.location.hash) window.history.pushState(null, '', url.hash)
        scrollTo(target)
        return
      }
      if (getPage(url.pathname).name === 'notFound') return
      e.preventDefault()
      navigate(url)
    }

    window.addEventListener('popstate', onPop)
    window.addEventListener('pagehide', saveScroll)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('pagehide', saveScroll)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <>
      <a href="#main" className="pp-skip">Skip to content</a>
      <Page page={page} />
      <div ref={curtain} className="pp-curtain" aria-hidden="true"><span><RocketMark size={96} /></span></div>
    </>
  )
}
