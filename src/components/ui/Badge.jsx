import { classNames } from '../../utils/classNames'

const toneClasses = {
  success: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/25',
  warning: 'bg-amber-500/15 text-amber-300 ring-amber-500/25',
  danger: 'bg-rose-500/15 text-rose-300 ring-rose-500/25',
  info: 'bg-sky-500/15 text-sky-300 ring-sky-500/25',
  neutral: 'bg-slate-500/15 text-slate-300 ring-slate-500/25',
}

export function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={classNames(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1',
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}