import { app } from './app.js'
import { connectDB } from './config/db.js'

const PORT = process.env.PORT || 5000

async function bootstrap() {
  const databaseConnected = await connectDB()

  if (!databaseConnected) {
    console.warn('Database unavailable, starting in demo mode with in-memory storage')
  }

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
  })
}

bootstrap().catch((error) => {
  console.error('Failed to start server:', error)
  process.exit(1)
})