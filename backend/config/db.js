const mongoose = require('mongoose')

mongoose.set('bufferCommands', false)

const connectionState = {
  isConnected: false,
  readyState: mongoose.connection.readyState,
  lastError: null,
}

const setState = (patch) => {
  connectionState.isConnected = patch.isConnected ?? connectionState.isConnected
  connectionState.readyState = patch.readyState ?? connectionState.readyState
  connectionState.lastError = patch.lastError ?? connectionState.lastError
}

mongoose.connection.on('connected', () => {
  setState({ isConnected: true, readyState: mongoose.connection.readyState, lastError: null })
})

mongoose.connection.on('disconnected', () => {
  setState({ isConnected: false, readyState: mongoose.connection.readyState })
})

mongoose.connection.on('error', (error) => {
  setState({ isConnected: false, readyState: mongoose.connection.readyState, lastError: error })
})

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    const error = new Error('MONGO_URI is not set')
    error.statusCode = 500
    throw error
  }

  try {
    await mongoose.connect(process.env.MONGO_URI)
    setState({ isConnected: true, readyState: mongoose.connection.readyState, lastError: null })
    console.log(`MongoDB connected: ${mongoose.connection.host}`)
    return mongoose.connection
  } catch (error) {
    setState({ isConnected: false, readyState: mongoose.connection.readyState, lastError: error })
    throw error
  }
}

const getDbState = () => ({
  isConnected: connectionState.isConnected,
  readyState: connectionState.readyState,
  lastError: connectionState.lastError ? { name: connectionState.lastError.name, message: connectionState.lastError.message } : null,
})

module.exports = {
  connectDB,
  getDbState,
}
