import { useEffect } from 'react'

const SITE = 'https://projectpilot.co.in'

/** Sets title, description and canonical for a page, and restores the defaults on leave. */
export function usePageMeta({ title, description, path, noindex = false }) {
  useEffect(() => {
    const desc = document.querySelector('meta[name="description"]')
    const canon = document.querySelector('link[rel="canonical"]')
    const prev = { title: document.title, desc: desc?.content, canon: canon?.href }
    document.title = title
    if (desc && description) desc.content = description
    if (canon && path) canon.href = SITE + path
    let robots
    if (noindex) {
      robots = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' })
      document.head.appendChild(robots)
    }
    return () => {
      document.title = prev.title
      if (desc) desc.content = prev.desc
      if (canon) canon.href = prev.canon
      robots?.remove()
    }
  }, [title, description, path, noindex])
}
