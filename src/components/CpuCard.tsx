import type { CpuInfo, AppSettings } from '../types'
import { ProgressBar } from './ProgressBar'
import { formatTemperature, formatFrequency, getUsageColor, getTemperatureColor } from '../utils/formatters'
import './HardwareCard.css'

interface CpuCardProps {
  data: CpuInfo
  settings: AppSettings
  expanded?: boolean
}

function CircularProgress({ value, color, size = 60, strokeWidth = 6 }: { 
  value: number
  color: string
  size?: number
  strokeWidth?: number
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (value / 100) * circumference

  return (
    <div className="circular-progress" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle
          className="circular-progress-bg"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <circle
          className="circular-progress-bar"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          stroke={color}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <span className="circular-progress-value" style={{ color }}>
        {value}%
      </span>
    </div>
  )
}

export function CpuCard({ data, settings, expanded = false }: CpuCardProps) {
  const usageColor = getUsageColor(data.usage)
  const tempColor = getTemperatureColor(data.temperature, settings)

  const renderUsage = () => {
    switch (settings.displayStyle) {
      case 'number':
        return (
          <div className="metric-row">
            <span className="metric-label">使用率</span>
            <span className="metric-value large" style={{ color: usageColor }}>
              {data.usage}%
            </span>
          </div>
        )
      case 'chart':
        return (
          <div className="metric-row chart-display">
            <span className="metric-label">使用率</span>
            <CircularProgress value={data.usage} color={usageColor} />
          </div>
        )
      default:
        return (
          <div className="metric-row">
            <span className="metric-label">使用率</span>
            <ProgressBar value={data.usage} color={usageColor} />
          </div>
        )
    }
  }

  return (
    <div className="hardware-card">
      <div className="card-header">
        <span className="card-icon">🖥️</span>
        <span className="card-title">CPU</span>
      </div>
      <div className="card-content">
        {renderUsage()}
        {expanded && (
          <>
            <div className="metric-row">
              <span className="metric-label">温度</span>
              <span className="metric-value" style={{ color: tempColor }}>
                {formatTemperature(data.temperature, settings.temperatureUnit)}
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-label">频率</span>
              <span className="metric-value">{formatFrequency(data.frequency)}</span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
