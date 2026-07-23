import { ApiError } from '../utils/ApiError.js'

const providerMultipliers = {
  aws: 1,
  azure: 0.96,
  gcp: 0.93,
}

const serviceRates = {
  compute: 0.12,
  storage: 0.03,
  database: 0.18,
  network: 0.08,
  kubernetes: 0.22,
  ai: 0.35,
}

function normalizeServices(services) {
  if (!Array.isArray(services) || services.length === 0) {
    throw new ApiError(400, 'At least one service is required for estimation')
  }

  return services.map((service) => {
    if (!service?.serviceType || typeof service.quantity !== 'number' || service.quantity <= 0) {
      throw new ApiError(400, 'Each service must include serviceType and a positive quantity')
    }

    return {
      serviceType: String(service.serviceType).toLowerCase(),
      quantity: service.quantity,
      unit: service.unit || 'units',
      region: service.region || 'us-east-1',
    }
  })
}

function estimateServiceCost(service) {
  const baseRate = serviceRates[service.serviceType] ?? 0.1
  return service.quantity * baseRate
}

function roundCost(value) {
  return Math.round(value * 100) / 100
}

function buildOptimizationSuggestions({ provider, monthlyCost, monthlyUsageHours, services }) {
  const suggestions = []

  if (provider === 'aws' && monthlyCost > 1000) {
    suggestions.push('Use Savings Plans or Reserved Instances for steady workloads.')
  }

  if (services.some((service) => service.serviceType === 'kubernetes')) {
    suggestions.push('Right-size node pools and use cluster autoscaling to reduce idle capacity.')
  }

  if (services.some((service) => service.serviceType === 'storage')) {
    suggestions.push('Move cold data to archival storage tiers.')
  }

  if (monthlyUsageHours > 500) {
    suggestions.push('Use scheduled start/stop policies for non-production resources.')
  }

  if (suggestions.length === 0) {
    suggestions.push('The architecture is already efficient, but keep monitoring usage spikes.')
  }

  return suggestions
}

export function estimateCloudArchitecture({ provider, services, monthlyUsageHours }) {
  const normalizedProvider = String(provider || '').toLowerCase()

  if (!providerMultipliers[normalizedProvider] && normalizedProvider !== 'multi-cloud') {
    throw new ApiError(400, 'cloudProvider must be aws, azure, gcp, or multi-cloud')
  }

  const normalizedServices = normalizeServices(services)
  const providerFactor = normalizedProvider === 'multi-cloud' ? 1.08 : providerMultipliers[normalizedProvider]
  const usageFactor = monthlyUsageHours / 720

  const baseCost = normalizedServices.reduce((total, service) => total + estimateServiceCost(service), 0)
  const monthlyCost = roundCost(baseCost * providerFactor * usageFactor)

  const comparison = {
    aws: roundCost(baseCost * providerMultipliers.aws * usageFactor),
    azure: roundCost(baseCost * providerMultipliers.azure * usageFactor),
    gcp: roundCost(baseCost * providerMultipliers.gcp * usageFactor),
  }

  const bestProvider = Object.entries(comparison).sort((left, right) => left[1] - right[1])[0]
  const savingsEstimate = roundCost(Math.max(...Object.values(comparison)) - Math.min(...Object.values(comparison)))

  return {
    estimatedCost: monthlyCost,
    comparison,
    bestProvider: bestProvider[0],
    optimizationSummary: buildOptimizationSuggestions({
      provider: normalizedProvider,
      monthlyCost,
      monthlyUsageHours,
      services: normalizedServices,
    }),
    savingsEstimate,
  }
}