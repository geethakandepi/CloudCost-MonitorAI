export function notFoundHandler(req, res, next) {
  const error = new Error(`Route not found - ${req.originalUrl}`)
  error.statusCode = 404
  next(error)
}

export function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode || (res.statusCode !== 200 ? res.statusCode : 500)
  const payload = {
    success: false,
    message: error.message || 'Internal Server Error',
  }

  if (error.details) {
    payload.errors = error.details
  }

  if (process.env.NODE_ENV !== 'production') {
    payload.stack = error.stack
  }

  res.status(statusCode).json(payload)
}