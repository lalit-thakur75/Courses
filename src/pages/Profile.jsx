import { Mail, Shield, UserRound } from 'lucide-react'
import { useAuth } from '../context/useAuth'

export default function Profile() {
  const { user, role, logout } = useAuth()

  return (
    <section className="mx-auto max-w-4xl">
      <div className="rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70 lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-brand-gradient text-white shadow-glass">
              <UserRound size={36} />
            </div>
            <div>
              <h1 className="text-4xl font-semibold text-slate-950 dark:text-white">Profile</h1>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Auth context se current user details read ho rahi hain.
              </p>
            </div>
          </div>

          <button
            className="inline-flex items-center justify-center rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-pink dark:bg-white dark:text-slate-950"
            onClick={logout}
            type="button"
          >
            Logout
          </button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-[28px] border border-slate-200/70 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center gap-3 text-slate-950 dark:text-white">
              <UserRound size={18} />
              <p className="text-sm font-semibold uppercase tracking-[0.18em]">Full Name</p>
            </div>
            <p className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">
              {user?.name || 'Not available'}
            </p>
          </div>

          <div className="rounded-[28px] border border-slate-200/70 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center gap-3 text-slate-950 dark:text-white">
              <Mail size={18} />
              <p className="text-sm font-semibold uppercase tracking-[0.18em]">Email</p>
            </div>
            <p className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">
              {user?.email || 'Not available'}
            </p>
          </div>

          <div className="rounded-[28px] border border-slate-200/70 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center gap-3 text-slate-950 dark:text-white">
              <Shield size={18} />
              <p className="text-sm font-semibold uppercase tracking-[0.18em]">Role</p>
            </div>
            <p className="mt-4 inline-flex rounded-full bg-brand-gradient px-4 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-white">
              {role}
            </p>
          </div>

          <div className="rounded-[28px] border border-slate-200/70 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 dark:text-white">Session</p>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
              JWT token aur user object localStorage me persist hote hain aur app reload par session restore hota hai.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
