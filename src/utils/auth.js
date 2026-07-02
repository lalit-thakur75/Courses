export const AUTH_TOKEN_KEY = 'innovexa_lms_token'
export const AUTH_USER_KEY = 'innovexa_lms_user'

export const normalizeRole = (role = 'student') => String(role).toLowerCase()

export const getDashboardRouteByRole = (role = 'student') => {
  const normalizedRole = normalizeRole(role)

  if (normalizedRole === 'student') {
    return '/student/dashboard'
  }

  return '/admin/dashboard'
}

export const isAdminRole = (role = 'student') => {
  const normalizedRole = normalizeRole(role)
  return normalizedRole === 'admin' || normalizedRole === 'instructor'
}

export const getStoredToken = () => localStorage.getItem(AUTH_TOKEN_KEY)

export const getStoredUser = () => {
  const rawUser = localStorage.getItem(AUTH_USER_KEY)

  if (!rawUser) {
    return null
  }

  try {
    return JSON.parse(rawUser)
  } catch {
    return null
  }
}

export const persistAuth = ({ token, user }) => {
  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token)
  }

  if (user) {
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user))
  }
}

export const clearStoredAuth = () => {
  localStorage.removeItem(AUTH_TOKEN_KEY)
  localStorage.removeItem(AUTH_USER_KEY)
}
