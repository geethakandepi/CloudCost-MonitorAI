import { Router } from 'express'
import { createArchitectureController, estimateArchitecture, listArchitectures } from '../controllers/architectureController.js'
import { protect } from '../middleware/authMiddleware.js'
import { validateArchitectureRequest } from '../middleware/architectureValidationMiddleware.js'
import { catchAsync } from '../utils/catchAsync.js'

const architectureRouter = Router()

architectureRouter.get(
  '/',
  protect,
  catchAsync(listArchitectures),
)

architectureRouter.post(
  '/estimate',
  validateArchitectureRequest,
  catchAsync(estimateArchitecture),
)

architectureRouter.post(
  '/',
  protect,
  validateArchitectureRequest,
  catchAsync(createArchitectureController),
)

export { architectureRouter }