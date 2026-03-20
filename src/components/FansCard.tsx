import type { FanData } from '../types'
import { formatRPM } from '../utils/format'

interface FansCardProps {
  data: FanData[]
  displayStyle: 'progress' | 'number' | 'chart'
}

export const FansCard = ({ data, displayStyle }: FansCardProps) => {
  if (data.length === 0 || data.every(f => f.rpm === 0)) {
    return (
      <div className="hardware-card">
        <div className="card-header">
          <span className="card-icon">🌪️</span>
          <h3>风扇</h3>
        </div>
        <div className="loading">未检测到风扇传感器</div>
      </div>
    )
  }

  return (
    <div className="hardware-card">
      <div className="card-header">
        <span className="card-icon">🌪️</span>
        <h3>风扇</h3>
      </div>

      {displayStyle === 'progress' && (
        <div className="fans-list">
          {data.map((fan, index) => (
            <div key={index} className="fan-item">
              <span className="fan-name">{fan.name}</span>
              <span className="fan-rpm">{formatRPM(fan.rpm)}</span>
            </div>
          ))}
        </div>
      )}

      {displayStyle === 'number' && (
        <div className="numbers-display">
          {data.slice(0, 4).map((fan, index) => (
            <div key={index} className="number-item">
              <span className="number-value">{formatRPM(fan.rpm)}</span>
              <span className="number-label">{fan.name}</span>
            </div>
          ))}
        </div>
      )}

      {displayStyle === 'chart' && (
        <div className="chart-display">
          <div className="fans-chart">
            {data.map((fan, index) => (
              <div key={index} className="fan-bar-item">
                <span className="fan-bar-label">{fan.name}</span>
                <div className="fan-bar-container">
                  <div
                    className="fan-bar-fill"
                    style={{
                      width: `${Math.min((fan.rpm / 3000) * 100, 100)}%`,
                      backgroundColor: fan.rpm > 2500 ? '#ef4444' : fan.rpm > 1500 ? '#facc15' : '#4ade80'
                    }}
                  />
                </div>
                <span className="fan-bar-value">{formatRPM(fan.rpm)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
