import type { CPUData } from '../types'
import { formatPercentage, formatTemperature, formatFrequency, getTemperatureColor, getUsageColor } from '../utils/format'

interface CPUCardProps {
  data: CPUData | null
  tempUnit: 'C' | 'F'
  displayStyle: 'progress' | 'number' | 'chart'
}

export const CPUCard = ({ data, tempUnit, displayStyle }: CPUCardProps) => {
  if (!data) {
    return (
      <div className="hardware-card">
        <div className="card-header">
          <span className="card-icon">🖥️</span>
          <h3>CPU</h3>
        </div>
        <div className="loading">加载中...</div>
      </div>
    )
  }

  const usageColor = getUsageColor(data.usage)
  const tempColor = getTemperatureColor(data.temperature)

  return (
    <div className="hardware-card">
      <div className="card-header">
        <span className="card-icon">🖥️</span>
        <h3>CPU</h3>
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

          <div className="metric">
            <div className="metric-label">
              <span>温度</span>
              <span style={{ color: tempColor }}>{formatTemperature(data.temperature, tempUnit)}</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min((data.temperature / 100) * 100, 100)}%`,
                  backgroundColor: tempColor
                }}
              />
            </div>
          </div>

          <div className="metric">
            <div className="metric-label">
              <span>频率</span>
              <span>{formatFrequency(data.frequency)}</span>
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
            <span className="number-value" style={{ color: tempColor }}>{formatTemperature(data.temperature, tempUnit)}</span>
            <span className="number-label">温度</span>
          </div>
          <div className="number-item">
            <span className="number-value">{formatFrequency(data.frequency)}</span>
            <span className="number-label">频率</span>
          </div>
        </div>
      )}

      {displayStyle === 'chart' && (
        <div className="chart-display">
          <div className="cores-chart">
            {data.cores.slice(0, 8).map(core => (
              <div key={core.id} className="core-bar">
                <div
                  className="core-fill"
                  style={{
                    height: `${Math.min(core.usage, 100)}%`,
                    backgroundColor: getUsageColor(core.usage)
                  }}
                />
                <span className="core-label">{core.id}</span>
              </div>
            ))}
          </div>
          <div className="chart-summary">
            <span>平均: {formatPercentage(data.usage)}</span>
            <span>温度: {formatTemperature(data.temperature, tempUnit)}</span>
          </div>
        </div>
      )}
    </div>
  )
}
