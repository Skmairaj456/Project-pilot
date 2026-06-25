import { useState, useEffect, lazy, Suspense } from 'react'
import { useGsapScroll } from './hooks/useGsapScroll'
import ScrollProgress from './components/ScrollProgress'
import Header from './components/Header'
import Hero from './components/Hero'
import Positioning from './components/Positioning'
import TrustedBy from './components/TrustedBy'
import WhatWeDo from './components/WhatWeDo'
import WhyChooseUs from './components/WhyChooseUs'
import HowWeWork from './components/HowWeWork'
import TrustSignals from './components/TrustSignals'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import BookingForm from './components/BookingForm'

const MairajPortfolio = lazy(() => import('./mairaj/MairajPortfolio'))

function getPageFromPath(path) {
  if (path === '/book' || path === '/book/') return 'book'
  if (path === '/portfolio' || path === '/portfolio/') return 'portfolio'
  return 'home'
}

function preloadPortfolioAssets() {
  if (document.querySelector('link[data-preload="founder-v2"]')) return
  const link = document.createElement('link')
  link.rel = 'preload'
  link.as = 'image'
  link.href = '/founder-v2.webp'
  link.type = 'image/webp'
  link.dataset.preload = 'founder-v2'
  document.head.appendChild(link)
}

export default function App() {
  useGsapScroll()
  const [currentPage, setCurrentPage] = useState('home')

  useEffect(() => {
    const handleRoute = () => {
      const page = getPageFromPath(window.location.pathname)
      if (page === 'portfolio') preloadPortfolioAssets()
      setCurrentPage(page)
      window.scrollTo(0, 0)
    }

    handleRoute()
    window.addEventListener('popstate', handleRoute)
    return () => window.removeEventListener('popstate', handleRoute)
  }, [])

  const navigate = (path) => {
    window.history.pushState(null, '', path)
    setCurrentPage(getPageFromPath(path))
    window.scrollTo(0, 0)
  }

  useEffect(() => {
    const handleLinkClick = (e) => {
      const link = e.target.closest('a')
      if (!link) return
      const path = link.pathname
      if (path === '/book' || path === '/book/') {
        e.preventDefault()
        navigate('/book')
      } else if (path === '/portfolio' || path === '/portfolio/') {
        e.preventDefault()
        preloadPortfolioAssets()
        navigate('/portfolio')
      } else if (link.hash && (path === '/' || path === '')) {
        const target = document.querySelector(link.hash)
        if (target) {
          e.preventDefault()
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
          window.history.pushState(null, '', link.hash)
        }
      }
    }

    document.addEventListener('click', handleLinkClick)
    return () => document.removeEventListener('click', handleLinkClick)
  }, [])

  if (currentPage === 'book') {
    return (
      <>
        <Header />
        <main className="pt-20">
          <BookingForm />
        </main>
      </>
    )
  }

  if (currentPage === 'portfolio') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-cream" aria-hidden />}>
        <MairajPortfolio />
      </Suspense>
    )
  }

  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Positioning />
        <TrustedBy />
        <WhatWeDo />
        <WhyChooseUs />
        <HowWeWork />
        <TrustSignals />
        <FAQ />
        <CTA />
        <Footer />
      </main>
      <BackToTop />
    </>
  )
}
