import { Architecture } from '../models/Architecture.js'
import mongoose from 'mongoose'

const memoryArchitectures = []

function isDatabaseConnected() {
  return mongoose.connection.readyState === 1
}

export async function createArchitecture(architectureData) {
  if (isDatabaseConnected()) {
    return Architecture.create(architectureData)
  }

  const now = new Date()
  const architecture = {
    _id: new mongoose.Types.ObjectId(),
    ...architectureData,
    createdAt: now,
    updatedAt: now,
  }

  memoryArchitectures.push(architecture)
  return architecture
}

export async function findArchitectureById(architectureId) {
  if (isDatabaseConnected()) {
    return Architecture.findById(architectureId)
  }

  return memoryArchitectures.find((architecture) => architecture._id.toString() === architectureId.toString()) || null
}

export async function findArchitecturesByUserId(userId) {
  if (isDatabaseConnected()) {
    return Architecture.find({ userId }).sort({ createdAt: -1 })
  }

  return memoryArchitectures
    .filter((architecture) => architecture.userId.toString() === userId.toString())
    .sort((left, right) => right.createdAt - left.createdAt)
}