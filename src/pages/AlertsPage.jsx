import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { SectionHeading } from '../components/ui/SectionHeading'

const alerts = [
  { title: 'GPU job burst detected', detail: 'Inference spend increased 24% in staging.', tone: 'warning' },
  { title: 'Storage tier mismatch', detail: '40 TB of cold data still sits in premium storage.', tone: 'danger' },
  { title: 'Reserved capacity underused', detail: 'Committed compute utilization remains below 65%.', tone: 'info' },
]

export function AlertsPage() {
  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Alert center"
        title="Anomalies and exceptions"
        description="Review the cost spikes, policy breaches, and optimization opportunities that need operator attention."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {alerts.map((alert) => (
          <Card key={alert.title}>
            <Badge tone={alert.tone}>{alert.title}</Badge>
            <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{alert.detail}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}