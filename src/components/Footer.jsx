import { GraduationCap, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient text-white">
              <GraduationCap size={22} />
            </div>
            <div>
              <p className="text-lg font-semibold">Innovexa LMS</p>
              <p className="text-sm text-slate-400">Empowering Online Learning</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
           Innovexa LMS provides high-quality online courses, interactive lessons, progress tracking, and certificates to help learners achieve their educational goals.
          </p>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Explore</p>
          <div className="flex flex-col gap-3 text-sm">
            <Link className="transition hover:text-white" to="/">
              Home
            </Link>
            <Link className="transition hover:text-white" to="/courses">
              Courses
            </Link>
            <Link className="transition hover:text-white" to="/my-learning">
              My Learning
            </Link>
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Highlights</p>
          <div className="space-y-3 text-sm text-slate-400">
            <p className="flex items-center gap-2">
              <Sparkles size={16} className="text-brand-pink" />
              🎓 Expert-Led Online Courses
            </p>
            <p className="flex items-center gap-2">
              <Sparkles size={16} className="text-brand-blue" />
              📈 Learning Progress Tracking
            </p>
            <p className="flex items-center gap-2">
              <Sparkles size={16} className="text-brand-purple" />
             🏆 Download Course Completion Certificates
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
