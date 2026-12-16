import { flushSync } from 'react-dom'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio.js'
import FlushLeverThemeControl from './FlushLeverThemeControl.jsx'
import Navbar from './Navbar.jsx'

const copyrightYear = new Date().getFullYear()
const themeStorageKey = 'portfolio-theme'

function readSavedTheme() {
  if (typeof window === 'undefined') return 'light'

  try {
    return window.localStorage.getItem(themeStorageKey) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export default function SiteLayout({ children }) {
  const [theme, setTheme] = useState(readSavedTheme)
  const fallbackTimerRef = useRef(0)

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#000201' : '#f5f7fb',
    )

    try {
      window.localStorage.setItem(themeStorageKey, theme)
    } catch {
      // Theme still works for this visit when storage is unavailable.
    }
  }, [theme])

  useEffect(
    () => () => {
      if (fallbackTimerRef.current) window.clearTimeout(fallbackTimerRef.current)
      const root = document.documentElement
      root.classList.remove('theme-color-transition')
      root.style.removeProperty('--theme-origin-x')
      root.style.removeProperty('--theme-origin-y')
    },
    [],
  )

  const toggleTheme = useCallback((origin) => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (fallbackTimerRef.current) window.clearTimeout(fallbackTimerRef.current)
    root.style.setProperty('--theme-origin-x', `${origin.x}px`)
    root.style.setProperty('--theme-origin-y', `${origin.y}px`)

    const updateWithViewTransition = () => flushSync(() => setTheme(nextTheme))
    if (!reducedMotion && typeof document.startViewTransition === 'function') {
      try {
        const transition = document.startViewTransition(updateWithViewTransition)
        const clearOrigin = () => {
          root.style.removeProperty('--theme-origin-x')
          root.style.removeProperty('--theme-origin-y')
        }
        transition.finished.then(clearOrigin, clearOrigin)
        return
      } catch {
        // Fall through to the CSS color transition in partially supported browsers.
      }
    }

    if (!reducedMotion) {
      root.classList.add('theme-color-transition')
      fallbackTimerRef.current = window.setTimeout(() => {
        root.classList.remove('theme-color-transition')
        root.style.removeProperty('--theme-origin-x')
        root.style.removeProperty('--theme-origin-y')
        fallbackTimerRef.current = 0
      }, 760)
    } else {
      root.style.removeProperty('--theme-origin-x')
      root.style.removeProperty('--theme-origin-y')
    }

    setTheme(nextTheme)
  }, [])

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
    <div className="min-h-screen bg-paper text-ink" data-theme={theme}>
      <a
        className="sr-only fixed left-4 top-4 z-[100] rounded-lg bg-white px-4 py-3 font-medium text-ink shadow-lg focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-brand"
        href="#main-content"
      >
        Skip to content
      </a>

      <Navbar />
      <FlushLeverThemeControl isDark={theme === 'dark'} onThemeToggle={toggleTheme} />
      <main id="main-content">{children}</main>

      <footer className="site-chrome border-t border-line bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>
            &copy; {copyrightYear} {profile.name}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              href={profile.linkedIn}
              rel="noopener noreferrer"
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
