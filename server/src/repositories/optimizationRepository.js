import { OptimizationReport } from '../models/OptimizationReport.js'
import mongoose from 'mongoose'

const memoryOptimizationReports = []

function isDatabaseConnected() {
  return mongoose.connection.readyState === 1
}

export async function createOptimizationReport(reportData) {
  if (isDatabaseConnected()) {
    return OptimizationReport.create(reportData)
  }

  const report = {
    _id: new mongoose.Types.ObjectId(),
    ...reportData,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  memoryOptimizationReports.push(report)
  return report
}

export async function findOptimizationReportsByArchitectureId(architectureId) {
  if (isDatabaseConnected()) {
    return OptimizationReport.find({ architectureId }).sort({ createdAt: -1 })
  }

  return memoryOptimizationReports
    .filter((report) => report.architectureId.toString() === architectureId.toString())
    .sort((left, right) => right.createdAt - left.createdAt)
}