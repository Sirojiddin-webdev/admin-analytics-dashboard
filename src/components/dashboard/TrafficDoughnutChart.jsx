import { Doughnut } from 'react-chartjs-2'
import '../../lib/chartSetup'
import { useChartTheme, chartPalette } from '../../hooks/useChartTheme'
import { trafficSources } from '../../data/trafficSources'

export default function TrafficDoughnutChart() {
  const theme = useChartTheme()
  const total = trafficSources.reduce((sum, item) => sum + item.value, 0)

  const data = {
    labels: trafficSources.map((item) => item.source),
    datasets: [
      {
        data: trafficSources.map((item) => item.value),
        backgroundColor: chartPalette,
        borderColor: theme.borderColor,
        borderWidth: 3,
        hoverOffset: 6,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '68%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: theme.textColor,
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 14,
          boxWidth: 8,
          boxHeight: 8,
          font: { size: 12 },
        },
      },
      tooltip: {
        backgroundColor: theme.tooltipBg,
        titleColor: theme.tooltipTitle,
        bodyColor: theme.tooltipBody,
        borderColor: theme.tooltipBorder,
        borderWidth: 1,
        padding: 10,
        callbacks: {
          label: (context) => {
            const pct = ((context.parsed / total) * 100).toFixed(1)
            return `${context.label}: ${context.parsed.toLocaleString()} (${pct}%)`
          },
        },
      },
    },
  }

  return (
    <div className="h-72 sm:h-80">
      <Doughnut data={data} options={options} />
    </div>
  )
}
