import { BookOpen, ChartColumnBig, Flame } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import CourseCard from '../components/CourseCard'
import EmptyState from '../components/EmptyState'
import Loader from '../components/Loader'
import { getMyCourses } from '../services/enrollmentService'
import { getErrorMessage, getProgressValue } from '../utils/formatters'

export default function StudentDashboard() {
  const [courses, setCourses] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        setIsLoading(true)
        setError('')
        const data = await getMyCourses()
        setCourses(data)
      } catch (fetchError) {
        setError(getErrorMessage(fetchError, 'Unable to load your dashboard'))
      } finally {
        setIsLoading(false)
      }
    }

    fetchMyCourses()
  }, [])

  const stats = useMemo(() => {
    const totalCourses = courses.length
    const averageProgress = totalCourses
      ? Math.round(courses.reduce((sum, course) => sum + getProgressValue(course), 0) / totalCourses)
      : 0

    return [
      { label: 'Enrolled courses', value: totalCourses, icon: BookOpen },
      { label: 'Average progress', value: `${averageProgress}%`, icon: ChartColumnBig },
      { label: 'Learning momentum', value: totalCourses ? 'Active' : 'Start now', icon: Flame },
    ]
  }, [courses])

  return (
    <section className="space-y-8">
      <div className="rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70 lg:p-10">
        <h1 className="text-4xl font-semibold text-slate-950 dark:text-white sm:text-5xl">Student Dashboard</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300">
          Yahan enrolled courses, progress cards aur learning overview `/my-courses` response ke basis par render hota hai.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <article
              key={stat.label}
              className="rounded-[28px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                <Icon size={22} />
              </div>
              <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
              <p className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">{stat.value}</p>
            </article>
          )
        })}
      </div>

      {isLoading ? <Loader label="Loading your courses..." /> : null}

      {!isLoading && error ? (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      ) : null}

      {!isLoading && !error && courses.length === 0 ? (
        <EmptyState
          action={
            <Link
              className="inline-flex rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-950"
              to="/courses"
            >
              Browse Courses
            </Link>
          }
          description="You have not enrolled in any course yet."
          title="No enrolled courses"
        />
      ) : null}

      {!isLoading && !error && courses.length > 0 ? (
        <div className="grid gap-6 xl:grid-cols-2">
          {courses.map((course) => (
            <CourseCard key={course?.id || course?._id} course={course} showProgress />
          ))}
        </div>
      ) : null}
    </section>
  )
}
