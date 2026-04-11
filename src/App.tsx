import { useState, useEffect } from 'react'
import { useHardwareMonitor } from './hooks/useHardwareMonitor'
import { useSettings } from './hooks/useSettings'
import { SettingsProvider } from './context/SettingsContext'
import { CpuCard } from './components/CpuCard'
import { MemoryCard } from './components/MemoryCard'
import { GpuCard } from './components/GpuCard'
import { DiskCard } from './components/DiskCard'
import { NetworkCard } from './components/NetworkCard'
import { SettingsPanel } from './components/SettingsPanel'
import { isHighTemperature, isHighUsage } from './utils/formatters'
import './App.css'

function AppContent() {
  const { settings, updateSettings, toggleTheme } = useSettings()
  const { hardwareInfo, isLoading, error, refresh } = useHardwareMonitor(settings.refreshInterval)
  const [showSettings, setShowSettings] = useState(false)
  const [expanded, setExpanded] = useState(true)
  const [alerts, setAlerts] = useState<string[]>([])

  const [isOnline, setIsOnline] = useState(navigator.onLine)

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  useEffect(() => {
    if (hardwareInfo) {
      const newAlerts: string[] = []
      
      if (!isOnline || !hardwareInfo.network.isOnline) {
        newAlerts.push('网络连接已断开')
      }
      if (isHighTemperature(hardwareInfo.cpu.temperature, settings.cpuTempThreshold)) {
        newAlerts.push(`CPU 温度过高: ${hardwareInfo.cpu.temperature.toFixed(1)}°C`)
      }
      if (isHighTemperature(hardwareInfo.gpu.temperature, settings.gpuTempThreshold)) {
        newAlerts.push(`GPU 温度过高: ${hardwareInfo.gpu.temperature.toFixed(1)}°C`)
      }
      if (isHighUsage(hardwareInfo.memory.usage, settings.memoryUsageThreshold)) {
        newAlerts.push(`内存使用率过高: ${hardwareInfo.memory.usage}%`)
      }
      
      setAlerts(newAlerts)
    }
  }, [hardwareInfo, settings, isOnline])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme)
  }, [settings.theme])

  useEffect(() => {
    window.electronAPI?.setWindowOpacity(settings.opacity)
  }, [settings.opacity])

  if (isLoading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner"></div>
        <span>加载中...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="app-error">
        <span>错误: {error}</span>
        <button onClick={refresh}>重试</button>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <button className="icon-btn">🔄</button>
          <button className="icon-btn">☀️</button>
          <button className="icon-btn">📖</button>
          <button className="icon-btn">⚙️</button>
        </div>
        <h1>硬件监控</h1>
        <div className="header-actions">
          <button
            className="icon-btn"
            onClick={refresh}
            title="刷新"
          >
            🔄
          </button>
          <button
            className="icon-btn"
            onClick={toggleTheme}
            title="切换主题"
          >
            {settings.theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button
            className="icon-btn"
            onClick={() => setExpanded(!expanded)}
            title={expanded ? '收起' : '展开'}
          >
            {expanded ? '📖' : '📚'}
          </button>
          <button
            className="icon-btn"
            onClick={() => setShowSettings(true)}
            title="设置"
          >
            ⚙️
          </button>
        </div>
      </header>

      {alerts.length > 0 && (
        <div className="alerts-container">
          {alerts.map((alert, index) => (
            <div key={index} className="alert-item">
              ⚠️ {alert}
            </div>
          ))}
        </div>
      )}

      <main className="app-main">
        {hardwareInfo && (
          <>
            <CpuCard data={hardwareInfo.cpu} settings={settings} expanded={expanded} />
            <MemoryCard data={hardwareInfo.memory} settings={settings} expanded={expanded} />
            <NetworkCard data={hardwareInfo.network} settings={settings} expanded={expanded} />
            {expanded && (
              <>
                <GpuCard data={hardwareInfo.gpu} settings={settings} expanded={expanded} />
                <DiskCard data={hardwareInfo.disk} settings={settings} expanded={expanded} />
                
                {hardwareInfo.fans.length > 0 && (
                  <div className="hardware-card">
                    <div className="card-header">
                      <span className="card-icon">🌀</span>
                      <span className="card-title">风扇</span>
                    </div>
                    <div className="card-content">
                      {hardwareInfo.fans.map((fan, index) => (
                        <div key={index} className="metric-row">
                          <span className="metric-label">{fan.name}</span>
                          <span className="metric-value">{fan.speed} RPM</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {hardwareInfo.voltages.length > 0 && (
                  <div className="hardware-card">
                    <div className="card-header">
                      <span className="card-icon">⚡</span>
                      <span className="card-title">电压</span>
                    </div>
                    <div className="card-content">
                      {hardwareInfo.voltages.map((v, index) => (
                        <div key={index} className="metric-row">
                          <span className="metric-label">{v.name}</span>
                          <span className="metric-value">{v.value.toFixed(2)} V</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </main>

      <footer className="app-footer">
        <span>刷新间隔: {settings.refreshInterval / 1000}秒</span>
      </footer>

      {showSettings && (
        <SettingsPanel
          settings={settings}
          updateSettings={updateSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  )
}

function App() {
  const settingsHook = useSettings()
  
  return (
    <SettingsProvider {...settingsHook}>
      <AppContent />
    </SettingsProvider>
  )
}

export default App
