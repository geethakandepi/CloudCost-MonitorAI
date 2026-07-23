import { Card } from './Card'

export function StatCard({ label, value, delta, helper }) {
  return (
    <Card className="h-full">
      <div className="flex h-full flex-col justify-between gap-6">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-300">{label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">{value}</p>
        </div>
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-semibold text-emerald-700 dark:text-emerald-300">{delta}</span>
          <span className="text-slate-500 dark:text-slate-400">{helper}</span>
        </div>
      </div>
    </Card>
  )
}