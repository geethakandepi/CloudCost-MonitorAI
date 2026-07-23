import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'
import { dirname, resolve } from 'path'
import { fileURLToPath } from 'url'

import { notFoundHandler, errorHandler } from './middleware/errorMiddleware.js'
import { apiRouter } from './routes/index.js'

const currentDirectory = dirname(fileURLToPath(import.meta.url))

dotenv.config({ path: resolve(currentDirectory, '../.env') })

const app = express()

const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true)
        return
      }

      callback(new Error('Not allowed by CORS'))
    },
    credentials: true,
  }),
)
app.use(helmet())
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'CloudCost Monitor AI API is healthy',
    timestamp: new Date().toISOString(),
  })
})

app.use('/api/v1', apiRouter)

app.use(notFoundHandler)
app.use(errorHandler)

export { app }