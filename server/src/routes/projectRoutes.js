import { Router } from 'express'
import { listProjects } from '../controllers/projectController.js'
import { catchAsync } from '../utils/catchAsync.js'

const projectRouter = Router()

projectRouter.get(
  '/',
  catchAsync(listProjects),
)

export { projectRouter }