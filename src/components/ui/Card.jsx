import { classNames } from '../../utils/classNames'

export function Card({ children, className = '' }) {
  return (
    <div className={classNames('rounded-3xl border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/70 dark:shadow-[0_30px_80px_rgba(2,6,23,0.35)]', className)}>
      {children}
    </div>
  )
}