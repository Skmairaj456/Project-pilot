import { FEATURED_PROJECTS } from '../data/content'

// Slugs come from the public name, not the internal id
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const PROJECTS = FEATURED_PROJECTS.map((p) => ({ ...p, slug: slugify(p.name) }))
export const projectUrl = (p) => `/work/${p.slug}`
