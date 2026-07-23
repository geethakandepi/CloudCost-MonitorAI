import { getCurrentUser, loginUser, registerUser } from '../services/authService.js'

export async function register(req, res) {
  const authResult = await registerUser(req.body)

  res.status(201).json({
    success: true,
    message: authResult.message,
    data: {
      user: authResult.user,
      token: authResult.token,
    },
  })
}

export async function login(req, res) {
  const authResult = await loginUser(req.body)

  res.status(200).json({
    success: true,
    message: authResult.message,
    data: {
      user: authResult.user,
      token: authResult.token,
    },
  })
}

export async function me(req, res) {
  const user = await getCurrentUser(req.user)

  res.status(200).json({
    success: true,
    data: user,
  })
}