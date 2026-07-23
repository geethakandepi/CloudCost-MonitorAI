import { calculateArchitecture, getUserArchitectures, saveArchitecture } from '../services/architectureService.js'

export async function estimateArchitecture(req, res) {
  const estimation = await calculateArchitecture(req.body)

  res.status(200).json({
    success: true,
    data: estimation,
  })
}

export async function createArchitectureController(req, res) {
  const architecture = await saveArchitecture(req.user._id, req.body)

  res.status(201).json({
    success: true,
    message: 'Architecture saved successfully',
    data: architecture,
  })
}

export async function listArchitectures(req, res) {
  const architectures = await getUserArchitectures(req.user._id)

  res.status(200).json({
    success: true,
    data: architectures,
  })
}