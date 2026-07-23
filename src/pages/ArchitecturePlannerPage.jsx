import { useEffect, useMemo, useState } from 'react'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { SectionHeading } from '../components/ui/SectionHeading'
import { cloudCostService } from '../services/cloudCostService'

const initialService = { serviceType: 'compute', quantity: 2, unit: 'instances', region: 'us-east-1' }

const providerLabels = {
  aws: 'AWS',
  azure: 'Azure',
  gcp: 'GCP',
  'multi-cloud': 'Multi-cloud',
}

const defaultForm = {
  name: 'Production checkout platform',
  provider: 'aws',
  monthlyUsageHours: 720,
  services: [initialService],
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value)
}

export function ArchitecturePlannerPage() {
  const [form, setForm] = useState(defaultForm)
  const [result, setResult] = useState(null)
  const [savedArchitectures, setSavedArchitectures] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const estimatedPayload = useMemo(
    () => ({
      name: form.name,
      provider: form.provider,
      cloudProvider: form.provider,
      monthlyUsageHours: Number(form.monthlyUsageHours),
      services: form.services,
    }),
    [form],
  )

  useEffect(() => {
    const controller = new AbortController()

    async function runEstimate() {
      setIsLoading(true)
      setError('')

      try {
        const response = await cloudCostService.estimateArchitecture(estimatedPayload, controller.signal)
        setResult(response.data.data)
      } catch (requestError) {
        setError(requestError?.response?.data?.message || 'Failed to estimate architecture cost')
      } finally {
        setIsLoading(false)
      }
    }

    runEstimate()

    return () => controller.abort()
  }, [estimatedPayload])

  async function handleSaveArchitecture() {
    setError('')

    try {
      const token = window.localStorage.getItem('cloudcostmonitorai-token')
      const response = await cloudCostService.saveArchitecture(estimatedPayload, token)
      setSavedArchitectures((current) => [response.data.data, ...current])
    } catch (requestError) {
      setError(requestError?.response?.data?.message || 'Save failed. Sign in and try again.')
    }
  }

  function updateService(index, field, value) {
    setForm((current) => ({
      ...current,
      services: current.services.map((service, serviceIndex) =>
        serviceIndex === index ? { ...service, [field]: field === 'quantity' ? Number(value) : value } : service,
      ),
    }))
  }

  function addService() {
    setForm((current) => ({
      ...current,
      services: [...current.services, { ...initialService }],
    }))
  }

  function removeService(index) {
    setForm((current) => ({
      ...current,
      services: current.services.length === 1 ? current.services : current.services.filter((_, serviceIndex) => serviceIndex !== index),
    }))
  }

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Architecture planner"
        title="Cloud pricing calculator"
        description="Design an architecture, estimate monthly cost, compare providers, and save the plan after sign-in."
      />

      {error ? <Card className="border-rose-500/30 bg-rose-500/10 text-rose-100">{error}</Card> : null}

      <div className="grid gap-6 xl:grid-cols-[1.1fr_.9fr]">
        <Card>
          <div className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm text-slate-300">
                <span>Architecture name</span>
                <input
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none ring-offset-2 ring-offset-slate-950 focus:ring-2 focus:ring-indigo-400"
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                />
              </label>

              <label className="space-y-2 text-sm text-slate-300">
                <span>Cloud provider</span>
                <select
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none ring-offset-2 ring-offset-slate-950 focus:ring-2 focus:ring-indigo-400"
                  value={form.provider}
                  onChange={(event) => setForm((current) => ({ ...current, provider: event.target.value }))}
                >
                  {Object.entries(providerLabels).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </label>
            </div>

            <label className="space-y-2 text-sm text-slate-300">
              <span>Monthly usage hours</span>
              <input
                type="number"
                min="1"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none ring-offset-2 ring-offset-slate-950 focus:ring-2 focus:ring-indigo-400"
                value={form.monthlyUsageHours}
                onChange={(event) => setForm((current) => ({ ...current, monthlyUsageHours: Number(event.target.value) }))}
              />
            </label>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-white">Services</h3>
                <Button variant="secondary" onClick={addService}>Add service</Button>
              </div>

              <div className="space-y-3">
                {form.services.map((service, index) => (
                  <div key={`${service.serviceType}-${index}`} className="grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 md:grid-cols-[1fr_120px_1fr_120px_auto]">
                    <input
                      className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none"
                      value={service.serviceType}
                      onChange={(event) => updateService(index, 'serviceType', event.target.value)}
                      placeholder="compute"
                    />
                    <input
                      type="number"
                      min="1"
                      className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none"
                      value={service.quantity}
                      onChange={(event) => updateService(index, 'quantity', event.target.value)}
                    />
                    <input
                      className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none"
                      value={service.region}
                      onChange={(event) => updateService(index, 'region', event.target.value)}
                      placeholder="us-east-1"
                    />
                    <input
                      className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none"
                      value={service.unit}
                      onChange={(event) => updateService(index, 'unit', event.target.value)}
                      placeholder="instances"
                    />
                    <Button variant="ghost" className="px-4 py-3" onClick={() => removeService(index)}>
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button onClick={handleSaveArchitecture} disabled={isLoading}>Save architecture</Button>
              <Button variant="secondary" onClick={() => setForm(defaultForm)}>Reset</Button>
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <SectionHeading eyebrow="Cost output" title="Estimated monthly spend" />
            <div className="mt-4 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
                <p className="text-sm text-slate-400">Provider</p>
                <p className="mt-2 text-2xl font-semibold text-white">{providerLabels[form.provider]}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-slate-400">Estimated cost</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{formatCurrency(result?.estimatedCost ?? 0)}</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-slate-400">Potential savings range</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{formatCurrency(result?.savingsEstimate ?? 0)}</p>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-400">Best provider by this estimate</p>
                <Badge tone="info" className="mt-3">{providerLabels[result?.bestProvider] || 'Pending estimate'}</Badge>
              </div>
            </div>
          </Card>

          <Card>
            <SectionHeading eyebrow="Provider comparison" title="Multi-cloud view" />
            <div className="mt-4 space-y-3">
              {result?.comparison ? Object.entries(result.comparison).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span className="text-sm font-medium text-slate-300">{providerLabels[key]}</span>
                  <span className="text-sm font-semibold text-white">{formatCurrency(value)}</span>
                </div>
              )) : null}
            </div>
          </Card>

          <Card>
            <SectionHeading eyebrow="Optimization" title="Suggested actions" />
            <div className="mt-4 space-y-3">
              {result?.optimizationSummary?.map((suggestion) => (
                <div key={suggestion} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-300">
                  {suggestion}
                </div>
              ))}
            </div>
          </Card>

          {savedArchitectures.length > 0 ? (
            <Card>
              <SectionHeading eyebrow="Saved" title="Recent architectures" />
              <div className="mt-4 space-y-3">
                {savedArchitectures.map((architecture) => (
                  <div key={architecture.id} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                    <p className="font-semibold text-white">{architecture.name}</p>
                    <p className="mt-1">{architecture.cloudProvider} · {formatCurrency(architecture.estimatedCost)}</p>
                  </div>
                ))}
              </div>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  )
}