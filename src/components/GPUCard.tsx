import type { GPUData } from '../types'
import { formatBytes, formatPercentage, formatTemperature, getTemperatureColor, getUsageColor } from '../utils/format'

interface GPUCardProps {
  data: GPUData[]
  tempUnit: 'C' | 'F'
  displayStyle: 'progress' | 'number' | 'chart'
  memoryUnit: 'GB' | 'MB'
}

export const GPUCard = ({ data, tempUnit, displayStyle, memoryUnit }: GPUCardProps) => {
  if (data.length === 0) {
    return (
      <div className="hardware-card">
        <div className="card-header">
          <span className="card-icon">🎮</span>
          <h3>GPU</h3>
        </div>
        <div className="loading">未检测到 GPU</div>
      </div>
    )
  }

  const gpu = data[0]
  const usageColor = getUsageColor(gpu.usage)
  const tempColor = getTemperatureColor(gpu.temperature)
  const memoryUsage = gpu.memoryTotal > 0 ? (gpu.memoryUsed / gpu.memoryTotal) * 100 : 0

  return (
    <div className="hardware-card">
      <div className="card-header">
        <span className="card-icon">🎮</span>
        <h3>GPU</h3>
        <span className="gpu-name">{gpu.name}</span>
      </div>

      {displayStyle === 'progress' && (
        <div className="metrics">
          <div className="metric">
            <div className="metric-label">
              <span>使用率</span>
              <span style={{ color: usageColor }}>{formatPercentage(gpu.usage)}</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(gpu.usage, 100)}%`,
                  backgroundColor: usageColor
                }}
              />
            </div>
          </div>

          <div className="metric">
            <div className="metric-label">
              <span>温度</span>
              <span style={{ color: tempColor }}>{formatTemperature(gpu.temperature, tempUnit)}</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min((gpu.temperature / 100) * 100, 100)}%`,
                  backgroundColor: tempColor
                }}
              />
            </div>
          </div>

          <div className="metric">
            <div className="metric-label">
              <span>显存</span>
              <span>{formatBytes(gpu.memoryUsed, memoryUnit)} / {formatBytes(gpu.memoryTotal, memoryUnit)}</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(memoryUsage, 100)}%`,
                  backgroundColor: getUsageColor(memoryUsage)
                }}
              />
            </div>
          </div>
        </div>
      )}

      {displayStyle === 'number' && (
        <div className="numbers-display">
          <div className="number-item">
            <span className="number-value" style={{ color: usageColor }}>{formatPercentage(gpu.usage)}</span>
            <span className="number-label">使用率</span>
          </div>
          <div className="number-item">
            <span className="number-value" style={{ color: tempColor }}>{formatTemperature(gpu.temperature, tempUnit)}</span>
            <span className="number-label">温度</span>
          </div>
          <div className="number-item">
            <span className="number-value">{formatBytes(gpu.memoryUsed, memoryUnit)}</span>
            <span className="number-label">显存使用</span>
          </div>
        </div>
      )}

      {displayStyle === 'chart' && (
        <div className="chart-display">
          <div className="gpu-bars">
            <div className="gpu-bar-item">
              <span className="bar-label">使用率</span>
              <div className="bar-container">
                <div
                  className="bar-fill"
                  style={{
                    width: `${Math.min(gpu.usage, 100)}%`,
                    backgroundColor: usageColor
                  }}
                />
              </div>
              <span className="bar-value">{formatPercentage(gpu.usage)}</span>
            </div>
            <div className="gpu-bar-item">
              <span className="bar-label">温度</span>
              <div className="bar-container">
                <div
                  className="bar-fill"
                  style={{
                    width: `${Math.min((gpu.temperature / 100) * 100, 100)}%`,
                    backgroundColor: tempColor
                  }}
                />
              </div>
              <span className="bar-value">{formatTemperature(gpu.temperature, tempUnit)}</span>
            </div>
            <div className="gpu-bar-item">
              <span className="bar-label">显存</span>
              <div className="bar-container">
                <div
                  className="bar-fill"
                  style={{
                    width: `${Math.min(memoryUsage, 100)}%`,
                    backgroundColor: getUsageColor(memoryUsage)
                  }}
                />
              </div>
              <span className="bar-value">{formatPercentage(memoryUsage)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
