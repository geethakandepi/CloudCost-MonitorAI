import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { dirname, resolve } from 'path'
import { fileURLToPath } from 'url'

const currentDirectory = dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: resolve(currentDirectory, '../../.env') })

export async function connectDB() {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cloudcostmonitorai'

  if (!mongoURI || mongoURI === 'your_mongodb_connection_string') {
    console.warn('MONGODB_URI is not configured, skipping MongoDB connection')
    return false
  }

  mongoose.set('strictQuery', true)

  try {
    await mongoose.connect(mongoURI)
    console.log('MongoDB connected')
    return true
  } catch (error) {
    console.warn('MongoDB connection failed, falling back to demo mode:', error.message)
    return false
  }
}