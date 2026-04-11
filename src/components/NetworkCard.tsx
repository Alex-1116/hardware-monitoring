import type { NetworkInfo, AppSettings } from '../types'
import { ProgressBar } from './ProgressBar'
import { formatSpeed } from '../utils/formatters'
import './HardwareCard.css'

interface NetworkCardProps {
  data: NetworkInfo
  settings: AppSettings
  expanded?: boolean
}

const UPLOAD_COLOR = '#f97316'
const DOWNLOAD_COLOR = '#3b82f6'

function CircularProgress({ 
  uploadValue, 
  downloadValue, 
  uploadSpeed,
  downloadSpeed,
  size = 70, 
  strokeWidth = 6 
}: { 
  uploadValue: number
  downloadValue: number
  uploadSpeed: number
  downloadSpeed: number
  size?: number
  strokeWidth?: number
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const uploadOffset = circumference - (uploadValue / 100) * circumference
  const downloadOffset = circumference - (downloadValue / 100) * circumference

  return (
    <div className="circular-progress-with-values">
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
            stroke={DOWNLOAD_COLOR}
            strokeDasharray={circumference}
            strokeDashoffset={downloadOffset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            opacity={0.6}
          />
          <circle
            className="circular-progress-bar"
            cx={size / 2}
            cy={size / 2}
            r={radius - strokeWidth}
            strokeWidth={strokeWidth}
            stroke={UPLOAD_COLOR}
            strokeDasharray={circumference}
            strokeDashoffset={uploadOffset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </svg>
        <div className="circular-progress-labels">
          <span style={{ color: UPLOAD_COLOR, fontSize: '10px' }}>↑</span>
          <span style={{ color: DOWNLOAD_COLOR, fontSize: '10px' }}>↓</span>
        </div>
      </div>
      <div className="speed-values">
        <div className="speed-value-item">
          <span className="speed-arrow" style={{ color: UPLOAD_COLOR }}>↑</span>
          <span className="speed-number" style={{ color: UPLOAD_COLOR }}>{formatSpeed(uploadSpeed)}</span>
        </div>
        <div className="speed-value-item">
          <span className="speed-arrow" style={{ color: DOWNLOAD_COLOR }}>↓</span>
          <span className="speed-number" style={{ color: DOWNLOAD_COLOR }}>{formatSpeed(downloadSpeed)}</span>
        </div>
      </div>
    </div>
  )
}

export function NetworkCard({ data, settings, expanded = false }: NetworkCardProps) {
  const isOffline = !data.isOnline
  
  const maxSpeed = 100
  const uploadPercent = Math.min((data.uploadSpeed / maxSpeed) * 100, 100)
  const downloadPercent = Math.min((data.downloadSpeed / maxSpeed) * 100, 100)

  const renderSpeedDisplay = () => {
    if (isOffline) {
      return (
        <div className="metric-row offline-status">
          <span className="offline-indicator">⚠️ 离线</span>
        </div>
      )
    }

    switch (settings.displayStyle) {
      case 'number':
        return (
          <div className="metric-row number-display">
            <div className="speed-item">
              <span className="speed-label" style={{ color: UPLOAD_COLOR }}>↑ 上传</span>
              <span className="metric-value large" style={{ color: UPLOAD_COLOR }}>
                {formatSpeed(data.uploadSpeed)}
              </span>
            </div>
            <div className="speed-item">
              <span className="speed-label" style={{ color: DOWNLOAD_COLOR }}>↓ 下载</span>
              <span className="metric-value large" style={{ color: DOWNLOAD_COLOR }}>
                {formatSpeed(data.downloadSpeed)}
              </span>
            </div>
          </div>
        )
      case 'chart':
        return (
          <div className="metric-row chart-display">
            <span className="metric-label">网络速度</span>
            <CircularProgress 
              uploadValue={uploadPercent} 
              downloadValue={downloadPercent} 
              uploadSpeed={data.uploadSpeed}
              downloadSpeed={data.downloadSpeed}
            />
          </div>
        )
      default:
        return (
          <div className="speed-bars">
            <div className="metric-row">
              <span className="metric-label" style={{ color: UPLOAD_COLOR }}>↑ 上传</span>
              <ProgressBar value={uploadPercent} color={UPLOAD_COLOR} />
              <span className="metric-value">{formatSpeed(data.uploadSpeed)}</span>
            </div>
            <div className="metric-row">
              <span className="metric-label" style={{ color: DOWNLOAD_COLOR }}>↓ 下载</span>
              <ProgressBar value={downloadPercent} color={DOWNLOAD_COLOR} />
              <span className="metric-value">{formatSpeed(data.downloadSpeed)}</span>
            </div>
          </div>
        )
    }
  }

  return (
    <div className={`hardware-card ${isOffline ? 'offline' : ''}`}>
      <div className="card-header">
        <span className="card-icon">🌐</span>
        <span className="card-title">网络</span>
        <span className={`connection-status ${isOffline ? 'offline' : 'online'}`}>
          {isOffline ? '⚠️ 离线' : '● 在线'}
        </span>
      </div>
      <div className="card-content">
        {renderSpeedDisplay()}
        {expanded && !isOffline && (
          <>
            <div className="metric-row">
              <span className="metric-label">延迟</span>
              <span className="metric-value">{data.latency.toFixed(0)} ms</span>
            </div>
            <div className="metric-row">
              <span className="metric-label">接口</span>
              <span className="metric-value">{data.interfaceName}</span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
