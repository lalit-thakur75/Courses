import api from '../api/axios'

const unwrapResponse = (response) => response?.data?.data ?? response?.data

export const updateProgress = async (payload) => {
  const response = await api.put('/progress', payload)
  return unwrapResponse(response)
}
export const getAllProgress = async () => {
  const response = await api.get('/progress')
  return unwrapResponse(response)
}