import { NavLink } from 'react-router-dom'
import { navigationItems } from '../../data/navigation'
import { Badge } from '../ui/Badge'
import { classNames } from '../../utils/classNames'

export function Sidebar() {
  return (
    <aside className="border-b border-white/10 bg-slate-950/80 px-4 py-5 backdrop-blur xl:min-h-screen xl:w-80 xl:border-r xl:border-b-0 xl:px-6">
      <div className="flex items-center justify-between xl:block">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-indigo-300/80">CloudCost Monitor AI</p>
          <h1 className="mt-2 text-2xl font-semibold text-white">FinOps cockpit</h1>
        </div>
        <Badge tone="info" className="xl:mt-4">Production UI</Badge>
      </div>

      <nav className="mt-6 grid gap-2">
        {navigationItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              classNames(
                'rounded-2xl border px-4 py-3 transition',
                isActive
                  ? 'border-indigo-400/40 bg-indigo-500/15 text-white'
                  : 'border-white/8 bg-white/5 text-slate-300 hover:border-white/15 hover:bg-white/10 hover:text-white',
              )
            }
          >
            <span className="block text-sm font-semibold">{item.label}</span>
            <span className="mt-1 block text-xs text-slate-400">{item.description}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-6 rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/20 to-cyan-500/10 p-4 text-sm text-slate-200">
        <p className="font-semibold text-white">Pipeline snapshot</p>
        <p className="mt-2 text-slate-300">Automated anomaly detection, budget tracking, and recommendation delivery live here.</p>
      </div>
    </aside>
  )
}