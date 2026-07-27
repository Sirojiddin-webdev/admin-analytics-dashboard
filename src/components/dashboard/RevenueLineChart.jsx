import { Line } from 'react-chartjs-2'
import '../../lib/chartSetup'
import { useChartTheme } from '../../hooks/useChartTheme'
import { revenueByMonth } from '../../data/revenue'

export default function RevenueLineChart() {
  const theme = useChartTheme()

  const data = {
    labels: revenueByMonth.map((item) => item.month),
    datasets: [
      {
        label: 'Revenue',
        data: revenueByMonth.map((item) => item.revenue),
        borderColor: '#6366f1',
        backgroundColor: (context) => {
          const chart = context.chart
          const { ctx, chartArea } = chart
          if (!chartArea) return 'rgba(99, 102, 241, 0.15)'
          const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom)
          gradient.addColorStop(0, 'rgba(99, 102, 241, 0.35)')
          gradient.addColorStop(1, 'rgba(99, 102, 241, 0)')
          return gradient
        },
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 5,
        pointBackgroundColor: '#6366f1',
        pointBorderColor: theme.isDark ? '#0f172a' : '#ffffff',
        pointBorderWidth: 2,
        borderWidth: 2.5,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: theme.tooltipBg,
        titleColor: theme.tooltipTitle,
        bodyColor: theme.tooltipBody,
        borderColor: theme.tooltipBorder,
        borderWidth: 1,
        padding: 10,
        callbacks: {
          label: (context) => `Revenue: $${context.parsed.y.toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: theme.textColor },
        border: { color: theme.gridColor },
      },
      y: {
        grid: { color: theme.gridColor },
        ticks: {
          color: theme.textColor,
          callback: (value) => `$${value / 1000}k`,
        },
        border: { display: false },
      },
    },
  }

  return (
    <div className="h-72 sm:h-80">
      <Line data={data} options={options} />
    </div>
  )
}
