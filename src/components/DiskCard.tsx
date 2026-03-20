import type { DiskData } from '../types'
import { formatBytes, formatPercentage, formatSpeed, getUsageColor } from '../utils/format'

interface DiskCardProps {
  data: DiskData[]
  displayStyle: 'progress' | 'number' | 'chart'
  memoryUnit: 'GB' | 'MB'
}

export const DiskCard = ({ data, displayStyle, memoryUnit }: DiskCardProps) => {
  if (data.length === 0) {
    return (
      <div className="hardware-card">
        <div className="card-header">
          <span className="card-icon">💿</span>
          <h3>硬盘</h3>
        </div>
        <div className="loading">未检测到硬盘</div>
      </div>
    )
  }

  const mainDisk = data[0]
  const usageColor = getUsageColor(mainDisk.usage)

  return (
    <div className="hardware-card">
      <div className="card-header">
        <span className="card-icon">💿</span>
        <h3>硬盘</h3>
        <span className="disk-name">{mainDisk.name}</span>
      </div>

      {displayStyle === 'progress' && (
        <div className="metrics">
          <div className="metric">
            <div className="metric-label">
              <span>使用率</span>
              <span style={{ color: usageColor }}>{formatPercentage(mainDisk.usage)}</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(mainDisk.usage, 100)}%`,
                  backgroundColor: usageColor
                }}
              />
            </div>
          </div>

          <div className="disk-details">
            <div className="disk-item">
              <span className="disk-label">已用</span>
              <span className="disk-value">{formatBytes(mainDisk.used, memoryUnit)}</span>
            </div>
            <div className="disk-item">
              <span className="disk-label">可用</span>
              <span className="disk-value">{formatBytes(mainDisk.free, memoryUnit)}</span>
            </div>
            <div className="disk-item">
              <span className="disk-label">总量</span>
              <span className="disk-value">{formatBytes(mainDisk.total, memoryUnit)}</span>
            </div>
          </div>

          <div className="disk-io">
            <div className="io-item">
              <span className="io-label">读取</span>
              <span className="io-value">{formatSpeed(mainDisk.readSpeed)}</span>
            </div>
            <div className="io-item">
              <span className="io-label">写入</span>
              <span className="io-value">{formatSpeed(mainDisk.writeSpeed)}</span>
            </div>
          </div>
        </div>
      )}

      {displayStyle === 'number' && (
        <div className="numbers-display">
          <div className="number-item">
            <span className="number-value" style={{ color: usageColor }}>{formatPercentage(mainDisk.usage)}</span>
            <span className="number-label">使用率</span>
          </div>
          <div className="number-item">
            <span className="number-value">{formatBytes(mainDisk.used, memoryUnit)}</span>
            <span className="number-label">已用</span>
          </div>
          <div className="number-item">
            <span className="number-value">{formatBytes(mainDisk.total, memoryUnit)}</span>
            <span className="number-label">总量</span>
          </div>
        </div>
      )}

      {displayStyle === 'chart' && (
        <div className="chart-display">
          <div className="disk-list">
            {data.slice(0, 3).map((disk, index) => (
              <div key={index} className="disk-row">
                <span className="disk-row-name">{disk.name}</span>
                <div className="disk-row-bar">
                  <div
                    className="disk-row-fill"
                    style={{
                      width: `${Math.min(disk.usage, 100)}%`,
                      backgroundColor: getUsageColor(disk.usage)
                    }}
                  />
                </div>
                <span className="disk-row-value">{formatPercentage(disk.usage)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
