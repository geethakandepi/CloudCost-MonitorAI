import { classNames } from '../../utils/classNames'

export function Card({ children, className = '' }) {
  return (
    <div className={classNames('rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur-xl', className)}>
      {children}
    </div>
  )
}