import { useState, useEffect, lazy, Suspense } from 'react'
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

const PortfolioShowcase = lazy(() => import('./portfolio/PortfolioShowcase'))
const MairajPortfolio = lazy(() => import('./mairaj/MairajPortfolio'))

function getPageFromPath(path) {
  if (path === '/book' || path === '/book/') return 'book'
  if (path === '/portfolio' || path === '/portfolio/') return 'portfolio'
  return 'home'
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')

  useEffect(() => {
    const handleRoute = () => {
      setCurrentPage(getPageFromPath(window.location.pathname))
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
        navigate('/portfolio')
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
      <Suspense fallback={<div className="min-h-screen bg-mairaj-void" aria-hidden />}>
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
        <Suspense fallback={<div className="min-h-[40vh] bg-portfolio-void" aria-hidden />}>
          <PortfolioShowcase />
        </Suspense>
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
