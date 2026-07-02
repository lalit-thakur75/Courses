import { createContext, useEffect, useMemo, useState } from 'react'
import { getCurrentToken, getCurrentUser, loginUser, logoutUser, registerUser } from '../services/authService'
import { getDashboardRouteByRole, isAdminRole, normalizeRole } from '../utils/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setUser(getCurrentUser())
    setToken(getCurrentToken())
    setIsLoading(false)
  }, [])

  const handleAuthSuccess = (data) => {
    setUser(data.user)
    setToken(data.token)
    return getDashboardRouteByRole(data?.user?.role)
  }

  const value = useMemo(
    () => ({
      user,
      token,
      isLoading,
      isAuthenticated: Boolean(user && token),
      isAdmin: isAdminRole(user?.role),
      login: async (payload) => {
        const data = await loginUser(payload)
        return handleAuthSuccess(data)
      },
      register: async (payload) => {
        const data = await registerUser(payload)
        return handleAuthSuccess(data)
      },
      logout: () => {
        logoutUser()
        setUser(null)
        setToken(null)
      },
      refreshAuth: () => {
        setUser(getCurrentUser())
        setToken(getCurrentToken())
      },
      role: normalizeRole(user?.role),
    }),
    [isLoading, token, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthContext
