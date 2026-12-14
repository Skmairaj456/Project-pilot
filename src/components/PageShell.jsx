import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { startSmooth, stopSmooth } from '../lib/smooth'
import { getRestoreY } from '../lib/router'
import Cursor from './fx/Cursor'
import Header from './Header'
import Footer from './home/Footer'

/** Chrome shared by every page except the homepage, which adds its own intro. */
export default function PageShell({ children }) {
  useEffect(() => {
    const y = getRestoreY()
    if (y) window.scrollTo(0, y)
    startSmooth()
    ScrollTrigger.refresh()
    return () => stopSmooth()
  }, [])
  return (
    <>
      <Cursor />
      <div className="fx-grain" aria-hidden="true" />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
    </>
  )
}
