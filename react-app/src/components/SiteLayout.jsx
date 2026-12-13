import { useEffect } from 'react'
import { profile } from '../data/portfolio.js'
import Navbar from './Navbar.jsx'

const copyrightYear = new Date().getFullYear()

export default function SiteLayout({ children }) {
  useEffect(() => {
    const animatedElements = document.querySelectorAll('.animate-fade-up')

    if (!('IntersectionObserver' in window)) {
      animatedElements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
    )

    animatedElements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        className="sr-only fixed left-4 top-4 z-[100] rounded-lg bg-white px-4 py-3 font-medium text-ink shadow-lg focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-brand"
        href="#main-content"
      >
        Skip to content
      </a>

      <Navbar />
      <main id="main-content">{children}</main>

      <footer className="border-t border-line bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>
            &copy; {copyrightYear} {profile.name}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              href={profile.linkedIn}
              rel="noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
            <a
              className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              href={`mailto:${profile.email}`}
            >
              Get in touch
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
