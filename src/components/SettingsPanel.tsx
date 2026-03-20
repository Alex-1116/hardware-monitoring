import { useState } from 'react'
import type { AppSettings } from '../types'
import { REFRESH_INTERVAL_OPTIONS } from '../types'
import './SettingsPanel.css'

interface SettingsPanelProps {
  settings: AppSettings
  updateSettings: (updates: Partial<AppSettings>) => void
  onClose: () => void
}

export function SettingsPanel({ settings, updateSettings, onClose }: SettingsPanelProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'display' | 'alert'>('general')

  return (
    <div className="settings-overlay">
      <div className="settings-panel">
        <div className="settings-header">
          <h2>设置</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="settings-tabs">
          <button
            className={`tab-btn ${activeTab === 'general' ? 'active' : ''}`}
            onClick={() => setActiveTab('general')}
          >
            通用
          </button>
          <button
            className={`tab-btn ${activeTab === 'display' ? 'active' : ''}`}
            onClick={() => setActiveTab('display')}
          >
            显示
          </button>
          <button
            className={`tab-btn ${activeTab === 'alert' ? 'active' : ''}`}
            onClick={() => setActiveTab('alert')}
          >
            预警
          </button>
        </div>

        <div className="settings-content">
          {activeTab === 'general' && (
            <div className="settings-group">
              <div className="setting-item">
                <label>刷新间隔</label>
                <select
                  value={settings.refreshInterval}
                  onChange={(e) => updateSettings({ refreshInterval: Number(e.target.value) })}
                >
                  {REFRESH_INTERVAL_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div className="setting-item">
                <label>温度单位</label>
                <select
                  value={settings.temperatureUnit}
                  onChange={(e) => updateSettings({ temperatureUnit: e.target.value as 'celsius' | 'fahrenheit' })}
                >
                  <option value="celsius">摄氏度 (°C)</option>
                  <option value="fahrenheit">华氏度 (°F)</option>
                </select>
              </div>
              <div className="setting-item">
                <label>内存单位</label>
                <select
                  value={settings.memoryUnit}
                  onChange={(e) => updateSettings({ memoryUnit: e.target.value as 'GB' | 'MB' })}
                >
                  <option value="GB">GB</option>
                  <option value="MB">MB</option>
                </select>
              </div>
              <div className="setting-item">
                <label>窗口置顶</label>
                <input
                  type="checkbox"
                  checked={settings.alwaysOnTop}
                  onChange={(e) => {
                    updateSettings({ alwaysOnTop: e.target.checked })
                    window.electronAPI?.setAlwaysOnTop(e.target.checked)
                  }}
                />
              </div>
            </div>
          )}

          {activeTab === 'display' && (
            <div className="settings-group">
              <div className="setting-item">
                <label>主题</label>
                <select
                  value={settings.theme}
                  onChange={(e) => updateSettings({ theme: e.target.value as 'light' | 'dark' })}
                >
                  <option value="dark">深色</option>
                  <option value="light">浅色</option>
                </select>
              </div>
              <div className="setting-item">
                <label>窗口透明度</label>
                <input
                  type="range"
                  min="0.5"
                  max="1"
                  step="0.05"
                  value={settings.opacity}
                  onChange={(e) => {
                    const opacity = Number(e.target.value)
                    updateSettings({ opacity })
                    window.electronAPI?.setWindowOpacity(opacity)
                  }}
                />
                <span className="range-value">{Math.round(settings.opacity * 100)}%</span>
              </div>
              <div className="setting-item">
                <label>显示样式</label>
                <select
                  value={settings.displayStyle}
                  onChange={(e) => updateSettings({ displayStyle: e.target.value as 'progress' | 'number' | 'chart' })}
                >
                  <option value="progress">进度条</option>
                  <option value="number">数字</option>
                  <option value="chart">图表</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'alert' && (
            <div className="settings-group">
              <div className="setting-item">
                <label>CPU 温度预警 (°C)</label>
                <input
                  type="number"
                  min="50"
                  max="100"
                  value={settings.cpuTempThreshold}
                  onChange={(e) => updateSettings({ cpuTempThreshold: Number(e.target.value) })}
                />
              </div>
              <div className="setting-item">
                <label>GPU 温度预警 (°C)</label>
                <input
                  type="number"
                  min="50"
                  max="100"
                  value={settings.gpuTempThreshold}
                  onChange={(e) => updateSettings({ gpuTempThreshold: Number(e.target.value) })}
                />
              </div>
              <div className="setting-item">
                <label>内存使用率预警 (%)</label>
                <input
                  type="number"
                  min="50"
                  max="100"
                  value={settings.memoryUsageThreshold}
                  onChange={(e) => updateSettings({ memoryUsageThreshold: Number(e.target.value) })}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
