import InterestCard from '../components/InterestCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import {
  careerInterests,
  careerObjective,
  professionalSummary,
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
            description="A student profile shaped by analytical thinking, practical project work, and continuous learning."
            eyebrow="About me"
            headingId="about-title"
            title="Building a foundation across data, software, and connected technology."
          />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <div className="animate-fade-up space-y-5">
            {professionalSummary.map((paragraph) => (
              <p className="text-base leading-7 text-muted sm:text-lg sm:leading-8" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="animate-fade-up animation-delay-150 rounded-[1.75rem] border border-blue-100 bg-blue-50/70 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand sm:text-sm">
              Career objective
            </p>
            <p className="mt-4 text-base font-medium leading-7 text-ink sm:text-lg sm:leading-8">
              {careerObjective}
            </p>
          </aside>
        </div>

        <div className="mt-16 sm:mt-20">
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

        <div className="mt-16 border-t border-line pt-10 sm:mt-20 sm:pt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand sm:text-sm">
            Career interests
          </p>
          <ul className="mt-5 flex flex-wrap gap-2.5" aria-label="Career interests">
            {careerInterests.map((interest) => (
              <li
                className="rounded-full border border-line bg-paper px-3.5 py-2 text-sm font-medium text-slate-700"
                key={interest}
              >
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
