import { BarChart3, BookPlus, Layers3, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';
import {
  createCourse,
  deleteCourse,
  getCourseById,
  getCourses,
  updateCourse,
} from '../services/courseService';
import { createLesson, deleteLesson, updateLesson } from '../services/lessonService';
import { getEnrollmentCount, getErrorMessage, getLessonCount, getProgressValue } from '../utils/formatters';
import { getAllPayments } from '../services/paymentService';
import { useAuth } from "../context/useAuth";
import { getAllProgress } from '../services/progressService'

const initialCourseForm = {
  title: '',
  description: '',
  category: '',
  price: '',
  thumbnail: '',
}

const initialLessonForm = {
  title: '',
  description: '',
  videoUrl: '',
  order: 1,
}

export default function AdminDashboard() {
  const { user, role } = useAuth();
  const [courses, setCourses] = useState([])
  const [selectedCourseId, setSelectedCourseId] = useState('')
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [courseForm, setCourseForm] = useState(initialCourseForm)
  const [lessonForm, setLessonForm] = useState(initialLessonForm)
  const [editingCourseId, setEditingCourseId] = useState('')
  const [editingLessonId, setEditingLessonId] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [pageError, setPageError] = useState('')
  const [courseAction, setCourseAction] = useState({ loading: false, error: '', success: '' })
  const [lessonAction, setLessonAction] = useState({ loading: false, error: '', success: '' })
const [payments, setPayments] = useState([])

const [progressList, setProgressList] = useState([])

const fetchCoursesData = useCallback(async () => {
  try {
    setIsLoading(true)
    setPageError('')

    // Courses
    const data = await getCourses()
    setCourses(data)

    // Progress (Admin + Instructor)
    const progressRes = await getAllProgress()
    console.log("Progress API Response:", progressRes)
    setProgressList(progressRes?.data || progressRes || [])

    // Payments (Sirf Admin ke liye)
    if (role === 'admin') {
      const paymentRes = await getAllPayments()
      console.log("Payments API Response:", paymentRes)
      setPayments(paymentRes?.data || [])
    }

    // Selected Course
    const firstCourseId =
      selectedCourseId || data[0]?.id || data[0]?._id || ""

    setSelectedCourseId(firstCourseId)

  } catch (error) {
    console.error(error)
    setPageError(getErrorMessage(error, "Unable to load admin data"))
  } finally {
    setIsLoading(false)
  }
}, [selectedCourseId, role])

  useEffect(() => {
    fetchCoursesData()
  }, [fetchCoursesData])

  useEffect(() => {
    if (!selectedCourseId) {
      setSelectedCourse(null)
      return
    }

    const fetchSelectedCourse = async () => {
      try {
        const data = await getCourseById(selectedCourseId)
        setSelectedCourse(data?.course ?? data)
        
      } catch (error) {
        setLessonAction({
          loading: false,
          error: getErrorMessage(error, 'Unable to load lessons'),
          success: '',
        })
      }
    }

    fetchSelectedCourse()
  }, [selectedCourseId])

  const analytics = useMemo(() => {
    const totalCourses = courses.length
    const totalLessons = courses.reduce((sum, course) => sum + getLessonCount(course), 0)
    const totalEnrollments = courses.reduce((sum, course) => sum + getEnrollmentCount(course), 0)
   const averageProgress = progressList.length
  ? Math.round(
      progressList.reduce((sum, item) => sum + Number(item.progress || 0), 0) /
        progressList.length
    )
  : 0

    return [
      { label: 'Total courses', value: totalCourses, icon: BookPlus },
      { label: 'Lessons tracked', value: totalLessons, icon: Layers3 },
      { label: 'Enrollments', value: totalEnrollments, icon: BarChart3 },
      { label: 'Average progress', value: `${averageProgress}%`, icon: BarChart3 },
    ]
  }, [courses])

  const resetCourseForm = () => {
    setCourseForm(initialCourseForm)
    setEditingCourseId('')
  }

  const resetLessonForm = () => {
    setLessonForm(initialLessonForm)
    setEditingLessonId('')
  }

  const handleCourseSubmit = async (event) => {
    event.preventDefault()

    try {
      setCourseAction({ loading: true, error: '', success: '' })
      const payload = { ...courseForm, price: Number(courseForm.price || 0) }

      if (editingCourseId) {
        await updateCourse(editingCourseId, payload)
      } else {
        await createCourse(payload)
      }

      await fetchCoursesData()
      resetCourseForm()
      setCourseAction({
        loading: false,
        error: '',
        success: editingCourseId ? 'Course updated successfully.' : 'Course created successfully.',
      })
    } catch (error) {
      setCourseAction({ loading: false, error: getErrorMessage(error, 'Course action failed'), success: '' })
    }
  }

  const handleLessonSubmit = async (event) => {
    event.preventDefault()

    if (!selectedCourseId) {
      setLessonAction({ loading: false, error: 'Select a course first.', success: '' })
      return
    }

    try {
      setLessonAction({ loading: true, error: '', success: '' })
      const payload = { ...lessonForm, courseId: selectedCourseId, order: Number(lessonForm.order || 1) }

      if (editingLessonId) {
        await updateLesson(editingLessonId, payload)
      } else {
        await createLesson(payload)
      }

      const data = await getCourseById(selectedCourseId)
      setSelectedCourse(data?.course ?? data)
      await fetchCoursesData()
      resetLessonForm()
      setLessonAction({
        loading: false,
        error: '',
        success: editingLessonId ? 'Lesson updated successfully.' : 'Lesson created successfully.',
      })
    } catch (error) {
      setLessonAction({ loading: false, error: getErrorMessage(error, 'Lesson action failed'), success: '' })
    }
  }

  const startCourseEdit = (course) => {
    setEditingCourseId(course?.id || course?._id)
    setCourseForm({
      title: course?.title || '',
      description: course?.description || '',
      category: course?.category || '',
      price: course?.price || '',
      thumbnail: course?.thumbnail || '',
    })
  }

  const startLessonEdit = (lesson) => {
    setEditingLessonId(lesson?.id || lesson?._id)
    setLessonForm({
      title: lesson?.title || '',
      description: lesson?.description || '',
      videoUrl: lesson?.videoUrl || '',
      order: lesson?.order || 1,
    })
  }

  const handleDeleteCourse = async (courseId) => {
    try {
      setCourseAction({ loading: true, error: '', success: '' })
      await deleteCourse(courseId)
      await fetchCoursesData()
      if (selectedCourseId === courseId) {
        setSelectedCourseId('')
        setSelectedCourse(null)
      }
      setCourseAction({ loading: false, error: '', success: 'Course deleted successfully.' })
    } catch (error) {
      setCourseAction({ loading: false, error: getErrorMessage(error, 'Delete failed'), success: '' })
    }
  }

  const handleDeleteLesson = async (lessonId) => {
    try {
      setLessonAction({ loading: true, error: '', success: '' })
      await deleteLesson(lessonId)
      const data = await getCourseById(selectedCourseId)
      setSelectedCourse(data?.course ?? data)
      await fetchCoursesData()
      setLessonAction({ loading: false, error: '', success: 'Lesson deleted successfully.' })
    } catch (error) {
      setLessonAction({ loading: false, error: getErrorMessage(error, 'Delete failed'), success: '' })
    }
  }

  if (isLoading) {
    return <Loader label="Loading admin workspace..." />
  }

  return (
    <section className="space-y-8">
      <div className="rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70 lg:p-10">
       <h1 className="text-4xl font-semibold text-slate-950 dark:text-white sm:text-5xl">
  {role === 'admin' ? 'Admin Dashboard' : 'Instructor Dashboard'}
</h1>

<p className="mt-4 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300">
  {role === 'admin'
    ? 'Manage courses, lessons, payments, students and overall LMS activity.'
    : 'Manage your courses, lessons and student progress.'}
</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {analytics.map((item) => {
          const Icon = item.icon

          return (
            <article
              key={item.label}
              className="rounded-[28px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                <Icon size={22} />
              </div>
              <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
              <p className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">{item.value}</p>
            </article>
          )
        })}
      </div>

      {pageError ? (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
          {pageError}
        </div>
      ) : null}

      <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-8">
          <div className="rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
                {editingCourseId ? 'Edit Course' : 'Create Course'}
              </h2>
              {editingCourseId ? (
                <button className="text-sm font-semibold text-brand-purple" onClick={resetCourseForm} type="button">
                  Reset
                </button>
              ) : null}
            </div>

            <form className="space-y-4" onSubmit={handleCourseSubmit}>
              {['title', 'category', 'thumbnail'].map((field) => (
                <input
                  key={field}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-purple dark:border-white/10 dark:bg-white/5 dark:text-white"
                  onChange={(event) => setCourseForm((current) => ({ ...current, [field]: event.target.value }))}
                  placeholder={field === 'thumbnail' ? 'Thumbnail URL' : `Course ${field}`}
                  type="text"
                  value={courseForm[field]}
                />
              ))}
              <input
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-purple dark:border-white/10 dark:bg-white/5 dark:text-white"
                min="0"
                onChange={(event) => setCourseForm((current) => ({ ...current, price: event.target.value }))}
                placeholder="Price"
                type="number"
                value={courseForm.price}
              />
              <textarea
                className="min-h-[120px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-purple dark:border-white/10 dark:bg-white/5 dark:text-white"
                onChange={(event) => setCourseForm((current) => ({ ...current, description: event.target.value }))}
                placeholder="Course description"
                value={courseForm.description}
              />
              <button className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-950" disabled={courseAction.loading} type="submit">
                {courseAction.loading ? 'Saving...' : editingCourseId ? 'Update Course' : 'Create Course'}
              </button>
              {courseAction.error ? <p className="text-sm text-rose-500">{courseAction.error}</p> : null}
              {courseAction.success ? <p className="text-sm text-emerald-500">{courseAction.success}</p> : null}
            </form>
          </div>

          <div className="rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70">
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Course Management</h2>
            {courses.length === 0 ? (
              <div className="mt-6">
                <EmptyState description="No courses found. Create a course to start managing content." title="No courses found" />
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {courses.map((course) => {
                  const courseId = course?.id || course?._id

                  return (
                    <article key={courseId} className="rounded-3xl border border-slate-200/70 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/5">
                      <p className="text-lg font-semibold text-slate-950 dark:text-white">{course?.title}</p>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{course?.description || 'No description available.'}</p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <button className="rounded-2xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-950" onClick={() => startCourseEdit(course)} type="button">
                          Edit
                        </button>
                        <button className="inline-flex items-center gap-2 rounded-2xl border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-500" onClick={() => handleDeleteCourse(courseId)} type="button">
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8">
          <div className="rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Lesson Management</h2>
              {editingLessonId ? (
                <button className="text-sm font-semibold text-brand-purple" onClick={resetLessonForm} type="button">
                  Reset
                </button>
              ) : null}
            </div>

            <select
              className="mb-4 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-purple dark:border-white/10 dark:bg-white/5 dark:text-white"
              onChange={(event) => setSelectedCourseId(event.target.value)}
              value={selectedCourseId}
            >
              <option value="">Select course</option>
              {courses.map((course) => (
                <option key={course?.id || course?._id} value={course?.id || course?._id}>
                  {course?.title}
                </option>
              ))}
            </select>

            <form className="space-y-4" onSubmit={handleLessonSubmit}>
              <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-purple dark:border-white/10 dark:bg-white/5 dark:text-white" onChange={(event) => setLessonForm((current) => ({ ...current, title: event.target.value }))} placeholder="Lesson title" type="text" value={lessonForm.title} />
              <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-purple dark:border-white/10 dark:bg-white/5 dark:text-white" onChange={(event) => setLessonForm((current) => ({ ...current, videoUrl: event.target.value }))} placeholder="Video URL" type="url" value={lessonForm.videoUrl} />
              <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-purple dark:border-white/10 dark:bg-white/5 dark:text-white" min="1" onChange={(event) => setLessonForm((current) => ({ ...current, order: event.target.value }))} placeholder="Order" type="number" value={lessonForm.order} />
              <textarea className="min-h-[110px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-purple dark:border-white/10 dark:bg-white/5 dark:text-white" onChange={(event) => setLessonForm((current) => ({ ...current, description: event.target.value }))} placeholder="Lesson description" value={lessonForm.description} />
              <button className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-950" disabled={lessonAction.loading} type="submit">
                {lessonAction.loading ? 'Saving...' : editingLessonId ? 'Update Lesson' : 'Add Lesson'}
              </button>
              {lessonAction.error ? <p className="text-sm text-rose-500">{lessonAction.error}</p> : null}
              {lessonAction.success ? <p className="text-sm text-emerald-500">{lessonAction.success}</p> : null}
            </form>
          </div>

          <div className="rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70">
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Selected Course Lessons</h2>
            {!selectedCourse || !selectedCourse?.lessons?.length ? (
              <div className="mt-6">
                <EmptyState
                  description="Select a course and load lessons from the backend to manage them here."
                  title="No lessons found"
                />
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {selectedCourse.lessons.map((lesson) => {
                  const lessonId = lesson?.id || lesson?._id

                  return (
                    <article key={lessonId} className="rounded-3xl border border-slate-200/70 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/5">
                      <p className="text-lg font-semibold text-slate-950 dark:text-white">{lesson?.title}</p>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{lesson?.description || 'No description available.'}</p>
                      <p className="mt-2 text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Video URL: {lesson?.videoUrl || 'Not provided'}</p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <button className="rounded-2xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-950" onClick={() => startLessonEdit(lesson)} type="button">
                          Edit
                        </button>
                        <button className="inline-flex items-center gap-2 rounded-2xl border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-500" onClick={() => handleDeleteLesson(lessonId)} type="button">
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
{role === "admin" && (
  <div className="rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70">
    <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
      Payment History
    </h2>

    {payments.length === 0 ? (
      <p className="mt-4 text-sm text-slate-500 dark:text-slate-300">
        No payments found.
      </p>
    ) : (
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-slate-500 dark:text-slate-400">
            <tr>
              <th className="p-3">Student</th>
              <th className="p-3">Email</th>
              <th className="p-3">Course</th>
              <th className="p-3">Method</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment) => (
              <tr
                key={payment._id}
                className="border-t border-slate-200 dark:border-white/10"
              >
                <td className="p-3">{payment.userId?.name || "Unknown"}</td>
                <td className="p-3">{payment.userId?.email || "N/A"}</td>
                <td className="p-3">{payment.courseId?.title || "N/A"}</td>
                <td className="p-3">{payment.method}</td>
                <td className="p-3">₹{payment.amount}</td>
                <td className="p-3 text-emerald-600">{payment.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </div>
)}
      <div className="rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70">
  <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
    Student Progress
  </h2>

  {progressList.length === 0 ? (
    <p className="mt-4 text-sm text-slate-500 dark:text-slate-300">
      No progress found.
    </p>
  ) : (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr>
            <th className="p-3">Student</th>
            <th className="p-3">Email</th>
            <th className="p-3">Course</th>
            <th className="p-3">Progress</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {progressList.map((item) => (
            <tr key={item._id} className="border-t border-slate-200 dark:border-white/10">
              <td className="p-3">{item.student?.name || 'Unknown'}</td>
              <td className="p-3">{item.student?.email || 'N/A'}</td>
              <td className="p-3">{item.course?.title || 'N/A'}</td>
              <td className="p-3">{item.progress}%</td>
              <td className="p-3">{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
</div>
    </section>
  )
}
