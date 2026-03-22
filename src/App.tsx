import { useState, useEffect } from 'react';
import './index.css';
import { CpuMonitor } from './components/CpuMonitor';
import { MemoryMonitor } from './components/MemoryMonitor';
import { DiskMonitor } from './components/DiskMonitor';
import { GpuMonitor } from './components/GpuMonitor';
import { SettingsPanel } from './components/SettingsPanel';
import { AlertPanel } from './components/AlertPanel';
import { SystemInfo, Settings } from './types';

// Mock data for development and fallback
const getMockSystemInfo = (): SystemInfo => {
  return {
    cpu: {
      usage: Math.random() * 40 + 30,
      temperature: Math.random() * 20 + 50,
      speed: 3.2,
      cores: 8,
    },
    memory: {
      usage: Math.random() * 30 + 50,
      used: Math.random() * 4 + 6,
      total: 16,
    },
    disk: {
      usage: Math.random() * 20 + 60,
      readSpeed: Math.random() * 100 + 100,
      writeSpeed: Math.random() * 50 + 50,
    },
    gpu: {
      usage: Math.random() * 30 + 20,
      temperature: Math.random() * 20 + 55,
      vramUsed: Math.random() * 2 + 2,
      vramTotal: 8,
    },
    battery: {
      percent: Math.random() * 40 + 60,
      isCharging: false,
    },
  };
};

const App = () => {
  const [systemInfo, setSystemInfo] = useState<SystemInfo | null>(null);
  const [settings, setSettings] = useState<Settings>({
    refreshInterval: 1000,
    darkMode: true,
    transparency: 0.9,
    displayStyle: 'progress',
    cpuThreshold: 80,
    gpuThreshold: 80,
    memoryThreshold: 80,
    temperatureUnit: 'C',
    storageUnit: 'GB',
    isExpanded: false,
  });
  const [showSettings, setShowSettings] = useState(false);
  const [alerts, setAlerts] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSystemInfo = async () => {
    try {
      setError(null);
      
      if (window.electronAPI) {
        const info = await window.electronAPI.getSystemInfo();
        if (info) {
          setSystemInfo(info);
          checkAlerts(info);
        } else {
          throw new Error('No data received');
        }
      } else {
        // Fallback to mock data in non-Electron environment
        const mockData = getMockSystemInfo();
        setSystemInfo(mockData);
        checkAlerts(mockData);
      }
    } catch (error) {
      console.error('Error fetching system info:', error);
      setError('Failed to fetch system info, using demo data');
      // Fallback to mock data
      const mockData = getMockSystemInfo();
      setSystemInfo(mockData);
      checkAlerts(mockData);
    } finally {
      setIsLoading(false);
    }
  };

  const checkAlerts = (info: SystemInfo) => {
    const newAlerts: string[] = [];
    
    if (info && info.cpu && info.cpu.usage > settings.cpuThreshold) {
      newAlerts.push(`CPU usage is high: ${info.cpu.usage}%`);
    }
    if (info && info.cpu && info.cpu.temperature > settings.cpuThreshold) {
      newAlerts.push(`CPU temperature is high: ${info.cpu.temperature}°C`);
    }
    if (info && info.memory && info.memory.usage > settings.memoryThreshold) {
      newAlerts.push(`Memory usage is high: ${info.memory.usage}%`);
    }
    
    setAlerts(newAlerts);
  };

  useEffect(() => {
    fetchSystemInfo();
    const interval = setInterval(fetchSystemInfo, settings.refreshInterval);
    return () => clearInterval(interval);
  }, [settings.refreshInterval]);

  const handleRefresh = () => {
    fetchSystemInfo();
  };

  const toggleExpand = () => {
    setSettings(prev => ({ ...prev, isExpanded: !prev.isExpanded }));
  };

  const bgColor = settings.darkMode ? 'bg-gray-900' : 'bg-white';
  const textColor = settings.darkMode ? 'text-white' : 'text-gray-900';

  if (isLoading) {
    return (
      <div className={`min-h-screen ${bgColor} ${textColor} p-4 flex items-center justify-center`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Loading system information...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen ${bgColor} ${textColor} p-4 pb-8 transition-all duration-300 overflow-y-auto`}
      style={{ opacity: settings.transparency }}
    >
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Hardware Monitor</h1>
        <div className="flex gap-2">
          <button
            onClick={handleRefresh}
            className="p-2 rounded-lg bg-blue-500 hover:bg-blue-600 transition-colors"
            title="Refresh"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 rounded-lg bg-gray-600 hover:bg-gray-700 transition-colors"
            title="Settings"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          <button
            onClick={toggleExpand}
            className="p-2 rounded-lg bg-gray-600 hover:bg-gray-700 transition-colors"
            title={settings.isExpanded ? "Collapse" : "Expand"}
          >
            <svg className={`w-5 h-5 transition-transform ${settings.isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-4 rounded-lg bg-red-900/50 border border-red-500 text-red-300">
          {error}
        </div>
      )}

      {alerts.length > 0 && (
        <AlertPanel alerts={alerts} onClose={() => setAlerts([])} />
      )}

      {showSettings ? (
        <div className="pb-4">
          <SettingsPanel settings={settings} setSettings={setSettings} onClose={() => setShowSettings(false)} />
        </div>
      ) : (
        <div className="space-y-4 pb-4">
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
  );
};

export default App;
