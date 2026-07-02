import api from '../api/axios'

const unwrapResponse = (response) => response?.data?.data ?? response?.data

export const enrollInCourse = async (payload) => {
  const response = await api.post('/enroll', payload)
  return unwrapResponse(response)
}

export const getMyCourses = async () => {
  const response = await api.get('/enroll/my-courses')
  const data = unwrapResponse(response)
  return Array.isArray(data) ? data : data?.courses ?? []
}
