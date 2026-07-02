export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex min-h-[220px] items-center justify-center rounded-3xl border border-white/20 bg-white/70 p-8 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-900/70">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand-blue/20 border-t-brand-pink dark:border-brand-pink/30 dark:border-t-brand-blue" />
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{label}</p>
      </div>
    </div>
  )
}
