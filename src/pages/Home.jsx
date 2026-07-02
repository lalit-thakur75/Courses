import { ArrowRight, BookMarked, ChartNoAxesCombined, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { isAdminRole } from '../utils/auth'

const features = [
  {
    title: 'Interactive Online Courses',
    description: 'Browse professional courses, enroll instantly, learn at your own pace and track your learning progress with an intuitive dashboard.',
    icon: BookMarked,
  },
  {
    title:'Expert Instructor Dashboard',
    description: 'Create and manage courses, upload lessons, monitor student progress and organize your learning content with ease.',
    icon: ChartNoAxesCombined,
  },
  {
    title: 'Certificates & Secure Learning',
    description: 'Complete courses, earn downloadable certificates and enjoy a secure learning environment with role-based access.',
    icon: ShieldCheck,
  },
]

export default function Home() {
  const { isAuthenticated, role } = useAuth()
  const dashboardPath = isAdminRole(role) ? '/admin/dashboard' : '/student/dashboard'

  return (
    <div className="space-y-10">
      <section className="grid gap-8 overflow-hidden rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
        <div className="relative">
          <div className="absolute inset-0 rounded-[28px] bg-brand-gradient opacity-10 blur-3xl" />
          <div className="relative">
            <span className="inline-flex rounded-full border border-brand-blue/20 bg-brand-blue/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-blue dark:border-brand-blue/30 dark:bg-brand-blue/15 dark:text-blue-200">
              LEARN. GROW. SUCCEED.
            </span>
            <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight text-slate-950 dark:text-white sm:text-5xl">
              Learn New Skills with Expert-Led Online Courses
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
              Access high-quality online courses designed by expert instructors. Learn at your own pace, track your progress, complete lessons, and earn certificates after successfully finishing your courses.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-purple dark:bg-white dark:text-slate-950"
                to="/courses"
              >
              Browse Courses
                <ArrowRight size={16} />
              </Link>
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-brand-pink hover:text-brand-pink dark:border-white/10 dark:bg-white/5 dark:text-white"
                to={isAuthenticated ? dashboardPath : '/register'}
              >
                {isAuthenticated ? 'Open Dashboard' : 'Create Account'}
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { label: 'API-ready services', value: '6 modules' },
                { label: 'Role-based routes', value: 'Student + Admin' },
                { label: 'Responsive experience', value: 'Mobile to desktop' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-white/20 bg-white/75 p-4 backdrop-blur dark:border-white/10 dark:bg-white/5"
                >
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[28px] bg-brand-gradient p-8 text-white shadow-glass">
          <div className="absolute -right-10 top-10 h-36 w-36 rounded-full bg-white/15 blur-2xl" />
          <div className="absolute -left-10 bottom-10 h-32 w-32 rounded-full bg-black/10 blur-2xl" />
          <div className="relative">
            <p className="text-sm uppercase tracking-[0.3em] text-white/80">WHY CHOOSE INNOVEXA LMS</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">Everything You Need
for Smart Online Learning</h2>
            <div className="mt-8 space-y-4">
              {[
                '📚 Browse Courses, Enroll Instantly and Track Your Learning Progress',
                '🎓 Expert Instructors with Interactive Lessons, Videos and Study Materials',
                '🏆 Complete Courses, Download Certificates and Build Your Skills',
              ].map((item) => (
                <div key={item} className="rounded-2xl bg-white/10 p-4 text-sm leading-7 text-white/90">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon

          return (
            <article
              key={feature.title}
              className="rounded-[28px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                <Icon size={24} />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-950 dark:text-white">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{feature.description}</p>
            </article>
          )
        })}
      </section>
    </div>
  )
}
