import type { Settings } from '../types'

interface SettingsPanelProps {
  settings: Settings
  onUpdateSettings: (updates: Partial<Settings>) => void
  onUpdateAlertSettings: (updates: Partial<Settings['alerts']>) => void
  onUpdateFloatWindowSettings: (updates: Partial<Settings['floatWindow']>) => void
  onToggleFloatWindow: () => void
  onRefresh: () => void
}

export const SettingsPanel = ({
  settings,
  onUpdateSettings,
  onUpdateAlertSettings,
  onUpdateFloatWindowSettings,
  onToggleFloatWindow,
  onRefresh
}: SettingsPanelProps) => {
  const refreshOptions = [
    { value: 1000, label: '1秒' },
    { value: 2000, label: '2秒' },
    { value: 5000, label: '5秒' },
    { value: 10000, label: '10秒' }
  ]

  return (
    <div className="settings-panel">
      <div className="settings-header">
        <h2>设置</h2>
        <button className="refresh-btn" onClick={onRefresh}>
          🔄 手动刷新
        </button>
      </div>

      <div className="settings-section">
        <h3>刷新设置</h3>
        <div className="setting-item">
          <label>刷新间隔</label>
          <select
            value={settings.refreshInterval}
            onChange={(e) => onUpdateSettings({ refreshInterval: Number(e.target.value) })}
          >
            {refreshOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="settings-section">
        <h3>视觉主题</h3>
        <div className="setting-item">
          <label>主题模式</label>
          <div className="toggle-group">
            <button
              className={settings.theme === 'dark' ? 'active' : ''}
              onClick={() => onUpdateSettings({ theme: 'dark' })}
            >
              🌙 深色
            </button>
            <button
              className={settings.theme === 'light' ? 'active' : ''}
              onClick={() => onUpdateSettings({ theme: 'light' })}
            >
              ☀️ 浅色
            </button>
          </div>
        </div>

        <div className="setting-item">
          <label>透明度 ({Math.round(settings.opacity * 100)}%)</label>
          <input
            type="range"
            min="0.5"
            max="1"
            step="0.1"
            value={settings.opacity}
            onChange={(e) => onUpdateSettings({ opacity: Number(e.target.value) })}
          />
        </div>

        <div className="setting-item">
          <label>显示样式</label>
          <select
            value={settings.displayStyle}
            onChange={(e) => onUpdateSettings({ displayStyle: e.target.value as Settings['displayStyle'] })}
          >
            <option value="progress">进度条</option>
            <option value="number">数字</option>
            <option value="chart">图表</option>
          </select>
        </div>
      </div>

      <div className="settings-section">
        <h3>单位设置</h3>
        <div className="setting-item">
          <label>温度单位</label>
          <div className="toggle-group">
            <button
              className={settings.temperatureUnit === 'C' ? 'active' : ''}
              onClick={() => onUpdateSettings({ temperatureUnit: 'C' })}
            >
              °C
            </button>
            <button
              className={settings.temperatureUnit === 'F' ? 'active' : ''}
              onClick={() => onUpdateSettings({ temperatureUnit: 'F' })}
            >
              °F
            </button>
          </div>
        </div>

        <div className="setting-item">
          <label>内存单位</label>
          <div className="toggle-group">
            <button
              className={settings.memoryUnit === 'GB' ? 'active' : ''}
              onClick={() => onUpdateSettings({ memoryUnit: 'GB' })}
            >
              GB
            </button>
            <button
              className={settings.memoryUnit === 'MB' ? 'active' : ''}
              onClick={() => onUpdateSettings({ memoryUnit: 'MB' })}
            >
              MB
            </button>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h3>预警设置</h3>
        <div className="setting-item checkbox">
          <label>
            <input
              type="checkbox"
              checked={settings.alerts.enabled}
              onChange={(e) => onUpdateAlertSettings({ enabled: e.target.checked })}
            />
            启用预警
          </label>
        </div>

        {settings.alerts.enabled && (
          <>
            <div className="setting-item">
              <label>CPU 温度阈值 (°C)</label>
              <input
                type="number"
                min="50"
                max="100"
                value={settings.alerts.cpuTempThreshold}
                onChange={(e) => onUpdateAlertSettings({ cpuTempThreshold: Number(e.target.value) })}
              />
            </div>

            <div className="setting-item">
              <label>GPU 温度阈值 (°C)</label>
              <input
                type="number"
                min="50"
                max="100"
                value={settings.alerts.gpuTempThreshold}
                onChange={(e) => onUpdateAlertSettings({ gpuTempThreshold: Number(e.target.value) })}
              />
            </div>

            <div className="setting-item">
              <label>内存使用率阈值 (%)</label>
              <input
                type="number"
                min="50"
                max="100"
                value={settings.alerts.memoryThreshold}
                onChange={(e) => onUpdateAlertSettings({ memoryThreshold: Number(e.target.value) })}
              />
            </div>
          </>
        )}
      </div>

      <div className="settings-section">
        <h3>悬浮窗</h3>
        <div className="setting-item checkbox">
          <label>
            <input
              type="checkbox"
              checked={settings.floatWindow.alwaysOnTop}
              onChange={(e) => {
                onUpdateFloatWindowSettings({ alwaysOnTop: e.target.checked })
                window.hardwareAPI?.setAlwaysOnTop(e.target.checked)
              }}
            />
            置顶显示
          </label>
        </div>

        <div className="setting-item">
          <button className="float-toggle-btn" onClick={onToggleFloatWindow}>
            {settings.floatWindow.enabled ? '关闭悬浮窗' : '打开悬浮窗'}
          </button>
        </div>
      </div>
    </div>
  )
}
