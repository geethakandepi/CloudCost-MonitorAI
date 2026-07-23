import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { SectionHeading } from '../components/ui/SectionHeading'

const workflows = [
  {
    title: 'Rightsize recommendations',
    status: 'Active',
    detail: 'Triggers after 7 days of low utilization.',
  },
  {
    title: 'Budget threshold notifications',
    status: 'Active',
    detail: 'Routes to Slack when spend crosses 80%.',
  },
  {
    title: 'Archived storage migration',
    status: 'Draft',
    detail: 'Moves cold datasets into the cheapest tier.',
  },
]

export function AutomationPage() {
  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Automation"
        title="Savings workflows"
        description="Operational actions stay organized here so the system can automate cost savings without manual overload."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {workflows.map((workflow) => (
          <Card key={workflow.title}>
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{workflow.title}</h3>
              <Badge tone={workflow.status === 'Active' ? 'success' : 'neutral'}>{workflow.status}</Badge>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{workflow.detail}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}