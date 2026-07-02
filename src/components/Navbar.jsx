import { LogOut, Menu, MoonStar, SunMedium, UserRound, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { isAdminRole } from '../utils/auth'

const publicLinks = [{ label: 'Home', to: '/' }, { label: 'Courses', to: '/courses' }]

export default function Navbar({ darkMode, onToggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { isAuthenticated, logout, role, user } = useAuth()

  const authLinks = useMemo(() => {
    if (!isAuthenticated) {
      return []
    }

    if (isAdminRole(role)) {
      return [
        { label: 'Dashboard', to: '/admin/dashboard' },
        { label: 'Profile', to: '/profile' },
      ]
    }

    return [
      { label: 'Dashboard', to: '/student/dashboard' },
      { label: 'My Learning', to: '/my-learning' },
      { label: 'Profile', to: '/profile' },
    ]
  }, [isAuthenticated, role])

  const links = [...publicLinks, ...authLinks]

  const handleLogout = () => {
    logout()
    setMobileMenuOpen(false)
    navigate('/login')
  }

  const navLinkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
        : 'text-slate-700 hover:bg-slate-950/5 dark:text-slate-200 dark:hover:bg-white/10'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-white/80 backdrop-blur-xl dark:bg-[#020817]/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link className="flex items-center gap-3" to="/">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient text-lg font-bold text-white shadow-glass">
            I
          </div>
          <div>
            <p className="text-base font-semibold text-slate-950 dark:text-white">Innovexa LMS</p>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              Learn. Build. Lead.
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {links.map((link) => (
            <NavLink key={link.to} className={navLinkClass} to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            aria-label="Toggle theme"
            className="rounded-full border border-slate-200 bg-white p-3 text-slate-700 transition hover:border-brand-purple hover:text-brand-purple dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            onClick={onToggleTheme}
            type="button"
          >
            {darkMode ? <SunMedium size={18} /> : <MoonStar size={18} />}
          </button>

          {isAuthenticated ? (
            <>
              <div className="hidden rounded-full bg-slate-950/5 px-4 py-2 text-sm font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200 xl:block">
                {user?.name || 'Learner'}
              </div>
              <button
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-pink dark:bg-white dark:text-slate-950"
                onClick={handleLogout}
                type="button"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:text-brand-purple dark:text-slate-200"
                to="/login"
              >
                Login
              </Link>
              <Link
                className="rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-purple dark:bg-white dark:text-slate-950"
                to="/register"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <button
          aria-label="Toggle navigation"
          className="rounded-full border border-slate-200 bg-white p-3 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 lg:hidden"
          onClick={() => setMobileMenuOpen((current) => !current)}
          type="button"
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-white/10 px-4 pb-4 pt-2 lg:hidden">
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                className={navLinkClass}
                onClick={() => setMobileMenuOpen(false)}
                to={link.to}
              >
                {link.label}
              </NavLink>
            ))}

            <button
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
              onClick={onToggleTheme}
              type="button"
            >
              {darkMode ? <SunMedium size={16} /> : <MoonStar size={16} />}
              {darkMode ? 'Light mode' : 'Dark mode'}
            </button>

            {isAuthenticated ? (
              <>
                <div className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950/5 px-4 py-3 text-sm font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200">
                  <UserRound size={16} />
                  {user?.name || 'Learner'}
                </div>
                <button
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-4 py-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-950"
                  onClick={handleLogout}
                  type="button"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  className="rounded-full bg-slate-950 px-4 py-3 text-center text-sm font-semibold text-white dark:bg-white dark:text-slate-950"
                  onClick={() => setMobileMenuOpen(false)}
                  to="/login"
                >
                  Login
                </Link>
                <Link
                  className="rounded-full border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                  onClick={() => setMobileMenuOpen(false)}
                  to="/register"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      ) : null}
    </header>
  )
}
