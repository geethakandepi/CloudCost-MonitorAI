import { classNames } from '../../utils/classNames'

const variants = {
  primary:
    'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-400 hover:shadow-indigo-500/35',
  secondary:
    'border border-white/10 bg-white/5 text-slate-100 hover:border-white/20 hover:bg-white/10',
  ghost: 'bg-transparent text-slate-300 hover:bg-white/5 hover:text-white',
}

export function Button({ children, className = '', variant = 'primary', as: Component = 'button', ...props }) {
  return (
    <Component
      className={classNames(
        'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold outline-none ring-offset-2 ring-offset-slate-950 focus-visible:ring-2 focus-visible:ring-indigo-400 disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  )
}