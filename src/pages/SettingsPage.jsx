import { Card } from '../components/ui/Card'
import { SectionHeading } from '../components/ui/SectionHeading'

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Platform"
        title="Architecture settings"
        description="Configure the client experience, API integration points, and theme behavior from one place."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Theme architecture</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            The app stores the theme preference in local storage, resolves system preference when needed, and toggles a class on the root element so Tailwind can switch dark mode reliably.
          </p>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">API client</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            Axios is centralized in one client module so auth headers, retry logic, and error handling can be added once instead of repeated in every page.
          </p>
        </Card>
      </div>
    </div>
  )
}