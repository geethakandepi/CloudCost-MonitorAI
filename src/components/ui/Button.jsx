import { classNames } from '../../utils/classNames'

const variants = {
  primary:
    'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-400 hover:shadow-indigo-500/35',
  secondary:
    'border border-slate-200 bg-white/80 text-slate-700 hover:border-slate-300 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:border-white/20 dark:hover:bg-white/10',
  ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white',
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