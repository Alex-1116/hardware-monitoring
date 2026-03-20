import { useHardwareData } from './hooks/useHardwareData'
import { useSettings } from './hooks/useSettings'
import { useAlerts } from './hooks/useAlerts'
import { CPUCard } from './components/CPUCard'
import { MemoryCard } from './components/MemoryCard'
import { GPUCard } from './components/GPUCard'
import { DiskCard } from './components/DiskCard'
import { FansCard } from './components/FansCard'
import { SettingsPanel } from './components/SettingsPanel'
import { FloatWindow } from './components/FloatWindow'
import './App.css'

function App() {
  const { settings, loaded, updateSettings, updateAlertSettings, updateFloatWindowSettings } = useSettings()
  const { data, loading, error, refresh } = useHardwareData(settings)

  useAlerts(data, settings)

  const handleToggleFloatWindow = async () => {
    await window.hardwareAPI?.toggleFloatWindow()
    updateFloatWindowSettings({ enabled: !settings.floatWindow.enabled })
  }

  // Check if this is the float window route
  const isFloatWindow = window.location.hash === '#/float'

  if (isFloatWindow) {
    return (
      <div className={`app ${settings.theme}`}>
        <FloatWindow data={data} settings={settings} />
      </div>
    )
  }

  if (!loaded) {
    return <div className="loading-screen">加载中...</div>
  }

  return (
    <div className={`app ${settings.theme}`}>
      <div className="main-layout">
        <div className="content-area">
          <header className="app-header">
            <h1>硬件监控</h1>
            {data.systemInfo && (
              <div className="system-info">
                <span>{data.systemInfo.cpu.brand}</span>
                <span>•</span>
                <span>{data.systemInfo.os.distro}</span>
              </div>
            )}
          </header>

          {error && (
            <div className="error-banner">
              {error}
            </div>
          )}

          <div className="cards-grid">
            <CPUCard
              data={data.cpu}
              tempUnit={settings.temperatureUnit}
              displayStyle={settings.displayStyle}
            />
            <MemoryCard
              data={data.memory}
              displayStyle={settings.displayStyle}
              memoryUnit={settings.memoryUnit}
            />
            <GPUCard
              data={data.gpus}
              tempUnit={settings.temperatureUnit}
              displayStyle={settings.displayStyle}
              memoryUnit={settings.memoryUnit}
            />
            <DiskCard
              data={data.disks}
              displayStyle={settings.displayStyle}
              memoryUnit={settings.memoryUnit}
            />
            <FansCard
              data={data.fans}
              displayStyle={settings.displayStyle}
            />
          </div>
        </div>

        <aside className="settings-sidebar">
          <SettingsPanel
            settings={settings}
            onUpdateSettings={updateSettings}
            onUpdateAlertSettings={updateAlertSettings}
            onUpdateFloatWindowSettings={updateFloatWindowSettings}
            onToggleFloatWindow={handleToggleFloatWindow}
            onRefresh={refresh}
          />
        </aside>
      </div>
    </div>
  )
}

export default App
