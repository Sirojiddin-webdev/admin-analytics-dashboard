import { useTheme } from '../context/ThemeContext'

export const chartPalette = ['#6366f1', '#22c55e', '#f59e0b', '#ec4899', '#0ea5e9', '#a855f7']

export function useChartTheme() {
  const { isDark } = useTheme()

  return {
    textColor: isDark ? '#cbd5e1' : '#475569',
    gridColor: isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(100, 116, 139, 0.12)',
    tooltipBg: isDark ? '#1e293b' : '#ffffff',
    tooltipTitle: isDark ? '#f1f5f9' : '#1e293b',
    tooltipBody: isDark ? '#cbd5e1' : '#334155',
    tooltipBorder: isDark ? '#334155' : '#e2e8f0',
    borderColor: isDark ? '#1e293b' : '#f1f5f9',
    isDark,
  }
}
