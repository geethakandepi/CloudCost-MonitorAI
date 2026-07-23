import { getProjects } from '../services/projectService.js'

export async function listProjects(req, res) {
  const projects = await getProjects()

  res.status(200).json({
    success: true,
    data: projects,
  })
}