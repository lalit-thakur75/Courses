import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { getDashboardRouteByRole, normalizeRole } from '../utils/auth'

export default function RoleProtectedRoute({ allowedRoles = [] }) {
  const { role } = useAuth()
  const normalizedAllowedRoles = allowedRoles.map((item) => normalizeRole(item))

  if (!normalizedAllowedRoles.includes(role)) {
    return <Navigate replace to={getDashboardRouteByRole(role)} />
  }

  return <Outlet />
}
