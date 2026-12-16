import InterestCard from '../components/InterestCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import {
  aboutIntroduction,
  careerInterests,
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
            description="My primary direction is data analytics and business intelligence, supported by related interests in applied AI and software development."
            eyebrow="About me"
            headingId="about-title"
            title="Building my foundation in data analytics and business intelligence."
          />
        </div>

        <div className="mt-8 max-w-4xl animate-fade-up">
          <p className="text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {aboutIntroduction}
          </p>
        </div>

        <div className="mt-14 sm:mt-16">
          <div className="animate-fade-up">
            <SectionHeading
              className="max-w-2xl"
              description="The areas I am currently exploring connect analytical work with software and physical systems."
              eyebrow="Technical interests"
              headingId="interests-title"
              title="Curiosity across connected fields"
            />
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            {technicalInterests.map((interest, index) => (
              <InterestCard interest={interest} index={index} key={interest.title} />
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-8 sm:mt-16 sm:pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand sm:text-sm">
            Career direction
          </p>
          <ul className="mt-5 flex flex-wrap gap-2.5" aria-label="Career interests">
            {careerInterests.map((interest) => (
              <li
                className="inline-flex min-h-11 flex-wrap items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-2 text-sm font-medium text-slate-700"
                key={interest.label}
              >
                <span>{interest.label}</span>
                {interest.focus ? (
                  <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-semibold text-brand">
                    {interest.focus}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
