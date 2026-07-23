import { Button } from '../ui/Button'
import { ThemeToggle } from '../ui/ThemeToggle'

export function Header({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8 dark:border-white/10 dark:bg-slate-950/70">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="-ml-2 px-3 py-2 text-sm xl:hidden" onClick={onMenuClick}>
            Menu
          </Button>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Cloud spend observability</p>
            <h2 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">Operational control center</h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ThemeToggle />
          <Button variant="secondary">Refresh data</Button>
        </div>
      </div>
    </header>
  )
}