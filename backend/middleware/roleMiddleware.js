const roleMiddleware = (...allowedRoles) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized access',
      data: null,
    })
  }

  const userRole = req.user.role?.toLowerCase()
  const roles = allowedRoles.map((role) => role.toLowerCase())

  if (!roles.includes(userRole)) {
    return res.status(403).json({
      success: false,
      message: 'You do not have permission to perform this action',
      data: null,
    })
  }

  next()
}

module.exports = roleMiddleware