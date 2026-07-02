import api from '../api/axios'

const unwrapResponse = (response) => response?.data?.data ?? response?.data

export const getCourses = async () => {
  const response = await api.get('/courses')
  const data = unwrapResponse(response)
  return Array.isArray(data) ? data : data?.courses ?? []
}

export const getCourseById = async (courseId) => {
  const response = await api.get(`/courses/${courseId}`)
  return unwrapResponse(response)
}

export const createCourse = async (payload) => {
  const response = await api.post('/courses', payload)
  return unwrapResponse(response)
}

export const updateCourse = async (courseId, payload) => {
  const response = await api.put(`/courses/${courseId}`, payload)
  return unwrapResponse(response)
}

export const deleteCourse = async (courseId) => {
  const response = await api.delete(`/courses/${courseId}`)
  return unwrapResponse(response)
}
