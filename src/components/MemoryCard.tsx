import type { MemoryData } from '../types'
import { formatBytes, formatPercentage, getUsageColor } from '../utils/format'

interface MemoryCardProps {
  data: MemoryData | null
  displayStyle: 'progress' | 'number' | 'chart'
  memoryUnit: 'GB' | 'MB'
}

export const MemoryCard = ({ data, displayStyle, memoryUnit }: MemoryCardProps) => {
  if (!data) {
    return (
      <div className="hardware-card">
        <div className="card-header">
          <span className="card-icon">💾</span>
          <h3>内存</h3>
        </div>
        <div className="loading">加载中...</div>
      </div>
    )
  }

  const usageColor = getUsageColor(data.usage)

  return (
    <div className="hardware-card">
      <div className="card-header">
        <span className="card-icon">💾</span>
        <h3>内存</h3>
      </div>

      {displayStyle === 'progress' && (
        <div className="metrics">
          <div className="metric">
            <div className="metric-label">
              <span>使用率</span>
              <span style={{ color: usageColor }}>{formatPercentage(data.usage)}</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(data.usage, 100)}%`,
                  backgroundColor: usageColor
                }}
              />
            </div>
          </div>

          <div className="memory-details">
            <div className="memory-item">
              <span className="memory-label">已用</span>
              <span className="memory-value">{formatBytes(data.used, memoryUnit)}</span>
            </div>
            <div className="memory-item">
              <span className="memory-label">可用</span>
              <span className="memory-value">{formatBytes(data.free, memoryUnit)}</span>
            </div>
            <div className="memory-item">
              <span className="memory-label">总量</span>
              <span className="memory-value">{formatBytes(data.total, memoryUnit)}</span>
            </div>
          </div>
        </div>
      )}

      {displayStyle === 'number' && (
        <div className="numbers-display">
          <div className="number-item">
            <span className="number-value" style={{ color: usageColor }}>{formatPercentage(data.usage)}</span>
            <span className="number-label">使用率</span>
          </div>
          <div className="number-item">
            <span className="number-value">{formatBytes(data.used, memoryUnit)}</span>
            <span className="number-label">已用</span>
          </div>
          <div className="number-item">
            <span className="number-value">{formatBytes(data.total, memoryUnit)}</span>
            <span className="number-label">总量</span>
          </div>
        </div>
      )}

      {displayStyle === 'chart' && (
        <div className="chart-display">
          <div className="donut-chart" style={{ '--usage': `${data.usage}%`, '--color': usageColor } as React.CSSProperties}>
            <div className="donut-inner">
              <span className="donut-value">{formatPercentage(data.usage)}</span>
            </div>
          </div>
          <div className="chart-summary">
            <span>已用: {formatBytes(data.used, memoryUnit)}</span>
            <span>总量: {formatBytes(data.total, memoryUnit)}</span>
          </div>
        </div>
      )}
    </div>
  )
}
