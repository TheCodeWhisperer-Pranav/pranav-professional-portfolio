import SectionHeading from '../components/SectionHeading.jsx'
import { experience, hackathonActivities } from '../data/portfolio.js'

export default function ExperienceSection() {
  return (
    <section
      aria-labelledby="experience-title"
      className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
      id="experience"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="animate-fade-up">
          <SectionHeading
            className="max-w-3xl"
            description="Team-based development exposure, student leadership, and technical activities."
            eyebrow="Experience and activities"
            headingId="experience-title"
            title="Learning through collaboration and responsibility"
          />
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {experience.map((item, index) => (
            <article
              className="animate-fade-up rounded-[1.5rem] border border-line bg-paper p-6 sm:p-7"
              key={item.organization}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.13em] text-brand">
                {item.type} / {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-ink">
                {item.role}
              </h3>
              <p className="mt-2 text-sm font-medium leading-6 text-slate-600">
                {item.organization}
              </p>
              <ul className="mt-5 space-y-3 border-t border-line pt-5">
                {item.responsibilities.map((responsibility) => (
                  <li className="flex gap-2.5 text-sm leading-6 text-muted" key={responsibility}>
                    <span aria-hidden="true" className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{responsibility}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="theme-panel mt-8 grid gap-6 rounded-[1.75rem] bg-ink p-6 text-white sm:p-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-start lg:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue-200 sm:text-sm">
              Hackathons and technical activities
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Team problem-solving
            </h3>
          </div>
          <ul className="space-y-3">
            {hackathonActivities.map((activity) => (
              <li className="flex gap-3 text-sm leading-6 text-slate-300 sm:text-base" key={activity}>
                <span aria-hidden="true" className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-blue-300" />
                <span>{activity}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
