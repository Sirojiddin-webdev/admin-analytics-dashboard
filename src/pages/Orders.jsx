import OrdersTable from '../components/dashboard/OrdersTable'
import { orders } from '../data/orders'

export default function Orders() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">All Orders</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          A complete, sortable list of every order placed in the store.
        </p>
      </div>
      <OrdersTable orders={orders} pageSize={10} />
    </div>
  )
}
