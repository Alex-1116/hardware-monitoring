import './ProgressBar.css'

interface ProgressBarProps {
  value: number
  max?: number
  color?: string
  showLabel?: boolean
  label?: string
  height?: number
}

export function ProgressBar({
  value,
  max = 100,
  color = '#22c55e',
  showLabel = true,
  label,
  height = 8
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100)

  return (
    <div className="progress-bar-container">
      {showLabel && label && <span className="progress-label">{label}</span>}
      <div className="progress-bar-track" style={{ height: `${height}px` }}>
        <div
          className="progress-bar-fill"
          style={{
            width: `${percentage}%`,
            backgroundColor: color
          }}
        />
      </div>
      {showLabel && <span className="progress-value">{Math.round(percentage)}%</span>}
    </div>
  )
}
