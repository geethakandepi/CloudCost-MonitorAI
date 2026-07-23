import { ApiError } from '../utils/ApiError.js'

function parseServices(services) {
  if (!Array.isArray(services)) {
    throw new ApiError(400, 'services must be an array')
  }

  return services.map((service) => ({
    serviceType: String(service.serviceType || '').trim(),
    quantity: Number(service.quantity),
    unit: String(service.unit || 'units').trim(),
    region: String(service.region || 'us-east-1').trim(),
  }))
}

export function validateArchitectureRequest(req, res, next) {
  const { name, provider, cloudProvider, services, monthlyUsageHours } = req.body
  const resolvedProvider = provider || cloudProvider
  const errors = []

  if (!name || typeof name !== 'string' || name.trim().length < 3) {
    errors.push({ field: 'name', message: 'Architecture name must be at least 3 characters long' })
  }

  if (!['aws', 'azure', 'gcp', 'multi-cloud'].includes(String(resolvedProvider || '').toLowerCase())) {
    errors.push({ field: 'provider', message: 'provider must be aws, azure, gcp, or multi-cloud' })
  }

  if (typeof monthlyUsageHours !== 'number' || monthlyUsageHours <= 0) {
    errors.push({ field: 'monthlyUsageHours', message: 'monthlyUsageHours must be a positive number' })
  }

  try {
    req.body.services = parseServices(services)
  } catch (error) {
    errors.push({ field: 'services', message: error.message })
  }

  if (errors.length > 0) {
    next(new ApiError(400, 'Validation failed', errors))
    return
  }

  req.body.name = name.trim()
  req.body.provider = String(resolvedProvider).toLowerCase()
  next()
}