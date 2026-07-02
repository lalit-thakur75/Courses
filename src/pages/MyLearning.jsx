import { useEffect, useState } from 'react'
import EmptyState from '../components/EmptyState'
import Loader from '../components/Loader'
import { getMyCourses } from '../services/enrollmentService'
import { updateProgress } from '../services/progressService'
import { getErrorMessage, getProgressValue } from '../utils/formatters'
import { downloadCertificate } from '../services/certificateService'

export default function MyLearning() {
  const [courses, setCourses] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitState, setSubmitState] = useState({})

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setIsLoading(true)
        setError('')
        const data = await getMyCourses()
        setCourses(data)
      } catch (fetchError) {
        setError(getErrorMessage(fetchError, 'Unable to load learning progress'))
      } finally {
        setIsLoading(false)
      }
    }

    fetchCourses()
  }, [])

  const handleProgressUpdate = async (courseId, currentProgress) => {
    const nextProgress = Math.min(100, currentProgress + 10)

    try {
      setSubmitState((current) => ({
        ...current,
        [courseId]: { loading: true, error: '', success: '' },
      }))

      await updateProgress({ courseId, progress: nextProgress })

      setCourses((current) =>
        current.map((course) =>
          (course?.id || course?._id) === courseId ? { ...course, progress: nextProgress } : course,
        ),
      )

      setSubmitState((current) => ({
        ...current,
        [courseId]: { loading: false, error: '', success: 'Progress updated.' },
      }))
    } catch (updateError) {
      setSubmitState((current) => ({
        ...current,
        [courseId]: {
          loading: false,
          error: getErrorMessage(updateError, 'Progress update failed'),
          success: '',
        },
      }))
    }
  }

  return (
    <section className="space-y-8">
      <div className="rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70 lg:p-10">
        <h1 className="text-4xl font-semibold text-slate-950 dark:text-white sm:text-5xl">My Learning</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300">
          My learning page enrolled courses aur `/progress` endpoint integration structure ko show karta hai.
        </p>
      </div>

      {isLoading ? <Loader label="Loading your learning data..." /> : null}

      {!isLoading && error ? (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      ) : null}

      {!isLoading && !error && courses.length === 0 ? (
        <EmptyState
          description="No enrolled courses found. Enroll from the course detail page to populate this screen."
          title="No courses found"
        />
      ) : null}

      {!isLoading && !error && courses.length > 0 ? (
        <div className="space-y-6">
          {courses.map((course) => {
            const courseId = course?.id || course?._id
            const progress = getProgressValue(course)
            const state = submitState[courseId] || {}

            return (
              <article
                key={courseId}
                className="rounded-[28px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue dark:bg-brand-blue/20 dark:text-blue-200">
                        {course?.category || 'General'}
                      </span>
                      <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        {(course?.lessons?.length ?? course?.lessonCount ?? 0)} lessons
                      </span>
                    </div>
                    <h2 className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">{course?.title}</h2>
                    <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">
                      {course?.description || 'Course description is not available.'}
                    </p>
                  </div>

                  <div className="w-full max-w-sm rounded-3xl border border-slate-200/70 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/5">
                    <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      <span>Progress</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                      <div className="h-2 rounded-full bg-brand-gradient" style={{ width: `${progress}%` }} />
                    </div>
                    <button
                      className="mt-5 inline-flex w-full items-center justify-center rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-purple disabled:cursor-not-allowed disabled:opacity-70 dark:bg-white dark:text-slate-950"
                      disabled={state.loading || progress >= 100}
                      onClick={() => handleProgressUpdate(courseId, progress)}
                      type="button"
                    >
                      {state.loading ? 'Updating...' : progress >= 100 ? 'Completed' : 'Update +10%'}
                    </button>
{progress >= 100 && (
  <button
    onClick={() => downloadCertificate(courseId)}
    className="mt-3 inline-flex w-full items-center justify-center rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
    type="button"
  >
    Download Certificate
  </button>
)}
                    {state.error ? <p className="mt-3 text-sm text-rose-500">{state.error}</p> : null}
                    {state.success ? <p className="mt-3 text-sm text-emerald-500">{state.success}</p> : null}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      ) : null}
    </section>
  )
}
