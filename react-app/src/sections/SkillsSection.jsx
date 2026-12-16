import SectionHeading from '../components/SectionHeading.jsx'
import SkillGroup from '../components/SkillGroup.jsx'
import {
  dataAnalyticsInterests,
  learningAreas,
  professionalCompetencies,
  skills,
} from '../data/portfolio.js'

export default function SkillsSection() {
  return (
    <section
      aria-labelledby="skills-title"
      className="scroll-mt-24 bg-paper py-20 sm:py-24 lg:py-28"
      id="skills"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="animate-fade-up">
          <SectionHeading
            className="max-w-3xl"
            description="A clear view of current foundations, project exposure, and technologies I am learning."
            eyebrow="Skills"
            headingId="skills-title"
            title="Technical skills and learning areas"
          />
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {skills.map((group, index) => (
            <SkillGroup group={group} index={index} key={group.title} />
          ))}
        </div>

        <div className="mt-16 rounded-[1.75rem] border border-line bg-white p-6 sm:p-8 lg:p-10">
          <div className="animate-fade-up max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand sm:text-sm">
              Current learning roadmap
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Areas in development
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted sm:text-base sm:leading-7">
              These are learning areas, not established professional skills.
            </p>
          </div>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {learningAreas.map((item) => (
              <li className="surface-elevated rounded-xl bg-paper p-4" key={item.area}>
                <h4 className="text-sm font-semibold text-ink">{item.area}</h4>
                <p className="mt-1 text-sm leading-6 text-muted">
                  {item.technologies.join(' / ')}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <article className="rounded-[1.5rem] border border-line bg-white p-6 sm:p-8">
            <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
              Data analytics interests
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {dataAnalyticsInterests.map((interest) => (
                <li
                  className="rounded-full bg-paper px-3 py-2 text-xs font-medium leading-5 text-slate-600"
                  key={interest}
                >
                  {interest}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-[1.5rem] border border-line bg-white p-6 sm:p-8">
            <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
              Professional competencies
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {professionalCompetencies.map((competency) => (
                <li
                  className="rounded-full bg-paper px-3 py-2 text-xs font-medium leading-5 text-slate-600"
                  key={competency}
                >
                  {competency}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
