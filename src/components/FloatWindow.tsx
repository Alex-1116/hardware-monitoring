import type { HardwareData, Settings } from '../types'
import { formatPercentage, formatTemperature, formatBytes, getUsageColor, getTemperatureColor } from '../utils/format'

interface FloatWindowProps {
  data: HardwareData
  settings: Settings
}

export const FloatWindow = ({ data, settings }: FloatWindowProps) => {
  const handleClose = () => {
    window.hardwareAPI?.closeFloatWindow()
  }

  return (
    <div className="float-window" style={{ opacity: settings.opacity }}>
      <div className="float-header" onMouseDown={(e) => {
        // Allow dragging the window
      }}>
        <span className="float-title">硬件监控</span>
        <button className="float-close" onClick={handleClose}>×</button>
      </div>

      <div className="float-content">
        {data.cpu && (
          <div className="float-item">
            <span className="float-label">CPU</span>
            <div className="float-values">
              <span className="float-value" style={{ color: getUsageColor(data.cpu.usage) }}>
                {formatPercentage(data.cpu.usage)}
              </span>
              <span className="float-divider">|</span>
              <span className="float-value" style={{ color: getTemperatureColor(data.cpu.temperature) }}>
                {formatTemperature(data.cpu.temperature, settings.temperatureUnit)}
              </span>
            </div>
          </div>
        )}

        {data.memory && (
          <div className="float-item">
            <span className="float-label">内存</span>
            <div className="float-values">
              <span className="float-value" style={{ color: getUsageColor(data.memory.usage) }}>
                {formatPercentage(data.memory.usage)}
              </span>
              <span className="float-divider">|</span>
              <span className="float-value">
                {formatBytes(data.memory.used, settings.memoryUnit)}
              </span>
            </div>
          </div>
        )}

        {data.gpus.length > 0 && (
          <div className="float-item">
            <span className="float-label">GPU</span>
            <div className="float-values">
              <span className="float-value" style={{ color: getUsageColor(data.gpus[0].usage) }}>
                {formatPercentage(data.gpus[0].usage)}
              </span>
              <span className="float-divider">|</span>
              <span className="float-value" style={{ color: getTemperatureColor(data.gpus[0].temperature) }}>
                {formatTemperature(data.gpus[0].temperature, settings.temperatureUnit)}
              </span>
            </div>
          </div>
        )}

        {data.disks.length > 0 && (
          <div className="float-item">
            <span className="float-label">硬盘</span>
            <div className="float-values">
              <span className="float-value" style={{ color: getUsageColor(data.disks[0].usage) }}>
                {formatPercentage(data.disks[0].usage)}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
