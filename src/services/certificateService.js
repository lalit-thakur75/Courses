import api from '../api/axios'

export const downloadCertificate = async (courseId) => {
  const response = await api.get(`/certificates/${courseId}`, {
    responseType: 'blob',
  })

  const url = window.URL.createObjectURL(new Blob([response.data]))
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', `certificate-${courseId}.pdf`)
  document.body.appendChild(link)
  link.click()
  link.remove()
}