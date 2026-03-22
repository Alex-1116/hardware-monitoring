import { useState, useEffect, useCallback } from 'react';
import './index.css';
import { CpuMonitor } from './components/CpuMonitor';
import { MemoryMonitor } from './components/MemoryMonitor';
import { DiskMonitor } from './components/DiskMonitor';
import { GpuMonitor } from './components/GpuMonitor';
import { SettingsPanel } from './components/SettingsPanel';
import { AlertPanel } from './components/AlertPanel';
import type { SystemInfo, Settings } from './types';

// 检查 electronAPI 是否可用
const isElectron = typeof window !== 'undefined' && (window as any).electronAPI !== undefined;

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
  });
  const [showSettings, setShowSettings] = useState(false);
  const [alerts, setAlerts] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCompact, setIsCompact] = useState(false);

  const checkAlerts = useCallback((info: SystemInfo) => {
    const newAlerts: string[] = [];
    
    if (info && info.cpu && info.cpu.usage > settings.cpuThreshold) {
      newAlerts.push(`CPU usage is high: ${info.cpu.usage}%`);
    }
    if (info && info.cpu && info.cpu.temperature > 80) {
      newAlerts.push(`CPU temperature is high: ${info.cpu.temperature}°C`);
    }
    if (info && info.memory && info.memory.usage > settings.memoryThreshold) {
      newAlerts.push(`Memory usage is high: ${info.memory.usage}%`);
    }
    
    setAlerts(newAlerts);
  }, [settings.cpuThreshold, settings.memoryThreshold]);

  const fetchSystemInfo = useCallback(async () => {
    try {
      setError(null);
      
      if (!isElectron) {
        // 模拟数据用于开发测试
        setSystemInfo({
          cpu: { usage: 45, temperature: 65, speed: 3.2, cores: 8 },
          memory: { usage: 60, used: 12, total: 16 },
          disk: { usage: 75, readSpeed: 120, writeSpeed: 80 },
          gpu: { usage: 30, temperature: 55, vramUsed: 4, vramTotal: 8 },
          battery: { percent: 85, isCharging: true },
        });
        setIsLoading(false);
        return;
      }
      
      const info = await (window as any).electronAPI.getSystemInfo();
      setSystemInfo(info);
      checkAlerts(info);
    } catch (error) {
      console.error('Error fetching system info:', error);
      setError('Failed to fetch system info. Please restart the application.');
    } finally {
      setIsLoading(false);
    }
  }, [checkAlerts]);

  useEffect(() => {
    fetchSystemInfo();
    const interval = setInterval(fetchSystemInfo, settings.refreshInterval);
    return () => clearInterval(interval);
  }, [settings.refreshInterval, fetchSystemInfo]);

  const handleRefresh = () => {
    fetchSystemInfo();
  };

  const toggleExpand = () => {
    setSettings((prev: Settings) => ({ ...prev, isExpanded: !prev.isExpanded }));
  };

  const toggleCompact = () => {
    setIsCompact(!isCompact);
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
      className={`min-h-screen ${bgColor} ${textColor} transition-all duration-300 overflow-y-auto`}
      style={{ opacity: settings.transparency }}
    >
      {/* 标题栏 - 可拖拽区域 */}
      <div 
        className="app-drag-region flex justify-between items-center p-4 border-b border-gray-700/50"
      >
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
          </svg>
          <h1 className="text-lg font-bold">Hardware Monitor</h1>
        </div>
        <div className="flex gap-1 no-drag">
          <button
            onClick={toggleCompact}
            className="p-2 rounded-lg bg-gray-700/50 hover:bg-gray-600 transition-colors"
            title={isCompact ? "Normal Mode" : "Compact Mode"}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isCompact ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          <button
            onClick={handleRefresh}
            className="p-2 rounded-lg bg-blue-500/80 hover:bg-blue-600 transition-colors"
            title="Refresh"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 rounded-lg bg-gray-700/50 hover:bg-gray-600 transition-colors"
            title="Settings"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          <button
            onClick={toggleExpand}
            className="p-2 rounded-lg bg-gray-700/50 hover:bg-gray-600 transition-colors"
            title={settings.isExpanded ? "Collapse" : "Expand"}
          >
            <svg className={`w-4 h-4 transition-transform ${settings.isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>

      {/* 错误提示 */}
      {error && (
        <div className="mx-4 mt-4 p-3 rounded-lg bg-red-900/50 border border-red-500/50 text-red-300 text-sm">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        </div>
      )}

      {/* 警告面板 */}
      {alerts.length > 0 && (
        <div className="mx-4 mt-4">
          <AlertPanel alerts={alerts} onClose={() => setAlerts([])} />
        </div>
      )}

      {/* 主内容区域 */}
      <div className="p-4">
        {showSettings ? (
          <SettingsPanel settings={settings} setSettings={setSettings} onClose={() => setShowSettings(false)} />
        ) : (
          <div className={`space-y-3 ${isCompact ? 'space-y-2' : ''}`}>
            {/* 核心指标 - 始终显示 */}
            <CpuMonitor data={systemInfo?.cpu} settings={settings} isCompact={isCompact} />
            <MemoryMonitor data={systemInfo?.memory} settings={settings} isCompact={isCompact} />
            
            {/* 展开后显示更多 */}
            {settings.isExpanded && (
              <>
                <DiskMonitor data={systemInfo?.disk} settings={settings} isCompact={isCompact} />
                <GpuMonitor data={systemInfo?.gpu} settings={settings} isCompact={isCompact} />
                
                {/* 电池信息 */}
                {systemInfo?.battery && (
                  <div className={`p-3 rounded-lg border ${settings.darkMode ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-gray-50'} ${isCompact ? 'py-2' : ''}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <svg className={`w-5 h-5 ${systemInfo.battery.isCharging ? 'text-green-500' : 'text-yellow-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          {systemInfo.battery.isCharging ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                          )}
                        </svg>
                        <span className="font-medium">Battery</span>
                      </div>
                      <span className={`font-bold ${systemInfo.battery.percent < 20 ? 'text-red-500' : 'text-green-500'}`}>
                        {systemInfo.battery.percent}%
                      </span>
                    </div>
                    {!isCompact && (
                      <div className="mt-2">
                        <div className="w-full bg-gray-700 rounded-full h-1.5">
                          <div
                            className={`h-1.5 rounded-full transition-all duration-300 ${systemInfo.battery.percent < 20 ? 'bg-red-500' : systemInfo.battery.isCharging ? 'bg-green-500' : 'bg-yellow-500'}`}
                            style={{ width: `${systemInfo.battery.percent}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
