import { getPage } from './router'
import { PROJECTS, projectUrl } from './projects'
import { SERVICES, serviceUrl } from '../data/services'
import { PROFILE } from '../data/content'
import { EMAIL } from './enquiry'

export const SITE = 'https://projectpilot.co.in'

const ORG_ID = `${SITE}/#organization`
const HOME = {
  title: 'Web & ERP Development Company in Hyderabad | Project Pilot',
  description: 'Project Pilot is a software studio in Hyderabad, India. We build business websites, custom ERP software, CRMs and AI automation for growing businesses.',
}

// What people search for, rather than what we call the project internally
const WORK_TITLES = {
  projectpilot: 'Studio Website Case Study',
  'manna-ai': 'AI Analytics Platform Case Study: Manna AI',
  'gpu-conservation-system': 'GPU Cost Optimization Case Study',
  'erp-platform': 'Manufacturing ERP Software Case Study',
  'enterprise-saas-rebuild': 'Enterprise SaaS Development Case Study',
  'ruby-auto-parts': 'Ecommerce Website Case Study: Ruby Auto Parts',
}

const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Project Pilot',
  url: `${SITE}/`,
  logo: `${SITE}/favicon-48.png`,
  image: `${SITE}/og-image.png`,
  description: HOME.description,
  email: EMAIL,
  address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressRegion: 'Telangana', addressCountry: 'IN' },
  areaServed: ['Hyderabad', 'IN', 'Worldwide'],
  founder: { '@type': 'Person', name: PROFILE.name, url: `${SITE}/portfolio` },
  knowsAbout: SERVICES.map((s) => s.serviceType),
}

const breadcrumbs = (name, path) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name, item: SITE + path },
  ],
})

/** Title, description, canonical path and structured data for any address on the site. */
export function getSeo(path) {
  const page = getPage(path)
  switch (page.name) {
    case 'home':
      return {
        ...HOME,
        path: '/',
        graph: [organization, { '@type': 'WebSite', name: 'Project Pilot', url: `${SITE}/`, publisher: { '@id': ORG_ID } }],
      }
    case 'service': {
      const s = SERVICES.find((x) => x.slug === page.slug)
      const url = serviceUrl(s)
      return {
        title: s.title,
        description: s.description,
        path: url,
        graph: [
          organization,
          { '@type': 'Service', name: s.nav, serviceType: s.serviceType, description: s.description, url: SITE + url, areaServed: 'IN', provider: { '@id': ORG_ID } },
          { '@type': 'FAQPage', mainEntity: s.faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
          breadcrumbs(s.nav, url),
        ],
      }
    }
    case 'work': {
      const p = PROJECTS.find((x) => x.slug === page.slug)
      const url = projectUrl(p)
      return { title: `${WORK_TITLES[p.slug] ?? `${p.name} Case Study`} | Project Pilot`, description: p.solution, path: url, graph: [breadcrumbs(p.name, url)] }
    }
    case 'book':
      return {
        title: 'Book a Strategy Call | Project Pilot',
        description: 'Tell us what you want to build in three quick steps, then pick a time for a 30-minute strategy call with Project Pilot.',
        path: '/book',
      }
    case 'contact':
      return {
        title: 'Contact Project Pilot | Website, ERP & AI Projects',
        description: 'Send Project Pilot a message about your website, ERP, CRM or AI automation project. We reply within 1–2 business days.',
        path: '/contact',
      }
    case 'portfolio':
      return {
        title: 'Mairaj Shaik, AI Engineer & Founder of Project Pilot',
        description: 'Mairaj Shaik is an AI engineer and software architect in Hyderabad, India who builds AI platforms, automation, ERPs and SaaS products, and founded Project Pilot.',
        path: '/portfolio',
        graph: [{ '@type': 'Person', name: PROFILE.name, jobTitle: 'AI Engineer & Founder', url: `${SITE}/portfolio`, image: `${SITE}/founder-v2.png`, sameAs: [PROFILE.linkedin, PROFILE.github], worksFor: { '@id': ORG_ID } }],
      }
    default:
      return { title: 'Page Not Found | Project Pilot', description: HOME.description, noindex: true }
  }
}

/** Every address that belongs in the sitemap. */
export const PATHS = ['/', ...SERVICES.map(serviceUrl), ...PROJECTS.map(projectUrl), '/portfolio', '/book', '/contact']

/** Keeps the head in step when the visitor moves between pages without a reload. */
export function applySeo(path) {
  const seo = getSeo(path)
  document.title = seo.title
  document.querySelector('meta[name="description"]').content = seo.description
  const canonical = document.querySelector('link[rel="canonical"]')
  if (canonical && seo.path) canonical.href = SITE + seo.path
  document.querySelector('meta[name="robots"]')?.remove()
  if (seo.noindex) document.head.append(Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' }))
}
