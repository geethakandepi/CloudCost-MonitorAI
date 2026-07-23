import { Project } from '../models/Project.js'
import mongoose from 'mongoose'

const memoryProjects = []

function isDatabaseConnected() {
  return mongoose.connection.readyState === 1
}

export async function findAllProjects() {
  if (isDatabaseConnected()) {
    return Project.find().sort({ createdAt: -1 })
  }

  return memoryProjects
}