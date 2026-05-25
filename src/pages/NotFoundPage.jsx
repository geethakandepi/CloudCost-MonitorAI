import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

export function NotFoundPage() {
  return (
    <div className="grid min-h-[70vh] place-items-center">
      <Card className="max-w-xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-indigo-300/80">404</p>
        <h2 className="mt-4 text-3xl font-semibold text-white">Page not found</h2>
        <p className="mt-3 text-sm leading-6 text-slate-300">The route does not exist, but the app shell and navigation are still intact.</p>
        <div className="mt-6">
          <Button as={Link} to="/dashboard">
            Go to dashboard
          </Button>
        </div>
      </Card>
    </div>
  )
}