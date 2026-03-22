import { useState, useEffect, useCallback } from 'react';
import './index.css';
import { CpuMonitor } from './components/CpuMonitor';
import { MemoryMonitor } from './components/MemoryMonitor';
import { DiskMonitor } from './components/DiskMonitor';
import { GpuMonitor } from './components/GpuMonitor';
import { SettingsPanel } from './components/SettingsPanel';
import { AlertPanel } from './components/AlertPanel';
import { SystemInfo, Settings } from './types';

const generateMockData = (): SystemInfo => ({
  cpu: {
    usage: Math.random() * 30 + 20,
    temperature: Math.random() * 20 + 45,
    speed: 3.2 + Math.random() * 0.8,
    cores: 8,
  },
  memory: {
    usage: Math.random() * 30 + 40,
    used: 8 + Math.random() * 4,
    total: 16,
  },
  disk: {
    usage: 45 + Math.random() * 10,
    readSpeed: Math.random() * 100,
    writeSpeed: Math.random() * 80,
  },
  gpu: {
    usage: Math.random() * 40 + 10,
    temperature: Math.random() * 15 + 40,
    vramUsed: 2 + Math.random() * 2,
    vramTotal: 8,
  },
  battery: {
    percent: 85,
    isCharging: true,
  },
});

const isElectron = (): boolean => {
  return typeof window !== 'undefined' && typeof window.electronAPI !== 'undefined';
};

const App = () => {
  const [systemInfo, setSystemInfo] = useState<SystemInfo | null>(null);
  const [settings, setSettings] = useState<Settings>({
    refreshInterval: 1000,
    darkMode: true,
    transparency: 0.95,
    displayStyle: 'progress',
    cpuThreshold: 80,
    gpuThreshold: 80,
    memoryThreshold: 80,
    temperatureUnit: 'C',
    storageUnit: 'GB',
    isExpanded: false,
    alwaysOnTop: true,
  });
  const [showSettings, setShowSettings] = useState(false);
  const [alerts, setAlerts] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isInElectron] = useState(isElectron());

  const fetchSystemInfo = useCallback(async () => {
    try {
      setError(null);
      
      if (isInElectron && window.electronAPI) {
        const info = await window.electronAPI.getSystemInfo();
        if (info) {
          setSystemInfo(info);
          checkAlerts(info);
        } else {
          setError('Failed to get system info from backend');
        }
      } else {
        const mockData = generateMockData();
        setSystemInfo(mockData);
        checkAlerts(mockData);
      }
    } catch (err) {
      console.error('Error fetching system info:', err);
      setError(`Failed to fetch system info: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  }, [isInElectron]);

  const checkAlerts = (info: SystemInfo) => {
    const newAlerts: string[] = [];
    
    if (info?.cpu?.usage > settings.cpuThreshold) {
      newAlerts.push(`CPU usage is high: ${info.cpu.usage.toFixed(1)}%`);
    }
    if (info?.cpu?.temperature > settings.cpuThreshold) {
      newAlerts.push(`CPU temperature is high: ${info.cpu.temperature.toFixed(1)}°C`);
    }
    if (info?.memory?.usage > settings.memoryThreshold) {
      newAlerts.push(`Memory usage is high: ${info.memory.usage.toFixed(1)}%`);
    }
    
    setAlerts(newAlerts);
  };

  useEffect(() => {
    fetchSystemInfo();
    const interval = setInterval(fetchSystemInfo, settings.refreshInterval);
    return () => clearInterval(interval);
  }, [settings.refreshInterval, fetchSystemInfo]);

  const handleMinimize = async () => {
    if (window.electronAPI) {
      await window.electronAPI.minimizeWindow();
    }
  };

  const handleClose = async () => {
    if (window.electronAPI) {
      await window.electronAPI.closeWindow();
    }
  };

  const toggleAlwaysOnTop = async () => {
    const newValue = !settings.alwaysOnTop;
    setSettings(prev => ({ ...prev, alwaysOnTop: newValue }));
    if (window.electronAPI) {
      await window.electronAPI.setAlwaysOnTop(newValue);
    }
  };

  const toggleExpand = () => {
    setSettings(prev => ({ ...prev, isExpanded: !prev.isExpanded }));
  };

  const bgColor = settings.darkMode ? 'bg-gray-900/95' : 'bg-white/95';
  const textColor = settings.darkMode ? 'text-white' : 'text-gray-900';

  if (isLoading) {
    return (
      <div className={`h-screen ${bgColor} ${textColor} flex items-center justify-center`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Loading system information...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`h-screen flex flex-col ${bgColor} ${textColor} transition-all duration-300 rounded-xl overflow-hidden`}
      style={{ opacity: settings.transparency }}
    >
      <div className="window-drag flex-shrink-0 flex justify-between items-center p-3 border-b border-gray-700/50">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse"></div>
          <h1 className="text-sm font-semibold">Hardware Monitor</h1>
          {!isInElectron && (
            <span className="text-xs px-2 py-0.5 rounded bg-yellow-500/20 text-yellow-400">
              Demo Mode
            </span>
          )}
        </div>
        <div className="window-no-drag flex gap-1">
          {isInElectron && (
            <button
              onClick={toggleAlwaysOnTop}
              className={`p-1.5 rounded-lg transition-colors ${
                settings.alwaysOnTop 
                  ? 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30' 
                  : 'hover:bg-gray-700/50'
              }`}
              title={settings.alwaysOnTop ? 'Disable Always on Top' : 'Enable Always on Top'}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </button>
          )}
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-1.5 rounded-lg hover:bg-gray-700/50 transition-colors"
            title="Settings"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          <button
            onClick={toggleExpand}
            className="p-1.5 rounded-lg hover:bg-gray-700/50 transition-colors"
            title={settings.isExpanded ? "Collapse" : "Expand"}
          >
            <svg className={`w-4 h-4 transition-transform ${settings.isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {isInElectron && (
            <>
              <button
                onClick={handleMinimize}
                className="p-1.5 rounded-lg hover:bg-yellow-500/20 transition-colors"
                title="Minimize"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              <button
                onClick={handleClose}
                className="p-1.5 rounded-lg hover:bg-red-500/20 transition-colors"
                title="Close"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>

      <div className="scrollable flex-1 min-h-0">
        {error && (
          <div className="mx-3 mt-2 p-3 rounded-lg bg-red-900/50 border border-red-500 text-red-300 text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          </div>
        )}

        {alerts.length > 0 && (
          <div className="mx-3 mt-2">
            <AlertPanel alerts={alerts} onClose={() => setAlerts([])} />
          </div>
        )}

        <div className="p-3">
          {showSettings ? (
            <SettingsPanel settings={settings} setSettings={setSettings} onClose={() => setShowSettings(false)} />
          ) : (
            <div className="space-y-3">
              <CpuMonitor data={systemInfo?.cpu} settings={settings} />
              <MemoryMonitor data={systemInfo?.memory} settings={settings} />
              
              {settings.isExpanded && (
                <>
                  <DiskMonitor data={systemInfo?.disk} settings={settings} />
                  <GpuMonitor data={systemInfo?.gpu} settings={settings} />
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
