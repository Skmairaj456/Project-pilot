import { PROJECTS } from './projects'
import { SERVICES } from '../data/services'

/*
  Tiny history helper. Scroll position is stored on each history entry, so Back and reload
  return people to where they were instead of the top of the page.
*/
let restoreY = null

export const saveScroll = () =>
  window.history.replaceState({ ...window.history.state, y: Math.round(window.scrollY) }, '')

export const setRestoreY = (y) => { restoreY = y || null }
export const getRestoreY = () => restoreY

export function getPage(path) {
  const p = path.replace(/\/+$/, '') || '/'
  if (p === '/' || p === '/index.html') return { name: 'home' }
  if (p === '/book') return { name: 'book' }
  if (p === '/contact' || p === '/contact.html') return { name: 'contact' }
  if (p === '/portfolio') return { name: 'portfolio' }
  const work = p.match(/^\/work\/([a-z0-9-]+)$/)
  if (work && PROJECTS.some((pr) => pr.slug === work[1])) return { name: 'work', slug: work[1] }
  const service = p.match(/^\/services\/([a-z0-9-]+)$/)
  if (service && SERVICES.some((s) => s.slug === service[1])) return { name: 'service', slug: service[1] }
  return { name: 'notFound' }
}
