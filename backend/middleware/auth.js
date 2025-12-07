import jwt from 'jsonwebtoken'

export const authenticate = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1] || req.headers.authorization

    if (!token) {
      // 개발 모드: 토큰이 없어도 진행 가능
      req.userId = 'anonymous'
      return next()
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
    req.userId = decoded.userId
    next()
  } catch (error) {
    // 개발 모드: 인증 실패해도 계속 진행
    req.userId = 'anonymous'
    next()
  }
}

