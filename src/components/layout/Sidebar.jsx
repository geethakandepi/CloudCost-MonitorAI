import { NavLink } from 'react-router-dom'
import { navigationItems } from '../../data/navigation'
import { Badge } from '../ui/Badge'
import { classNames } from '../../utils/classNames'

export function Sidebar({ isOpen, onNavigate }) {
  return (
    <aside
      className={classNames(
        'fixed inset-y-0 left-0 z-40 w-[19rem] border-r border-slate-200/70 bg-white/80 px-4 py-5 backdrop-blur-xl transition-transform duration-300 xl:sticky xl:top-0 xl:z-auto xl:min-h-screen xl:w-80 xl:translate-x-0 xl:border-b-0 xl:px-6 dark:border-white/10 dark:bg-slate-950/95',
        isOpen ? 'translate-x-0 shadow-2xl shadow-slate-950/20 dark:shadow-slate-950/40' : '-translate-x-full xl:translate-x-0',
      )}
    >
      <div className="flex items-center justify-between xl:block">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-indigo-500/80 dark:text-indigo-300/80">CloudCost Monitor AI</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">FinOps cockpit</h1>
        </div>
        <Badge tone="info" className="xl:mt-4">Production UI</Badge>
      </div>

      <nav className="mt-6 grid gap-2">
        {navigationItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              classNames(
                'rounded-2xl border px-4 py-3 transition',
                isActive
                  ? 'border-indigo-400/40 bg-indigo-500/15 text-slate-900 dark:text-white'
                  : 'border-slate-200 bg-slate-100 text-slate-700 hover:border-slate-300 hover:bg-slate-200 hover:text-slate-900 dark:border-white/8 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/15 dark:hover:bg-white/10 dark:hover:text-white',
              )
            }
          >
            <span className="block text-sm font-semibold">{item.label}</span>
            <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">{item.description}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-6 rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/20 to-cyan-500/10 p-4 text-sm text-slate-700 dark:text-slate-200">
        <p className="font-semibold text-slate-900 dark:text-white">Pipeline snapshot</p>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Automated anomaly detection, budget tracking, and recommendation delivery live here.</p>
      </div>
    </aside>
  )
}