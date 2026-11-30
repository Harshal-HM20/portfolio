import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { findProject } from '../data/WorkData'

const BASE = 'Harshal Mohadikar'
const TITLES = {
  '/': `${BASE} | Full-Stack Developer, Nagpur`,
  '/about': `About | ${BASE}`,
  '/experience': `Experience | ${BASE}`,
  '/work': `Work and case studies | ${BASE}`,
  '/skills': `Skills | ${BASE}`,
  '/contact': `Contact | ${BASE}`,
}

const setMeta = (text) => {
  const el = document.querySelector('meta[name="description"]')
  if (el && text) el.setAttribute('content', text)
}

// On every page change: start at the top and give the page a descriptive title.
export default function RouteEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const m = pathname.match(/^\/work\/([^/]+)/)
    const project = m && findProject(m[1])
    if (project) {
      document.title = `${project.name} case study | ${BASE}`
      setMeta(`${project.name}: ${project.summary}`)
    } else {
      document.title = TITLES[pathname] || TITLES['/']
    }
  }, [pathname])
  return null
}
