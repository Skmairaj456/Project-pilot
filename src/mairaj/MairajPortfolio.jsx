import { useEffect } from 'react'
import ProductLab from './lab/ProductLab'

const FOUNDER_WEBP = '/founder-v2.webp'
const FOUNDER_PNG = '/founder-v2.png'

function preloadFounderImage() {
  const link = document.createElement('link')
  link.rel = 'preload'
  link.as = 'image'
  link.href = FOUNDER_WEBP
  link.type = 'image/webp'
  document.head.appendChild(link)

  const img = new Image()
  img.src = FOUNDER_WEBP
  img.decode?.().catch(() => {
    const fallback = new Image()
    fallback.src = FOUNDER_PNG
  })
}

export default function MairajPortfolio() {
  useEffect(() => {
    const prevTitle = document.title
    document.title = 'Mairaj Shaik — AI Engineer & Founder'
    preloadFounderImage()
    return () => { document.title = prevTitle }
  }, [])

  return <ProductLab />
}
