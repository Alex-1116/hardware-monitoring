import type { MemoryInfo, AppSettings } from '../types'
import { ProgressBar } from './ProgressBar'
import { formatBytes, getUsageColor } from '../utils/formatters'
import './HardwareCard.css'

interface MemoryCardProps {
  data: MemoryInfo
  settings: AppSettings
  expanded?: boolean
}

export function MemoryCard({ data, settings, expanded = false }: MemoryCardProps) {
  const usageColor = getUsageColor(data.usage)

  return (
    <div className="hardware-card">
      <div className="card-header">
        <span className="card-icon">💾</span>
        <span className="card-title">内存</span>
      </div>
      <div className="card-content">
        <div className="metric-row">
          <span className="metric-label">使用率</span>
          <ProgressBar value={data.usage} color={usageColor} />
        </div>
        {expanded && (
          <div className="metric-row">
            <span className="metric-label">已用/总量</span>
            <span className="metric-value">
              {formatBytes(data.used, settings.memoryUnit)} / {formatBytes(data.total, settings.memoryUnit)}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
