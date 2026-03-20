import type { CpuInfo, AppSettings } from '../types'
import { ProgressBar } from './ProgressBar'
import { formatTemperature, formatFrequency, getUsageColor, getTemperatureColor } from '../utils/formatters'
import './HardwareCard.css'

interface CpuCardProps {
  data: CpuInfo
  settings: AppSettings
  expanded?: boolean
}

export function CpuCard({ data, settings, expanded = false }: CpuCardProps) {
  const usageColor = getUsageColor(data.usage)
  const tempColor = getTemperatureColor(data.temperature, settings)

  return (
    <div className="hardware-card">
      <div className="card-header">
        <span className="card-icon">🖥️</span>
        <span className="card-title">CPU</span>
      </div>
      <div className="card-content">
        <div className="metric-row">
          <span className="metric-label">使用率</span>
          <ProgressBar value={data.usage} color={usageColor} />
        </div>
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
