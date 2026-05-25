import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { SectionHeading } from '../components/ui/SectionHeading'
import { StatCard } from '../components/ui/StatCard'

const serviceBreakdown = [
  { name: 'Compute', value: '$8.2k', trend: '+12%' },
  { name: 'Storage', value: '$4.1k', trend: '-4%' },
  { name: 'Data transfer', value: '$2.8k', trend: '+8%' },
  { name: 'AI inference', value: '$3.3k', trend: '+19%' },
]

const recommendations = [
  'Rightsize idle GPU workloads in staging.',
  'Move cold object storage to archival tier.',
  'Reserve baseline compute for steady traffic windows.',
]

export function DashboardPage() {
  return (
    <div className="space-y-8">
      <Card className="overflow-hidden border-indigo-500/20 bg-gradient-to-br from-indigo-500/20 via-white/5 to-cyan-500/10">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_.8fr] lg:items-center">
          <div>
            <Badge tone="success">Live monitoring</Badge>
            <h3 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Visibility, anomaly detection, and cost reduction in one operator dashboard.
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
              Designed to surface spend trends, explain cost drivers, and route savings recommendations into action quickly.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button>Generate savings plan</Button>
              <Button variant="secondary">Review alerts</Button>
            </div>
          </div>

          <div className="grid gap-4 rounded-3xl border border-white/10 bg-slate-950/40 p-5">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Budget utilization</span>
              <span className="font-semibold text-white">78%</span>
            </div>
            <div className="h-3 rounded-full bg-white/10">
              <div className="h-3 w-[78%] rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400" />
            </div>
            <p className="text-sm text-slate-400">Forecasted monthly spend stays within target if the current optimization backlog is cleared.</p>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Monthly spend" value="$18,420" delta="-9.8%" helper="vs last month" />
        <StatCard label="Savings opportunity" value="$3,280" delta="+1.4%" helper="from recommendations" />
        <StatCard label="Automation score" value="92%" delta="+6" helper="policy coverage" />
        <StatCard label="Forecasted burn" value="$21,100" delta="-2.1%" helper="next 30 days" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_.8fr]">
        <Card>
          <SectionHeading
            eyebrow="Spend by service"
            title="Budget heatmap"
            description="The structure leaves room for charts later, but the dashboard already communicates trends and priorities."
          />

          <div className="mt-6 grid gap-4">
            {serviceBreakdown.map((service) => (
              <div key={service.name} className="rounded-2xl border border-white/8 bg-white/5 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{service.name}</p>
                    <p className="mt-1 text-sm text-slate-400">Current allocation</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-white">{service.value}</p>
                    <p className="text-sm text-emerald-300">{service.trend}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionHeading
            eyebrow="Top recommendations"
            title="AI actions"
            description="A practical place to show which savings actions should be applied first."
          />

          <ul className="mt-6 space-y-4">
            {recommendations.map((item, index) => (
              <li key={item} className="flex gap-4 rounded-2xl border border-white/8 bg-white/5 p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-semibold text-indigo-200">
                  {index + 1}
                </span>
                <div>
                  <p className="font-medium text-white">{item}</p>
                  <p className="mt-1 text-sm text-slate-400">Estimated impact: medium to high cost reduction.</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}