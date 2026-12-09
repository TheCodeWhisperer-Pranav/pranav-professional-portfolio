export default function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  className = '',
}) {
  return (
    <div className={`w-full ${className}`}>
      <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand sm:text-sm">
        <span aria-hidden="true" className="h-px w-7 bg-brand" />
        {eyebrow}
      </p>
      <h2
        className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-ink sm:text-4xl lg:text-[2.75rem]"
        id={headingId}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
          {description}
        </p>
      ) : null}
    </div>
  )
}
