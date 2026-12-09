export default function InterestCard({ interest, index }) {
  return (
    <article className="group rounded-2xl border border-line bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_45px_-32px_rgba(20,34,56,0.45)] sm:p-7">
      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-blue-50 text-xs font-semibold tracking-wide text-brand transition-colors group-hover:bg-brand group-hover:text-white">
        {String(index + 1).padStart(2, '0')}
      </span>
      <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink sm:text-xl">
        {interest.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
        {interest.description}
      </p>
    </article>
  )
}
