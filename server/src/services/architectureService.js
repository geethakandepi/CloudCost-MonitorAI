import { ApiError } from '../utils/ApiError.js'
import { createArchitecture, findArchitecturesByUserId } from '../repositories/architectureRepository.js'
import { estimateCloudArchitecture } from './pricingService.js'
import { createOptimizationReport } from '../repositories/optimizationRepository.js'

function serializeArchitecture(architecture) {
  return {
    id: architecture._id,
    name: architecture.name,
    cloudProvider: architecture.cloudProvider,
    services: architecture.services,
    monthlyUsageHours: architecture.monthlyUsageHours,
    estimatedCost: architecture.estimatedCost,
    comparison: architecture.comparison,
    optimizationSummary: architecture.optimizationSummary,
    createdAt: architecture.createdAt,
    updatedAt: architecture.updatedAt,
  }
}

export async function saveArchitecture(userId, payload) {
  const estimation = estimateCloudArchitecture(payload)

  const architecture = await createArchitecture({
    userId,
    name: payload.name,
    cloudProvider: payload.provider,
    services: payload.services,
    monthlyUsageHours: payload.monthlyUsageHours,
    estimatedCost: estimation.estimatedCost,
    comparison: estimation.comparison,
    optimizationSummary: estimation.optimizationSummary,
  })

  await createOptimizationReport({
    architectureId: architecture._id,
    suggestions: estimation.optimizationSummary,
    savingsEstimate: estimation.savingsEstimate,
  })

  return serializeArchitecture(architecture)
}

export async function getUserArchitectures(userId) {
  const architectures = await findArchitecturesByUserId(userId)
  return architectures.map(serializeArchitecture)
}

export async function calculateArchitecture(payload) {
  if (!payload?.name) {
    throw new ApiError(400, 'Architecture name is required')
  }

  return {
    name: payload.name,
    ...estimateCloudArchitecture(payload),
  }
}