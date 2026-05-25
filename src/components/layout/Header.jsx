import { Button } from '../ui/Button'
import { ThemeToggle } from '../ui/ThemeToggle'

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-400">Cloud spend observability</p>
          <h2 className="mt-1 text-xl font-semibold text-white">Operational control center</h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ThemeToggle />
          <Button variant="secondary">Refresh data</Button>
        </div>
      </div>
    </header>
  )
}