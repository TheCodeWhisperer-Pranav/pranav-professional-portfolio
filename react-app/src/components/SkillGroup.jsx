export default function SkillGroup({ group, index }) {
  return (
    <article className="animate-fade-up rounded-[1.5rem] border border-line bg-white p-6 shadow-sm shadow-slate-900/[0.02] sm:p-7">
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xs font-semibold tracking-wide text-brand"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
            {group.title}
          </h3>
          <p className="mt-1 text-sm leading-6 text-muted">{group.description}</p>
        </div>
      </div>

      <ul className="mt-6 flex flex-wrap gap-2.5">
        {group.items.map((item) => (
          <li
            className="surface-elevated inline-flex max-w-full flex-col rounded-xl border border-line/80 bg-paper px-3.5 py-2.5"
            key={item.name}
          >
            <span className="text-sm font-medium text-slate-700">{item.name}</span>
            {item.level ? (
              <span className="mt-0.5 text-xs leading-5 text-slate-500">{item.level}</span>
            ) : null}
          </li>
        ))}
      </ul>
    </article>
  )
}
