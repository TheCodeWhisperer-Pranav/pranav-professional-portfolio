import { useEffect, useState } from 'react'
import { navigationItems, profile } from '../data/portfolio.js'
import ArrowIcon from './ArrowIcon.jsx'

const desktopLinkClass =
  'relative inline-flex min-h-11 items-center text-xs font-medium text-slate-600 transition-colors hover:text-brand focus-visible:text-brand after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:rounded-full after:bg-brand after:transition-transform 2xl:text-sm'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const sectionIds = ['home', ...navigationItems.map((item) => item.href.slice(1))]
    const sections = sectionIds
      .map((sectionId) => document.getElementById(sectionId))
      .filter(Boolean)

    function updateFromViewport() {
      const readingLine = window.innerHeight * 0.25
      const current = sections.find((section) => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= readingLine && bounds.bottom > readingLine
      })
      setActiveSection(current?.id ?? '')
    }

    if (!('IntersectionObserver' in window)) {
      updateFromViewport()
      window.addEventListener('scroll', updateFromViewport, { passive: true })
      window.addEventListener('resize', updateFromViewport)
      return () => {
        window.removeEventListener('scroll', updateFromViewport)
        window.removeEventListener('resize', updateFromViewport)
      }
    }

    const visibleSections = new Map()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleSections.set(entry.target.id, entry)
          else visibleSections.delete(entry.target.id)
        })

        const readingLine = window.innerHeight * 0.25
        const current = [...visibleSections.values()].sort(
          (first, second) =>
            Math.abs(first.boundingClientRect.top - readingLine) -
            Math.abs(second.boundingClientRect.top - readingLine),
        )[0]
        setActiveSection(current?.target.id ?? '')
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-chrome sticky top-0 z-50 border-b border-line/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          aria-label={`${profile.name}, home`}
          aria-current={activeSection === 'home' ? 'location' : undefined}
          className="group inline-flex items-center gap-3 rounded-lg focus-visible:outline-none"
          href="#home"
          onClick={closeMenu}
        >
          <span className={`grid size-10 place-items-center rounded-xl bg-ink text-sm font-semibold tracking-wide text-white transition-[transform,box-shadow] group-hover:-rotate-3 ${activeSection === 'home' ? 'ring-2 ring-brand ring-offset-2' : ''}`}>
            PD
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-ink sm:block">
            {profile.shortName}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-4 xl:flex 2xl:gap-6">
          {navigationItems.map((item) => (
            <a
              aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}
              className={`${desktopLinkClass} ${activeSection === item.href.slice(1) ? 'text-brand after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
          <a
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 2xl:px-5 2xl:text-sm"
            href={`mailto:${profile.email}`}
          >
            Email me
            <ArrowIcon className="size-4" />
          </a>
        </nav>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex size-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 xl:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
            {menuOpen ? (
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.8"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.8"
              />
            )}
          </svg>
        </button>
      </div>

      <nav
        aria-label="Mobile navigation"
        className={`site-chrome ${menuOpen ? 'block' : 'hidden'} border-t border-line bg-white px-5 py-4 xl:hidden`}
        id="mobile-navigation"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 sm:px-3">
          {navigationItems.map((item) => (
            <a
              aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}
              className={`rounded-lg border-l-2 px-3 py-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${activeSection === item.href.slice(1) ? 'border-brand bg-blue-50 text-brand' : 'border-transparent text-slate-700 hover:bg-slate-50'}`}
              href={item.href}
              key={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a
            className="mt-2 inline-flex items-center justify-between rounded-lg bg-ink px-3 py-3 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            href={`mailto:${profile.email}`}
            onClick={closeMenu}
          >
            Email me
            <ArrowIcon className="size-4" />
          </a>
        </div>
      </nav>
    </header>
  )
}
