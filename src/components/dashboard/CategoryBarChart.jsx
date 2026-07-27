import { Bar } from 'react-chartjs-2'
import '../../lib/chartSetup'
import { useChartTheme } from '../../hooks/useChartTheme'
import { salesByCategory } from '../../data/salesByCategory'

export default function CategoryBarChart() {
  const theme = useChartTheme()

  const data = {
    labels: salesByCategory.map((item) => item.category),
    datasets: [
      {
        label: 'Sales',
        data: salesByCategory.map((item) => item.sales),
        backgroundColor: '#6366f1',
        hoverBackgroundColor: '#4f46e5',
        borderRadius: 6,
        maxBarThickness: 42,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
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
          label: (context) => `Sales: $${context.parsed.y.toLocaleString()}`,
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
      <Bar data={data} options={options} />
    </div>
  )
}
