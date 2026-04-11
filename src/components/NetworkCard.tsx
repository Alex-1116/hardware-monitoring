import type { NetworkInfo, AppSettings } from '../types'
import { ProgressBar } from './ProgressBar'
import './HardwareCard.css'

interface NetworkCardProps {
  data: NetworkInfo
  settings: AppSettings
  expanded?: boolean
}

const UPLOAD_COLOR = '#f59e0b'
const DOWNLOAD_COLOR = '#3b82f6'

function CircularProgress({ 
  value, 
  color, 
  size = 60, 
  strokeWidth = 6,
  label 
}: { 
  value: number
  color: string
  size?: number
  strokeWidth?: number
  label?: string
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const maxValue = 100
  const percentage = Math.min((value / maxValue) * 100, 100)
  const offset = circumference - (percentage / 100) * circumference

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
      <span className="circular-progress-value" style={{ color, fontSize: label ? '10px' : '12px' }}>
        {label || `${value.toFixed(1)}`}
      </span>
    </div>
  )
}

export function NetworkCard({ data, settings, expanded = false }: NetworkCardProps) {
  const isOffline = !data.isConnected

  const renderSpeedDisplay = () => {
    if (isOffline) {
      return (
        <>
          <div className="metric-row">
            <span className="metric-label">状态</span>
            <span className="metric-value" style={{ color: '#ef4444' }}>
              离线
            </span>
          </div>
          <div className="metric-row">
            <span className="metric-label">上传</span>
            <span className="metric-value" style={{ color: '#6b7280' }}>
              --
            </span>
          </div>
          <div className="metric-row">
            <span className="metric-label">下载</span>
            <span className="metric-value" style={{ color: '#6b7280' }}>
              --
            </span>
          </div>
        </>
      )
    }

    switch (settings.displayStyle) {
      case 'number':
        return (
          <>
            <div className="metric-row">
              <span className="metric-label">状态</span>
              <span className="metric-value" style={{ color: '#22c55e' }}>
                在线
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-label">上传</span>
              <span className="metric-value" style={{ color: UPLOAD_COLOR }}>
                {data.uploadSpeed.toFixed(2)} MB/s
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-label">下载</span>
              <span className="metric-value" style={{ color: DOWNLOAD_COLOR }}>
                {data.downloadSpeed.toFixed(2)} MB/s
              </span>
            </div>
          </>
        )
      case 'chart':
        return (
          <>
            <div className="metric-row">
              <span className="metric-label">状态</span>
              <span className="metric-value" style={{ color: '#22c55e' }}>
                在线
              </span>
            </div>
            <div className="metric-row chart-display" style={{ gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <CircularProgress 
                  value={data.uploadSpeed} 
                  color={UPLOAD_COLOR}
                  label={`${data.uploadSpeed.toFixed(1)}`}
                />
                <span style={{ fontSize: '11px', color: UPLOAD_COLOR, marginTop: '4px' }}>上传 MB/s</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <CircularProgress 
                  value={data.downloadSpeed} 
                  color={DOWNLOAD_COLOR}
                  label={`${data.downloadSpeed.toFixed(1)}`}
                />
                <span style={{ fontSize: '11px', color: DOWNLOAD_COLOR, marginTop: '4px' }}>下载 MB/s</span>
              </div>
            </div>
          </>
        )
      default:
        return (
          <>
            <div className="metric-row">
              <span className="metric-label">状态</span>
              <span className="metric-value" style={{ color: '#22c55e' }}>
                在线
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-label">上传</span>
              <ProgressBar 
                value={Math.min(data.uploadSpeed, 100)} 
                color={UPLOAD_COLOR}
                showLabel={false}
              />
              <span className="metric-value" style={{ color: UPLOAD_COLOR, minWidth: '70px', textAlign: 'right' }}>
                {data.uploadSpeed.toFixed(2)} MB/s
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-label">下载</span>
              <ProgressBar 
                value={Math.min(data.downloadSpeed, 100)} 
                color={DOWNLOAD_COLOR}
                showLabel={false}
              />
              <span className="metric-value" style={{ color: DOWNLOAD_COLOR, minWidth: '70px', textAlign: 'right' }}>
                {data.downloadSpeed.toFixed(2)} MB/s
              </span>
            </div>
          </>
        )
    }
  }

  return (
    <div className={`hardware-card ${isOffline ? 'offline' : ''}`}>
      <div className="card-header">
        <span className="card-icon">{isOffline ? '⚠️' : '🌐'}</span>
        <span className="card-title">网络</span>
        <span 
          className="connection-status" 
          style={{ 
            marginLeft: 'auto',
            fontSize: '11px',
            padding: '2px 8px',
            borderRadius: '4px',
            backgroundColor: isOffline ? '#fef2f2' : '#f0fdf4',
            color: isOffline ? '#ef4444' : '#22c55e'
          }}
        >
          {isOffline ? '离线' : '在线'}
        </span>
      </div>
      <div className="card-content">
        {renderSpeedDisplay()}
        {expanded && !isOffline && (
          <>
            <div className="metric-row">
              <span className="metric-label">延迟</span>
              <span className="metric-value">
                {data.latency > 0 ? `${data.latency} ms` : '检测中...'}
              </span>
            </div>
          </>
        )}
        {isOffline && expanded && (
          <div className="metric-row" style={{ justifyContent: 'center', padding: '8px 0' }}>
            <span style={{ color: '#ef4444', fontSize: '12px' }}>
              请检查网络连接
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
