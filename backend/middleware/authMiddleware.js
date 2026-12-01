const jwt = require('jsonwebtoken')

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Please log in first',
    })
  }

  const token = authHeader.split(' ')[1]

  try {
    const userDetails = jwt.verify(token, process.env.JWT_SECRET)
    req.user = userDetails
    next()
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired login token",
    })
  }
}

function allowRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission for this action',
      })
    }

    next()
  }
}

module.exports = {
  verifyToken,
  allowRoles,
}