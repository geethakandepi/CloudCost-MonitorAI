import { classNames } from '../../utils/classNames'

const toneClasses = {
  success: 'bg-emerald-500/15 text-emerald-700 ring-emerald-500/25 dark:text-emerald-300',
  warning: 'bg-amber-500/15 text-amber-700 ring-amber-500/25 dark:text-amber-300',
  danger: 'bg-rose-500/15 text-rose-700 ring-rose-500/25 dark:text-rose-300',
  info: 'bg-sky-500/15 text-sky-700 ring-sky-500/25 dark:text-sky-300',
  neutral: 'bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-500/15 dark:text-slate-300 dark:ring-slate-500/25',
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