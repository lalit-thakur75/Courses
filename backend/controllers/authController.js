const jwt = require('jsonwebtoken')
const User = require('../models/User')

const createToken = (user) => {
  if (!process.env.JWT_SECRET) {
    const error = new Error('JWT_SECRET is not set')
    error.statusCode = 500
    throw error
  }

  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

const sanitizeUser = (user) => ({
  _id: user._id,
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  avatar: user.avatar,
  createdAt: user.createdAt,
})

const register = async (req, res, next) => {
  try {
    const { name, email, password, role, avatar } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email and password are required',
        data: null,
      })
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() })

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User already exists with this email',
        data: null,
      })
    }

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      role,
      avatar,
    })

    const token = createToken(user)

    return res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: {
        token,
        user: sanitizeUser(user),
      },
    })
  } catch (error) {
    throw error
  }
}

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
        data: null,
      })
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password')

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
        data: null,
      })
    }

    const token = createToken(user)

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: sanitizeUser(user),
      },
    })
  } catch (error) {
    throw error
  }
}

const getMe = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Authenticated user fetched successfully',
    data: sanitizeUser(req.user),
  })
}

module.exports = {
  register,
  login,
  getMe,
}
