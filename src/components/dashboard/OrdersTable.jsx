import { useMemo, useState } from 'react'
import Badge from '../ui/Badge'
import { ArrowUpIcon, ArrowDownIcon } from '../ui/Icons'

const columns = [
  { key: 'id', label: 'Order ID' },
  { key: 'customer', label: 'Customer' },
  { key: 'date', label: 'Date' },
  { key: 'amount', label: 'Amount' },
  { key: 'status', label: 'Status' },
]

const currencyFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const dateFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

export default function OrdersTable({ orders, pageSize = 7 }) {
  const [sortKey, setSortKey] = useState('date')
  const [sortDir, setSortDir] = useState('desc')
  const [page, setPage] = useState(1)

  const sortedOrders = useMemo(() => {
    const copy = [...orders]
    copy.sort((a, b) => {
      let result = 0
      if (a[sortKey] < b[sortKey]) result = -1
      if (a[sortKey] > b[sortKey]) result = 1
      return sortDir === 'asc' ? result : -result
    })
    return copy
  }, [orders, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sortedOrders.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const pageOrders = sortedOrders.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  function handleSort(key) {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
    setPage(1)
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Recent Orders</h3>
        <span className="text-xs text-slate-400 dark:text-slate-500">{orders.length} total</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:text-slate-400">
              {columns.map((col) => (
                <th key={col.key} scope="col" className="px-5 py-3 font-medium">
                  <button
                    type="button"
                    onClick={() => handleSort(col.key)}
                    className="flex items-center gap-1 whitespace-nowrap hover:text-slate-700 dark:hover:text-slate-200"
                  >
                    {col.label}
                    {sortKey === col.key ? (
                      sortDir === 'asc' ? <ArrowUpIcon className="h-3 w-3" /> : <ArrowDownIcon className="h-3 w-3" />
                    ) : (
                      <span className="h-3 w-3" />
                    )}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {pageOrders.map((order) => (
              <tr key={order.id} className="text-slate-600 dark:text-slate-300">
                <td className="whitespace-nowrap px-5 py-3 font-medium text-slate-800 dark:text-slate-100">
                  {order.id}
                </td>
                <td className="whitespace-nowrap px-5 py-3">{order.customer}</td>
                <td className="whitespace-nowrap px-5 py-3">{dateFormatter.format(new Date(order.date))}</td>
                <td className="whitespace-nowrap px-5 py-3">{currencyFormatter.format(order.amount)}</td>
                <td className="whitespace-nowrap px-5 py-3">
                  <Badge status={order.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 px-5 py-3 sm:flex-row dark:border-slate-800">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Showing {(currentPage - 1) * pageSize + 1}
          {'–'}
          {Math.min(currentPage * pageSize, sortedOrders.length)} of {sortedOrders.length}
        </p>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 disabled:cursor-not-allowed disabled:opacity-40 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Previous
          </button>
          <span className="px-2 text-xs text-slate-500 dark:text-slate-400">
            Page {currentPage} of {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 disabled:cursor-not-allowed disabled:opacity-40 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
