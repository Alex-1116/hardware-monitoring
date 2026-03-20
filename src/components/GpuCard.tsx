import type { GpuInfo, AppSettings } from '../types'
import { ProgressBar } from './ProgressBar'
import { formatTemperature, formatBytes, getUsageColor, getTemperatureColor } from '../utils/formatters'
import './HardwareCard.css'

interface GpuCardProps {
  data: GpuInfo
  settings: AppSettings
  expanded?: boolean
}

export function GpuCard({ data, settings, expanded = false }: GpuCardProps) {
  const usageColor = getUsageColor(data.usage)
  const tempColor = getTemperatureColor(data.temperature, settings)

  return (
    <div className="hardware-card">
      <div className="card-header">
        <span className="card-icon">🎮</span>
        <span className="card-title">GPU</span>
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
              <span className="metric-label">显存</span>
              <span className="metric-value">
                {formatBytes(data.memoryUsed, 'GB')} / {formatBytes(data.memoryTotal, 'GB')}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
