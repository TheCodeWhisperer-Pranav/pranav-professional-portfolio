import SectionHeading from '../components/SectionHeading.jsx'
import ArrowIcon from '../components/ArrowIcon.jsx'
import { profile } from '../data/portfolio.js'

export default function ContactSection() {
  return (
    <section
      aria-labelledby="contact-title"
      className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
      id="contact"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="animate-fade-up">
          <SectionHeading
            className="max-w-3xl"
            description="For conversations about projects, internships, or learning opportunities, use one of the verified links below."
            eyebrow="Contact"
            headingId="contact-title"
            title="Let's start a conversation"
          />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <a
            className="group rounded-[1.5rem] border border-line bg-paper p-6 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_45px_-32px_rgba(20,34,56,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:p-7"
            href={`mailto:${profile.email}`}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              Email
            </span>
            <span className="mt-4 flex items-center justify-between gap-3 text-base font-semibold text-ink">
              <span className="break-all">{profile.email}</span>
              <ArrowIcon className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </span>
          </a>

          <a
            className="group rounded-[1.5rem] border border-line bg-paper p-6 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_45px_-32px_rgba(20,34,56,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:p-7"
            href={profile.linkedIn}
            rel="noreferrer"
            target="_blank"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              LinkedIn
            </span>
            <span className="mt-4 flex items-center justify-between gap-3 text-base font-semibold text-ink">
              <span>Professional profile</span>
              <ArrowIcon className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </span>
          </a>

          <div className="rounded-[1.5rem] border border-line bg-paper p-6 sm:p-7">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              Location
            </span>
            <p className="mt-4 text-base font-semibold text-ink">{profile.location}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
