export const formatCurrency = (value) => {
  const amount = Number(value)

  if (!Number.isFinite(amount) || amount <= 0) {
    return 'Free'
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export const getProgressValue = (course) => {
  const candidates = [
    course?.progress,
    course?.progressPercentage,
    course?.completionPercentage,
  ]

  const value = candidates.find((item) => Number.isFinite(Number(item)))
  return Number.isFinite(Number(value)) ? Math.min(100, Math.max(0, Number(value))) : 0
}

export const getLessonCount = (course) => course?.lessons?.length ?? course?.lessonCount ?? 0

export const getEnrollmentCount = (course) =>
  course?.enrollmentCount ?? course?.studentsCount ?? course?.enrollments?.length ?? 0

export const getErrorMessage = (error, fallback = 'Something went wrong') =>
  error?.response?.data?.message || error?.message || fallback
