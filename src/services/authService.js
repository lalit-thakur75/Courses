import api from '../api/axios'
import { clearStoredAuth, getStoredToken, getStoredUser, persistAuth } from '../utils/auth'

const unwrapResponse = (response) => response?.data?.data ?? response?.data

export const registerUser = async (payload) => {
  const response = await api.post('/auth/register', payload)
  const data = unwrapResponse(response)

  if (data?.token && data?.user) {
    persistAuth(data)
  }

  return data
}

export const loginUser = async (payload) => {
  const response = await api.post('/auth/login', payload)
  const data = unwrapResponse(response)

  if (data?.token && data?.user) {
    persistAuth(data)
  }

  return data
}

export const logoutUser = () => {
  clearStoredAuth()
}

export const getCurrentUser = () => getStoredUser()

export const getCurrentToken = () => getStoredToken()
