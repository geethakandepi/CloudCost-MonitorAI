import { Router } from 'express'
import { getDashboardSummary } from '../controllers/dashboardController.js'
import { protect } from '../middleware/authMiddleware.js'
import { catchAsync } from '../utils/catchAsync.js'

const dashboardRouter = Router()

dashboardRouter.get(
  '/summary',
  protect,
  catchAsync(getDashboardSummary),
)

export { dashboardRouter }