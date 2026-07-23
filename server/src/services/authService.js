import jwt from 'jsonwebtoken'

import { ApiError } from '../utils/ApiError.js'
import { createUser, findUserByEmail } from '../repositories/authRepository.js'

function getJwtConfig() {
  const secret = process.env.JWT_SECRET
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d'

  if (!secret) {
    throw new ApiError(500, 'JWT_SECRET is not configured')
  }

  return { secret, expiresIn }
}

function signToken(user) {
  const { secret, expiresIn } = getJwtConfig()

  return jwt.sign(
    {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
    },
    secret,
    { expiresIn },
  )
}

function serializeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  }
}

function buildAuthResponse(user, message) {
  return {
    message,
    token: signToken(user),
    user: serializeUser(user),
  }
}

export async function registerUser({ name, email, password }) {
  const normalizedEmail = email.toLowerCase()
  const existingUser = await findUserByEmail(normalizedEmail)

  if (existingUser) {
    throw new ApiError(409, 'A user with this email already exists')
  }

  const user = await createUser({
    name,
    email: normalizedEmail,
    password,
  })

  return buildAuthResponse(user, 'User registered successfully')
}

export async function loginUser({ email, password }) {
  const user = await findUserByEmail(email)

  if (!user) {
    throw new ApiError(401, 'Invalid email or password')
  }

  const isPasswordValid = await user.comparePassword(password)

  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid email or password')
  }

  return buildAuthResponse(user, 'Login successful')
}

export async function getCurrentUser(user) {
  if (!user) {
    throw new ApiError(404, 'User not found')
  }

  return serializeUser(user)
}

export function verifyJwtToken(token) {
  const { secret } = getJwtConfig()
  return jwt.verify(token, secret)
}