import SectionHeading from '../components/SectionHeading.jsx'
import { recognitions } from '../data/portfolio.js'

export default function RecognitionSection() {
  return (
    <section
      aria-labelledby="recognition-title"
      className="scroll-mt-24 bg-paper py-20 sm:py-24 lg:py-28"
      id="recognition"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="animate-fade-up">
          <SectionHeading
            className="max-w-3xl"
            description="Participation, academic recognition, and training are listed with their current status."
            eyebrow="Recognition and training"
            headingId="recognition-title"
            title="Certificates, activities, and ongoing learning"
          />
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recognitions.map((item) => (
            <li
              className="animate-fade-up flex min-h-40 flex-col rounded-[1.5rem] border border-line bg-white p-6 sm:p-7"
              key={item.name}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold leading-snug tracking-tight text-ink">
                  {item.name}
                </h3>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-wide ${
                    item.status === 'In progress'
                      ? 'bg-amber-50 text-amber-800'
                      : 'bg-blue-50 text-brand'
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">{item.type}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
