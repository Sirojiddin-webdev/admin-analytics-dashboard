import { orders } from '../data/orders'
import { UsersIcon } from '../components/ui/Icons'

function buildCustomers() {
  const map = new Map()
  orders.forEach((order) => {
    const existing = map.get(order.customer)
    if (existing) {
      existing.orders += 1
      existing.spent += order.amount
    } else {
      map.set(order.customer, { name: order.customer, orders: 1, spent: order.amount })
    }
  })
  return Array.from(map.values()).sort((a, b) => b.spent - a.spent)
}

const customers = buildCustomers()

export default function Customers() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Customers</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Everyone who has placed an order, ranked by lifetime spend.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {customers.map((customer) => (
          <div
            key={customer.name}
            className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
              <UsersIcon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{customer.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {customer.orders} order{customer.orders > 1 ? 's' : ''} &middot; ${customer.spent.toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
