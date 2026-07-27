import StatCard from '../components/dashboard/StatCard'
import ChartCard from '../components/dashboard/ChartCard'
import RevenueLineChart from '../components/dashboard/RevenueLineChart'
import CategoryBarChart from '../components/dashboard/CategoryBarChart'
import TrafficDoughnutChart from '../components/dashboard/TrafficDoughnutChart'
import OrdersTable from '../components/dashboard/OrdersTable'
import { stats } from '../data/stats'
import { orders } from '../data/orders'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartCard title="Revenue Trend" subtitle="Monthly revenue for the last 12 months">
            <RevenueLineChart />
          </ChartCard>
        </div>
        <ChartCard title="Traffic Sources" subtitle="Where your visitors come from">
          <TrafficDoughnutChart />
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartCard title="Sales by Category" subtitle="Total sales split across product categories">
            <CategoryBarChart />
          </ChartCard>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Quick Summary</h3>
          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">Snapshot of this month</p>
          <dl className="mt-4 space-y-4">
            <div className="flex items-center justify-between">
              <dt className="text-sm text-slate-500 dark:text-slate-400">Best category</dt>
              <dd className="text-sm font-semibold text-slate-800 dark:text-slate-100">Electronics</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-sm text-slate-500 dark:text-slate-400">Top traffic source</dt>
              <dd className="text-sm font-semibold text-slate-800 dark:text-slate-100">Organic Search</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-sm text-slate-500 dark:text-slate-400">Avg. order value</dt>
              <dd className="text-sm font-semibold text-slate-800 dark:text-slate-100">$62.79</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-sm text-slate-500 dark:text-slate-400">Refund rate</dt>
              <dd className="text-sm font-semibold text-slate-800 dark:text-slate-100">2.1%</dd>
            </div>
          </dl>
        </div>
      </div>

      <OrdersTable orders={orders} pageSize={7} />
    </div>
  )
}
