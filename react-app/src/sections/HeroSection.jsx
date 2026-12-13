import ArrowIcon from '../components/ArrowIcon.jsx'
import { education, profile } from '../data/portfolio.js'

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
      id="home"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 top-8 size-[28rem] rounded-full bg-blue-200/35 blur-3xl" />
        <div className="absolute -bottom-48 left-0 size-[30rem] rounded-full bg-sky-100/70 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-200/70 to-transparent" />
      </div>

      <div className="mx-auto grid min-w-0 grid-cols-1 min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-14 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16 lg:px-12 lg:py-20">
        <div className="animate-fade-up min-w-0 max-w-3xl">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-blue-200/80 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand shadow-sm shadow-blue-900/5 sm:text-sm">
            <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
            {profile.name}
          </p>

          <h1
            className="mt-7 text-[2.75rem] font-semibold leading-[1.05] tracking-[-0.055em] text-ink [overflow-wrap:anywhere] sm:mt-8 sm:text-6xl lg:text-[4.25rem]"
            id="hero-title"
          >
            {profile.headline}
            <span className="mt-2 block text-brand">{profile.role}.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {profile.introduction}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              className="inline-flex min-h-12 items-center gap-3 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/15 transition duration-200 hover:-translate-y-0.5 hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              href="#projects"
            >
              Explore projects
              <ArrowIcon className="size-4" />
            </a>
            <a
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-white/80 px-6 py-3 text-sm font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              href={`mailto:${profile.email}`}
            >
              Get in touch
              <ArrowIcon className="size-4" />
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-1 gap-5 border-t border-line/90 pt-6 sm:grid-cols-2 sm:gap-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                Education
              </p>
              <p className="mt-2 text-sm font-medium leading-6 text-slate-700">
                {education.undergraduate.degree} in {education.undergraduate.branch}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                Current stage
              </p>
              <p className="mt-2 text-sm font-medium leading-6 text-slate-700">
                {education.undergraduate.currentSemester} / Expected graduation{' '}
                {education.undergraduate.expectedGraduation}
              </p>
            </div>
          </div>
        </div>

        <figure className="animate-fade-up animation-delay-150 relative mx-auto w-full max-w-[25rem] lg:ml-auto">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2.25rem] bg-gradient-to-br from-blue-300/45 via-sky-100/30 to-indigo-300/40 blur-xl"
          />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/80 bg-slate-200 shadow-[0_28px_80px_-34px_rgba(15,35,68,0.55)] ring-1 ring-slate-900/5">
            <img
              alt={profile.imageAlt}
              className="aspect-[4/5] w-full object-cover object-center"
              fetchPriority="high"
              height="1200"
              src={profile.image}
              width="960"
            />
          </div>
          <figcaption className="sr-only">{profile.name}</figcaption>
        </figure>
      </div>
    </section>
  )
}
