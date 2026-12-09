import InterestCard from '../components/InterestCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import {
  developmentApproach,
  learningProject,
  profile,
  programmingLanguages,
  technicalInterests,
} from '../data/portfolio.js'

export default function AboutSection() {
  return (
    <section
      aria-labelledby="about-title"
      className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
      id="about"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="animate-fade-up">
          <SectionHeading
            className="max-w-3xl"
            description={`I’m pursuing a ${profile.education} and working toward a career in software development. I’m especially interested in web development, AI, and IoT.`}
            eyebrow="About me"
            headingId="about-title"
            title="A computer science foundation, shaped by practical learning."
          />
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6">
          <article className="animate-fade-up rounded-[1.75rem] border border-line bg-paper p-6 sm:p-8 lg:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand sm:text-sm">
              My development approach
            </p>
            <ol className="mt-7 space-y-6">
              {developmentApproach.map((step, index) => (
                <li className="flex gap-4" key={step.title}>
                  <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line bg-white text-xs font-semibold text-slate-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-ink sm:text-lg">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </article>

          <article className="animate-fade-up animation-delay-150 relative isolate overflow-hidden rounded-[1.75rem] bg-ink p-6 text-white sm:p-8 lg:p-9">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
              <div className="absolute -right-16 -top-24 size-64 rounded-full bg-blue-500/25 blur-3xl" />
              <div className="absolute -bottom-32 left-1/3 size-64 rounded-full bg-cyan-400/10 blur-3xl" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue-200 sm:text-sm">
                Practical learning
              </p>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200">
                IoT <span aria-hidden="true">·</span> AI
              </span>
            </div>
            <h3 className="mt-7 max-w-lg text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">
              {learningProject.title}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
              {learningProject.summary}
            </p>
            <div className="mt-7 border-t border-white/15 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.13em] text-slate-400">
                Technologies listed
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {learningProject.technologies.map((technology) => (
                  <li
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200"
                    key={technology}
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        <div className="mt-16 sm:mt-20">
          <div className="animate-fade-up">
            <SectionHeading
              className="max-w-2xl"
              description="The areas I’m exploring connect interfaces, intelligent systems, and physical devices."
              eyebrow="Technical interests"
              headingId="interests-title"
              title="What I’m learning about"
            />
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3 sm:gap-5">
            {technicalInterests.map((interest, index) => (
              <InterestCard interest={interest} index={index} key={interest.title} />
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="mr-1 text-sm font-medium text-slate-500">Programming interests</span>
            {programmingLanguages.map((language) => (
              <span
                className="rounded-full bg-slate-100 px-3.5 py-1.5 text-sm font-medium text-slate-700"
                key={language}
              >
                {language}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
