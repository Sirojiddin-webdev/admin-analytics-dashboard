import { DollarIcon, CartIcon, UsersIcon, TrendIcon, ArrowUpIcon, ArrowDownIcon } from '../ui/Icons'

const icons = {
  dollar: DollarIcon,
  cart: CartIcon,
  users: UsersIcon,
  trend: TrendIcon,
}

export default function StatCard({ label, value, change, trend, icon }) {
  const Icon = icons[icon] ?? TrendIcon
  const isUp = trend === 'up'

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-800 dark:text-slate-100">{value}</p>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-1.5">
        <span
          className={[
            'inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-semibold',
            isUp
              ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400'
              : 'bg-rose-50 text-rose-600 dark:bg-rose-400/10 dark:text-rose-400',
          ].join(' ')}
        >
          {isUp ? <ArrowUpIcon /> : <ArrowDownIcon />}
          {Math.abs(change)}%
        </span>
        <span className="text-xs text-slate-400 dark:text-slate-500">vs last period</span>
      </div>
    </div>
  )
}
