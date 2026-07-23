export function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col gap-3 border-b border-slate-200/70 pb-4 lg:flex-row lg:items-end lg:justify-between dark:border-white/10">
      <div>
        {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.32em] text-indigo-500/80 dark:text-indigo-300/80">{eyebrow}</p> : null}
        <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{title}</h2>
        {description ? <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">{description}</p> : null}
      </div>
      {action}
    </div>
  )
}