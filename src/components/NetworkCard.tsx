import type { NetworkInfo, AppSettings } from '../types'
import { ProgressBar } from './ProgressBar'
import { formatSpeed } from '../utils/formatters'
import './HardwareCard.css'

interface NetworkCardProps {
  data: NetworkInfo
  settings: AppSettings
  expanded?: boolean
}

function CircularProgress({ value, color, size = 50, strokeWidth = 5, label }: { 
  value: number
  color: string
  size?: number
  strokeWidth?: number
  label: string
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const displayValue = Math.min(value / 10, 100)
  const offset = circumference - (displayValue / 100) * circumference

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
      <span className="circular-progress-value" style={{ color, fontSize: '10px' }}>
        {label}
      </span>
    </div>
  )
}

export function NetworkCard({ data, settings, expanded = false }: NetworkCardProps) {
  const uploadColor = '#f59e0b'
  const downloadColor = '#3b82f6'
  const isOffline = !data.isOnline || !navigator.onLine

  const renderNetworkStats = () => {
    switch (settings.displayStyle) {
      case 'number':
        return (
          <>
            <div className="metric-row">
              <span className="metric-label">⬆️ 上传</span>
              <span className="metric-value large" style={{ color: uploadColor }}>
                {formatSpeed(data.uploadSpeed)}
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-label">⬇️ 下载</span>
              <span className="metric-value large" style={{ color: downloadColor }}>
                {formatSpeed(data.downloadSpeed)}
              </span>
            </div>
          </>
        )
      case 'chart':
        return (
          <div className="metric-row chart-display" style={{ justifyContent: 'space-around' }}>
            <div style={{ textAlign: 'center' }}>
              <CircularProgress value={data.uploadSpeed} color={uploadColor} label="上传" />
              <span className="metric-value" style={{ color: uploadColor, fontSize: '11px' }}>
                {formatSpeed(data.uploadSpeed)}
              </span>
            </div>
            <div style={{ textAlign: 'center' }}>
              <CircularProgress value={data.downloadSpeed} color={downloadColor} label="下载" />
              <span className="metric-value" style={{ color: downloadColor, fontSize: '11px' }}>
                {formatSpeed(data.downloadSpeed)}
              </span>
            </div>
          </div>
        )
      default:
        return (
          <>
            <div className="metric-row">
              <span className="metric-label">⬆️ 上传</span>
              <ProgressBar value={Math.min(data.uploadSpeed * 10, 100)} color={uploadColor} />
              <span className="metric-value" style={{ color: uploadColor }}>
                {formatSpeed(data.uploadSpeed)}
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-label">⬇️ 下载</span>
              <ProgressBar value={Math.min(data.downloadSpeed * 10, 100)} color={downloadColor} />
              <span className="metric-value" style={{ color: downloadColor }}>
                {formatSpeed(data.downloadSpeed)}
              </span>
            </div>
          </>
        )
    }
  }

  return (
    <div className="hardware-card" style={{ 
      filter: isOffline ? 'grayscale(0.5)' : 'none',
      opacity: isOffline ? 0.7 : 1
    }}>
      <div className="card-header">
        <span className="card-icon">🌐</span>
        <span className="card-title">网络</span>
        {isOffline && (
          <span style={{ 
            color: '#ef4444', 
            fontSize: '12px', 
            marginLeft: 'auto',
            fontWeight: 600 
          }}>
            ⚠️ 离线
          </span>
        )}
      </div>
      <div className="card-content">
        {renderNetworkStats()}
        {expanded && (
          <>
            <div className="metric-row">
              <span className="metric-label">网络延迟</span>
              <span className="metric-value">
                {data.pingLatency > 0 ? `${data.pingLatency.toFixed(0)} ms` : '-'}
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-label">网络接口</span>
              <span className="metric-value">{data.interfaceName}</span>
            </div>
            <div className="metric-row">
              <span className="metric-label">连接类型</span>
              <span className="metric-value">
                {data.connectionType === 'wireless' ? 'Wi-Fi' : 
                 data.connectionType === 'wired' ? '有线' : data.connectionType}
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-label">连接状态</span>
              <span className="metric-value" style={{ 
                color: isOffline ? '#ef4444' : '#22c55e',
                fontWeight: 600
              }}>
                {isOffline ? '❌ 离线' : '✅ 在线'}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
