import { BookOpen } from 'lucide-react'

export default function EmptyState({
  title = 'No data found',
  description = 'No records available right now.',
  action,
}) {
  return (
    <div className="rounded-3xl border border-dashed border-brand-purple/30 bg-white/75 p-8 text-center shadow-soft backdrop-blur dark:border-brand-pink/30 dark:bg-slate-950/60">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glass">
        <BookOpen size={24} />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-300">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  )
}
