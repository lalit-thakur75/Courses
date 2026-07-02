import { UserPlus } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { getErrorMessage } from '../utils/formatters'

const initialState = {
  name: '',
  email: '',
  password: '',
  role: 'student',
}

export default function Register() {
  const [formData, setFormData] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const validateForm = () => {
    const nextErrors = {}

    if (!formData.name.trim()) {
      nextErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address'
    }

    if (!formData.password.trim()) {
      nextErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError('')

    if (!validateForm()) {
      return
    }

    try {
      setIsSubmitting(true)
      const redirectTo = await register(formData)
      navigate(redirectTo, { replace: true })
    } catch (error) {
      setSubmitError(getErrorMessage(error, 'Registration failed'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mx-auto max-w-5xl">
      <div className="grid gap-6 overflow-hidden rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70 lg:grid-cols-[0.95fr_1.05fr] lg:p-10">
        <div className="rounded-[28px] border border-white/10 bg-slate-950 p-8 text-white dark:bg-white/5">
          <p className="text-sm uppercase tracking-[0.24em] text-white/60">Join Innovexa</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">Create an account for students or instructors.</h1>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Role-based UI auto-redirect ke saath configured hai. Student dashboards aur admin workspace dono yahin se enter hote hain.
          </p>
        </div>

        <div className="rounded-[28px] border border-slate-200/70 bg-white p-6 dark:border-white/10 dark:bg-slate-950/80">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white">
              <UserPlus size={20} />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Register</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Set up your LMS profile</p>
            </div>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Full name</span>
              <input
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-purple dark:border-white/10 dark:bg-white/5 dark:text-white"
                name="name"
                onChange={handleChange}
                placeholder="Enter your name"
                type="text"
                value={formData.name}
              />
              {errors.name ? <p className="mt-2 text-xs text-rose-500">{errors.name}</p> : null}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Email</span>
              <input
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-purple dark:border-white/10 dark:bg-white/5 dark:text-white"
                name="email"
                onChange={handleChange}
                placeholder="you@example.com"
                type="email"
                value={formData.email}
              />
              {errors.email ? <p className="mt-2 text-xs text-rose-500">{errors.email}</p> : null}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Password</span>
              <input
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-purple dark:border-white/10 dark:bg-white/5 dark:text-white"
                name="password"
                onChange={handleChange}
                placeholder="Minimum 6 characters"
                type="password"
                value={formData.password}
              />
              {errors.password ? <p className="mt-2 text-xs text-rose-500">{errors.password}</p> : null}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Role</span>
              <select
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-purple dark:border-white/10 dark:bg-white/5 dark:text-white"
                name="role"
                onChange={handleChange}
                value={formData.role}
              >
                <option value="student">Student</option>
                <option value="instructor">Instructor</option>
                <option value="admin">Admin</option>
              </select>
            </label>

            {submitError ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
                {submitError}
              </div>
            ) : null}

            <button
              className="inline-flex w-full items-center justify-center rounded-2xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-purple disabled:cursor-not-allowed disabled:opacity-70 dark:bg-white dark:text-slate-950"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? 'Creating account...' : 'Register'}
            </button>
          </form>

          <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
            <Link className="font-semibold text-brand-purple" to="/login">
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
