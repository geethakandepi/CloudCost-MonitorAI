import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { SectionHeading } from '../components/ui/SectionHeading'
import { StatCard } from '../components/ui/StatCard'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const serviceBreakdown = [
  { name: 'Compute', value: '$8.2k', trend: '+12%' },
  { name: 'Storage', value: '$4.1k', trend: '-4%' },
  { name: 'Data transfer', value: '$2.8k', trend: '+8%' },
  { name: 'AI inference', value: '$3.3k', trend: '+19%' },
]

const monthlySpend = [
  { month: 'Jan', spend: 15200, forecast: 15800 },
  { month: 'Feb', spend: 16150, forecast: 16500 },
  { month: 'Mar', spend: 16800, forecast: 17100 },
  { month: 'Apr', spend: 17550, forecast: 17800 },
  { month: 'May', spend: 18220, forecast: 18400 },
  { month: 'Jun', spend: 18420, forecast: 18900 },
]

const optimizationCategories = [
  { name: 'Rightsize', value: 42 },
  { name: 'Reserved capacity', value: 27 },
  { name: 'Storage tiering', value: 18 },
  { name: 'Idle cleanup', value: 13 },
]

const lineColors = {
  spend: '#818cf8',
  forecast: '#22d3ee',
}

const pieColors = ['#818cf8', '#38bdf8', '#22c55e', '#f59e0b']

const recommendations = [
  'Rightsize idle GPU workloads in staging.',
  'Move cold object storage to archival tier.',
  'Reserve baseline compute for steady traffic windows.',
]

const activityTimeline = [
  { title: 'Budget threshold reached', detail: 'Engineering team was notified at 78% utilization.', tone: 'warning' },
  { title: 'AI inference spend normalized', detail: 'Scaling policy reduced peak spend by 11%.', tone: 'success' },
  { title: 'Storage optimization queued', detail: 'Cold data migration is scheduled for tonight.', tone: 'info' },
]

export function DashboardPage() {
  return (
    <div className="space-y-8">
      <Card className="overflow-hidden border-indigo-200/70 bg-gradient-to-br from-white via-indigo-50 to-cyan-50 shadow-[0_20px_60px_rgba(15,23,42,0.08)] dark:border-cyan-400/20 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/80 dark:shadow-[0_30px_80px_rgba(2,6,23,0.35)]">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_.7fr] lg:items-center">
          <div>
            <Badge tone="success">Live monitoring</Badge>
            <h3 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              A professional SaaS command center for cloud spend, forecasts, and savings actions.
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
              Built to help operators understand cost movement, compare actuals against forecast, and turn optimization recommendations into action.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button>Generate savings plan</Button>
              <Button variant="secondary">Review alerts</Button>
            </div>
          </div>

          <div className="grid gap-4 rounded-3xl border border-slate-200/70 bg-white/80 p-5 dark:border-white/10 dark:bg-slate-950/40">
            <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
              <span>Budget utilization</span>
              <span className="font-semibold text-slate-900 dark:text-white">78%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-200/80 dark:bg-white/10">
              <div className="h-3 w-[78%] rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-300" />
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Forecasted monthly spend stays within target if the current optimization backlog is cleared.</p>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Monthly spend" value="$18,420" delta="-9.8%" helper="vs last month" />
        <StatCard label="Savings opportunity" value="$3,280" delta="+1.4%" helper="from recommendations" />
        <StatCard label="Automation score" value="92%" delta="+6" helper="policy coverage" />
        <StatCard label="Forecasted burn" value="$21,100" delta="-2.1%" helper="next 30 days" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_.9fr]">
        <Card>
          <SectionHeading
            eyebrow="Spend trend"
            title="Actual vs forecast"
            description="Track monthly spend drift and see whether forecasted burn is staying inside budget."
          />

          <div className="mt-6 h-80 rounded-3xl border border-white/10 bg-slate-950/40 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySpend}>
                <defs>
                  <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={lineColors.spend} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={lineColors.spend} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={lineColors.forecast} stopOpacity={0.28} />
                    <stop offset="95%" stopColor={lineColors.forecast} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="rgba(148, 163, 184, 0.12)" />
                <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#020617',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '16px',
                  }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Area type="monotone" dataKey="forecast" stroke={lineColors.forecast} fill="url(#forecastGradient)" strokeWidth={2} />
                <Area type="monotone" dataKey="spend" stroke={lineColors.spend} fill="url(#spendGradient)" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <SectionHeading
            eyebrow="Service mix"
            title="Cost drivers"
            description="See where spend is concentrated across the portfolio."
          />

          <div className="mt-6 h-80 rounded-3xl border border-white/10 bg-slate-950/40 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={serviceBreakdown.map((service) => ({ name: service.name, value: Number(service.value.replace(/[$k]/g, '')) }))} layout="vertical">
                <CartesianGrid strokeDasharray="4 4" stroke="rgba(148, 163, 184, 0.12)" horizontal={false} />
                <XAxis type="number" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} width={92} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#020617',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '16px',
                  }}
                  formatter={(value) => [`$${value}k`, 'Spend']}
                />
                <Bar dataKey="value" radius={[0, 12, 12, 0]}>
                  {serviceBreakdown.map((entry, index) => (
                    <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <Card>
          <SectionHeading
            eyebrow="Optimization stack"
            title="Savings opportunities"
            description="The mix of recommended actions shows how the dashboard turns analytics into execution."
          />

          <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_.85fr]">
            <div className="rounded-3xl border border-slate-200/70 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-slate-950/40">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={optimizationCategories} dataKey="value" nameKey="name" innerRadius={70} outerRadius={102} paddingAngle={4}>
                    {optimizationCategories.map((entry, index) => (
                      <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#020617',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '16px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid gap-4">
              {recommendations.map((item, index) => (
                <div key={item} className="rounded-2xl border border-slate-200/70 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
                  <div className="flex items-center gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-semibold text-indigo-200">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{item}</p>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Estimated impact: medium to high cost reduction.</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <SectionHeading
            eyebrow="Operations feed"
            title="Recent activity"
            description="A compact timeline helps the dashboard feel like a live product, not a static report."
          />

          <div className="mt-6 space-y-4">
            {activityTimeline.map((entry) => (
              <div key={entry.title} className="rounded-2xl border border-slate-200/70 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
                <div className="flex items-start gap-3">
                  <Badge tone={entry.tone === 'warning' ? 'warning' : entry.tone === 'success' ? 'success' : 'info'} className="mt-0.5">
                    {entry.tone}
                  </Badge>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{entry.title}</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{entry.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-700/80 dark:text-cyan-200/80">Next action</p>
            <h4 className="mt-3 text-xl font-semibold text-slate-900 dark:text-white">Auto-approve rightsizing below $250 impact</h4>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Use policy-driven automation to cut approval overhead and keep the dashboard focused on exceptions.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button>Enable policy</Button>
              <Button variant="secondary">View rules</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}