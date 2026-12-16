const projectLinkClass =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2'

export default function ProjectCard({ project, index, featured = false }) {
  return (
    <article
      className={`animate-fade-up flex h-full flex-col rounded-[1.75rem] border border-line bg-white p-6 shadow-sm shadow-slate-900/[0.02] sm:p-8 ${featured ? 'lg:col-span-2' : ''}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
          Project {String(index + 1).padStart(2, '0')} / {project.domain}
        </span>
        <span className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-medium text-slate-600">
          {project.status}
        </span>
      </div>

      <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        {project.name}
      </h3>
      <p className="mt-3 text-sm leading-6 text-muted sm:text-base sm:leading-7">
        {project.description}
      </p>

      {project.event ? (
        <dl className="surface-elevated mt-5 grid gap-3 rounded-2xl bg-paper p-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Team</dt>
            <dd className="mt-1 text-sm font-semibold text-ink">{project.team}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Event</dt>
            <dd className="mt-1 text-sm font-semibold text-ink">{project.event}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Location</dt>
            <dd className="mt-1 text-sm font-semibold text-ink">{project.eventLocation}</dd>
          </div>
        </dl>
      ) : null}

      <div className="mt-7 grid flex-1 gap-7 border-t border-line pt-6 xl:grid-cols-2">
        <div>
          <h4 className="text-sm font-semibold text-ink">{project.detailHeading}</h4>
          <ul className="mt-3 space-y-2.5">
            {project.details.map((detail) => (
              <li className="flex gap-2.5 text-sm leading-6 text-muted" key={detail}>
                <span aria-hidden="true" className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-brand" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink">Technologies and components</h4>
          <ul className="mt-3 flex flex-wrap content-start gap-2">
            {project.technologies.map((technology) => (
              <li
                className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-medium leading-5 text-slate-600"
                key={technology}
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {project.contribution ? (
        <div className="theme-panel mt-7 rounded-2xl bg-ink p-5 text-white sm:p-6">
          <h4 className="text-sm font-semibold">My contribution</h4>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {project.contribution.map((item) => (
              <li className="text-sm leading-6 text-slate-300" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {project.repositoryUrl || project.documentationUrl ? (
        <div className="mt-7 flex flex-wrap gap-3 border-t border-line pt-6">
          {project.repositoryUrl ? (
            <a
              aria-label={`${project.name}: View on GitHub`}
              className={`${projectLinkClass} border-brand bg-brand text-white hover:bg-brand-dark`}
              href={project.repositoryUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              View on GitHub
            </a>
          ) : null}
          {project.documentationUrl ? (
            <a
              aria-label={`${project.name}: Project Documentation`}
              className={`${projectLinkClass} border-line bg-white text-ink hover:border-blue-300 hover:text-brand`}
              href={project.documentationUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Project Documentation
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  )
}
