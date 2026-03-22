import jwt from 'jsonwebtoken'

const { JWT_SECRET = 'dev-secret' } = process.env

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization || ''
  const [, token] = header.split(' ')

  if (!token) {
    return res
      .status(401)
      .json({ status: 'error', message: 'Authorization token missing.' })
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET)
    req.user = {
      id: payload.sub,
      email: payload.email,
      role: payload.role || 'user',
    }
    return next()
  } catch {
    return res
      .status(401)
      .json({ status: 'error', message: 'Invalid or expired token.' })
  }
}

export function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res
        .status(401)
        .json({ status: 'error', message: 'Authentication required.' })
    }

    if (!roles.includes(req.user.role)) {
      return res
        .status(403)
        .json({ status: 'error', message: 'Forbidden: insufficient permissions.' })
    }

    return next()
  }
}


