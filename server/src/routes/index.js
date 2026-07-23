import { Router } from 'express'
import { authRouter } from './authRoutes.js'
import { projectRouter } from './projectRoutes.js'
import { dashboardRouter } from './dashboardRoutes.js'
import { architectureRouter } from './architectureRoutes.js'

const apiRouter = Router()

apiRouter.use('/auth', authRouter)
apiRouter.use('/projects', projectRouter)
apiRouter.use('/dashboard', dashboardRouter)
apiRouter.use('/architectures', architectureRouter)

export { apiRouter }