import { User } from '../models/User.js'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const memoryUsers = []

function isDatabaseConnected() {
  return mongoose.connection.readyState === 1
}

export async function findUserByEmail(email) {
  const normalizedEmail = email.toLowerCase()

  if (isDatabaseConnected()) {
    return User.findOne({ email: normalizedEmail }).select('+password')
  }

  return memoryUsers.find((user) => user.email === normalizedEmail) || null
}

export async function findUserById(userId) {
  if (isDatabaseConnected()) {
    return User.findById(userId)
  }

  return memoryUsers.find((user) => user._id.toString() === userId.toString()) || null
}

export async function createUser(userData) {
  if (isDatabaseConnected()) {
    return User.create(userData)
  }

  const hashedPassword = await bcrypt.hash(userData.password, Number(process.env.BCRYPT_SALT_ROUNDS || 12))
  const now = new Date()
  const memoryUser = {
    _id: new mongoose.Types.ObjectId(),
    name: userData.name,
    email: userData.email.toLowerCase(),
    password: hashedPassword,
    role: 'user',
    createdAt: now,
    updatedAt: now,
    comparePassword(candidatePassword) {
      return bcrypt.compare(candidatePassword, this.password)
    },
    toJSON() {
      const { password, ...rest } = this
      return rest
    },
  }

  memoryUsers.push(memoryUser)
  return memoryUser
}