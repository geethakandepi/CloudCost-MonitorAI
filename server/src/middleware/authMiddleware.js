import { ApiError } from '../utils/ApiError.js'
import { findUserById } from '../repositories/authRepository.js'
import { verifyJwtToken } from '../services/authService.js'

export async function protect(req, res, next) {
  const authorizationHeader = req.headers.authorization || ''

  if (!authorizationHeader.startsWith('Bearer ')) {
    next(new ApiError(401, 'Authorization token is required'))
    return
  }

  const token = authorizationHeader.slice(7).trim()

  if (!token) {
    next(new ApiError(401, 'Authorization token is required'))
    return
  }

  try {
    const decodedToken = verifyJwtToken(token)
    const user = await findUserById(decodedToken.sub)

    if (!user) {
      next(new ApiError(401, 'The token is valid but the user no longer exists'))
      return
    }

    req.user = user
    next()
  } catch {
    next(new ApiError(401, 'Invalid or expired token'))
  }
}