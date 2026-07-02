import { useEffect, useState } from 'react'
import CourseCard from '../components/CourseCard'
import EmptyState from '../components/EmptyState'
import Loader from '../components/Loader'
import { getCourses } from '../services/courseService'
import { getErrorMessage } from '../utils/formatters'

export default function Courses() {
  const [courses, setCourses] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setIsLoading(true)
        setError('')
        const data = await getCourses()
        setCourses(data)
      } catch (fetchError) {
        setError(getErrorMessage(fetchError, 'Unable to load courses'))
      } finally {
        setIsLoading(false)
      }
    }

    fetchCourses()
  }, [])

  return (
    <section className="space-y-8">
      <div className="rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70 lg:p-10">
        <span className="inline-flex rounded-full bg-brand-blue/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue dark:bg-brand-blue/20 dark:text-blue-200">
          EXPLORE COURSES
        </span>
        <h1 className="mt-5 text-4xl font-semibold text-slate-950 dark:text-white sm:text-5xl">
         Discover Courses to Build Your Skills
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300">
          Explore our collection of online courses, learn from experienced instructors, monitor your progress, and achieve your learning goals with interactive lessons and downloadable certificates.
        </p>
      </div>

      {isLoading ? <Loader label="Loading courses..." /> : null}

      {!isLoading && error ? (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      ) : null}

      {!isLoading && !error && courses.length === 0 ? (
        <EmptyState
          description="No courses found. Connect your backend and add courses to see them here."
          title="No courses found"
        />
      ) : null}

      {!isLoading && !error && courses.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course?.id || course?._id} course={course} />
          ))}
        </div>
      ) : null}
    </section>
  )
}
