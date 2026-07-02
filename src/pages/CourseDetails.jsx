import { Clock3, PlayCircle, Tag } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import Loader from '../components/Loader'
import { useAuth } from '../context/useAuth'
import { getCourseById } from '../services/courseService'
import { getLessonsByCourse } from '../services/lessonService'
import { enrollInCourse } from '../services/enrollmentService'
import { formatCurrency, getErrorMessage } from '../utils/formatters'
import { createPayment } from "../services/paymentService";
import { updateProgress } from '../services/progressService'

export default function CourseDetails() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated, role } = useAuth()
  const [course, setCourse] = useState(null)
  const [lessons, setLessons] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [enrollState, setEnrollState] = useState({ loading: false, error: '', success: '' })
const [showPayment, setShowPayment] = useState(false)
const [paymentMethod, setPaymentMethod] = useState('')

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setIsLoading(true)
        setError('')
        const data = await getCourseById(courseId)
const courseData = data?.course ?? data?.data ?? data
setCourse(courseData)

const lessonData = await getLessonsByCourse(courseId)
setLessons(lessonData?.data ?? lessonData?.lessons ?? [])
      } catch (fetchError) {
        setError(getErrorMessage(fetchError, 'Unable to load course details'))
      } finally {
        setIsLoading(false)
      }
    }

    fetchCourse()
  }, [courseId])

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/courses/${courseId}` } } })
      return
    }

    if (role !== 'student') {
      setEnrollState({
        loading: false,
        error: 'Only students can enroll in courses from this page.',
        success: '',
      })
      return
    }

    try {
      setEnrollState({ loading: true, error: '', success: '' })
      await enrollInCourse({ courseId })
      setEnrollState({ loading: false, error: '', success: 'Enrollment successful. Please complete payment.' })
setShowPayment(true)
    } catch (enrollError) {
      setEnrollState({
        loading: false,
        error: getErrorMessage(enrollError, 'Enrollment failed'),
        success: '',
      })
    }
  }

  if (isLoading) {
    return <Loader label="Loading course details..." />
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
        {error}
      </div>
    )
  }

  if (!course) {
    return <EmptyState description="No course found for this ID." title="Course not found" />
  }

  

  return (
    <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-8">
        <div className="overflow-hidden rounded-[32px] border border-white/20 bg-white/75 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70">
          {course?.thumbnail ? (
            <img alt={course?.title} className="h-72 w-full object-cover" src={course.thumbnail} />
          ) : (
            <div className="flex h-72 items-center justify-center bg-brand-gradient p-6 text-center text-white">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-white/80">Innovexa Course</p>
                <h1 className="mt-4 text-4xl font-semibold text-white">{course?.title}</h1>
              </div>
            </div>
          )}

          <div className="space-y-6 p-6 lg:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue dark:bg-brand-blue/20 dark:text-blue-200">
                {course?.category || 'General'}
              </span>
              <span className="rounded-full bg-brand-pink/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-pink dark:bg-brand-pink/20 dark:text-pink-200">
                {formatCurrency(course?.price)}
              </span>
            </div>

            <div>
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{course?.title}</h2>
              <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">
                {course?.description || 'Course description is not available.'}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/5">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Instructor</p>
                <p className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">
                  {course?.instructor?.name || 'Not provided'}
                </p>
              </div>
              <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/5">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Lessons</p>
                <p className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">{lessons.length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70">
          <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">Lessons</h3>
          {lessons.length === 0 ? (
            <div className="mt-6">
              <EmptyState
                description="No lessons found for this course. Add lessons from admin dashboard after backend data is available."
                title="No lessons available"
              />
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {lessons.map((lesson, index) => (
                <div
                  key={lesson?.id || lesson?._id || `${lesson?.title}-${index}`}
                  className="rounded-3xl border border-slate-200/70 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
  <p className="text-sm font-semibold text-slate-950 dark:text-white">
    {index + 1}. {lesson?.title || 'Untitled lesson'}
  </p>

  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
    {lesson?.description || 'Lesson description is not available.'}
  </p>

  <button
    type="button"
    onClick={async () => {
      if (lesson?.videoUrl) {
        window.open(lesson.videoUrl, '_blank')
      }

      await updateProgress({
        courseId,
        lessonId: lesson?._id || lesson?.id,
        isCompleted: true,
      })

      alert('Lesson completed and progress updated')
    }}
    className="mt-4 rounded-2xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-950"
  >
    Open Lesson
  </button>
</div>
                    <div className="flex flex-wrap gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <PlayCircle size={14} />
                        Video URL
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock3 size={14} />
                        Lesson {index + 1}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <aside className="h-fit rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70 lg:sticky lg:top-28">
        <div className="flex items-center gap-3 text-brand-purple">
          <Tag size={20} />
          <p className="text-sm font-semibold uppercase tracking-[0.18em]">Enrollment Panel</p>
        </div>
        <p className="mt-5 text-4xl font-semibold text-slate-950 dark:text-white">{formatCurrency(course?.price)}</p>
        <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
          Enroll button calls the backend enroll endpoint. If the API fails, the error message will appear here.
        </p>

        <button
          className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-purple disabled:cursor-not-allowed disabled:opacity-70 dark:bg-white dark:text-slate-950"
          disabled={enrollState.loading}
          onClick={handleEnroll}
          type="button"
        >
          {enrollState.loading ? 'Enrolling...' : 'Enroll Now'}
        </button>

        {enrollState.error ? (
          <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
            {enrollState.error}
          </div>
        ) : null}

        {enrollState.success ? (
  <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
    {enrollState.success}
  </div>
) : null}

{showPayment ? (
  <div className="mt-5 rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5">
    <h4 className="text-lg font-semibold text-slate-950 dark:text-white">
      Choose Payment Method
    </h4>

    <div className="mt-4 grid gap-3">
      {["UPI", "Card", "Net Banking"].map((method) => (
        <button
          key={method}
          type="button"
          onClick={() => setPaymentMethod(method)}
          className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${
            paymentMethod === method
              ? "border-brand-purple bg-brand-purple text-white"
              : "border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
          }`}
        >
          {method}
        </button>
      ))}
    </div>

    {paymentMethod ? (
     <button
  type="button"
  onClick={async () => {
    try {
      await createPayment({
        courseId,
        amount: course?.price || 0,
        method: paymentMethod,
      });

      alert(`Payment successful with ${paymentMethod}`);
    } catch (error) {
      alert(getErrorMessage(error, "Payment failed"));
    }
  }}
  className="mt-4 w-full rounded-2xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-white"
>
  Pay {formatCurrency(course?.price)}
</button>
    ) : null}
  </div>
) : null}

      </aside>
    </section>
  )
}  