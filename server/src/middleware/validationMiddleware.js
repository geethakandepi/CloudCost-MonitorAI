import { ApiError } from '../utils/ApiError.js'

function buildValidationError(errors) {
  return new ApiError(400, 'Validation failed', errors)
}

function isValidEmail(email) {
  return typeof email === 'string' && /^\S+@\S+\.\S+$/.test(email.trim())
}

function isStrongPassword(password) {
  return typeof password === 'string' && password.trim().length >= 8
}

export function validateRegisterRequest(req, res, next) {
  const errors = []
  const { name, email, password } = req.body

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push({ field: 'name', message: 'Name must be at least 2 characters long' })
  }

  if (!isValidEmail(email)) {
    errors.push({ field: 'email', message: 'Email must be a valid email address' })
  }

  if (!isStrongPassword(password)) {
    errors.push({ field: 'password', message: 'Password must be at least 8 characters long' })
  }

  if (errors.length > 0) {
    next(buildValidationError(errors))
    return
  }

  req.body.name = name.trim()
  req.body.email = email.trim().toLowerCase()
  next()
}

export function validateLoginRequest(req, res, next) {
  const errors = []
  const { email, password } = req.body

  if (!isValidEmail(email)) {
    errors.push({ field: 'email', message: 'Email must be a valid email address' })
  }

  if (typeof password !== 'string' || password.trim().length === 0) {
    errors.push({ field: 'password', message: 'Password is required' })
  }

  if (errors.length > 0) {
    next(buildValidationError(errors))
    return
  }

  req.body.email = email.trim().toLowerCase()
  next()
}