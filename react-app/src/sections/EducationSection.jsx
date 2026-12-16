import SectionHeading from '../components/SectionHeading.jsx'
import { education } from '../data/portfolio.js'

export default function EducationSection() {
  const undergraduate = education.undergraduate

  return (
    <section
      aria-labelledby="education-title"
      className="scroll-mt-24 bg-paper py-20 sm:py-24 lg:py-28"
      id="education"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="animate-fade-up">
          <SectionHeading
            className="max-w-3xl"
            description="Current undergraduate study and verified school-level academic results."
            eyebrow="Education"
            headingId="education-title"
            title="Academic background"
          />
        </div>

        <article className="animate-fade-up mt-10 rounded-[1.75rem] border border-line bg-white p-6 shadow-sm shadow-slate-900/[0.02] sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                Currently pursuing
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {undergraduate.degree}
              </h3>
              <p className="mt-1 text-lg font-medium text-brand">
                {undergraduate.branch}
              </p>
              <p className="mt-4 text-base leading-7 text-muted">
                {undergraduate.institution}
              </p>
              <p className="mt-1 text-sm text-slate-500">{undergraduate.location}</p>
            </div>
            <div className="theme-panel rounded-2xl bg-ink px-5 py-4 text-white">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-300">
                Expected graduation
              </p>
              <p className="mt-1 text-2xl font-semibold">{undergraduate.expectedGraduation}</p>
              <p className="mt-1 text-sm text-slate-300">{undergraduate.currentSemester}</p>
            </div>
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <h4 className="text-sm font-semibold text-ink">Semester-wise SGPA</h4>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {education.semesterPerformance.map((result) => (
                <li className="surface-elevated rounded-xl bg-paper p-4" key={result.semester}>
                  <p className="text-xs font-medium text-slate-500">{result.semester}</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-ink">
                    {result.sgpa}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {education.earlierQualifications.map((qualification, index) => (
            <article
              className="animate-fade-up rounded-[1.5rem] border border-line bg-white p-6 sm:p-8"
              key={qualification.award}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                {index === 0 ? 'Higher secondary' : 'Secondary'} / {qualification.year}
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">
                {qualification.award}
              </h3>
              <p className="mt-3 text-sm font-medium leading-6 text-slate-700">
                {qualification.institution}
              </p>
              <p className="mt-1 text-sm text-muted">{qualification.location}</p>
              {qualification.detail ? (
                <p className="mt-3 text-sm text-muted">{qualification.detail}</p>
              ) : null}
              <p className="mt-5 inline-flex rounded-full bg-blue-50 px-3.5 py-2 text-sm font-semibold text-brand">
                {qualification.result}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
