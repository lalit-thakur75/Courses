import { describe, expect, it } from 'vitest'
import { getDashboardRouteByRole, isAdminRole, normalizeRole } from './auth'

describe('auth utils', () => {
  it('normalizes roles to lowercase', () => {
    expect(normalizeRole('Admin')).toBe('admin')
  })

  it('returns student dashboard route for student role', () => {
    expect(getDashboardRouteByRole('student')).toBe('/student/dashboard')
  })

  it('returns admin dashboard route for elevated roles', () => {
    expect(getDashboardRouteByRole('admin')).toBe('/admin/dashboard')
    expect(getDashboardRouteByRole('instructor')).toBe('/admin/dashboard')
  })

  it('detects admin and instructor roles', () => {
    expect(isAdminRole('admin')).toBe(true)
    expect(isAdminRole('instructor')).toBe(true)
    expect(isAdminRole('student')).toBe(false)
  })
})
