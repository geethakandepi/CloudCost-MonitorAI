import { Router } from 'express'
import { login, me, register } from '../controllers/authController.js'
import { protect } from '../middleware/authMiddleware.js'
import { validateLoginRequest, validateRegisterRequest } from '../middleware/validationMiddleware.js'
import { catchAsync } from '../utils/catchAsync.js'

const authRouter = Router()

authRouter.post(
  '/register',
  validateRegisterRequest,
  catchAsync(register),
)

authRouter.post(
  '/login',
  validateLoginRequest,
  catchAsync(login),
)

authRouter.get(
  '/me',
  protect,
  catchAsync(me),
)

export { authRouter }