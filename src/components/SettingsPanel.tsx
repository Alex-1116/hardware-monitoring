import { SettingsPanelProps } from '../types';

export const SettingsPanel = ({ settings, setSettings, onClose }: SettingsPanelProps) => {
  const refreshIntervals = [
    { value: 1000, label: '1s' },
    { value: 2000, label: '2s' },
    { value: 5000, label: '5s' },
    { value: 10000, label: '10s' },
  ];

  const displayStyles = [
    { value: 'progress', label: 'Progress' },
    { value: 'chart', label: 'Chart' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-sm font-semibold">Settings</h2>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-gray-700/50 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">Refresh</span>
          <div className="flex gap-1">
            {refreshIntervals.map(interval => (
              <button
                key={interval.value}
                onClick={() => setSettings(prev => ({ ...prev, refreshInterval: interval.value }))}
                className={`px-2 py-1 text-xs rounded-lg transition-colors ${
                  settings.refreshInterval === interval.value 
                    ? 'bg-blue-500/20 text-blue-400' 
                    : 'hover:bg-gray-700/50'
                }`}
              >
                {interval.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">Display</span>
          <div className="flex gap-1">
            {displayStyles.map(style => (
              <button
                key={style.value}
                onClick={() => setSettings(prev => ({ ...prev, displayStyle: style.value as 'progress' | 'chart' }))}
                className={`px-2 py-1 text-xs rounded-lg transition-colors ${
                  settings.displayStyle === style.value 
                    ? 'bg-blue-500/20 text-blue-400' 
                    : 'hover:bg-gray-700/50'
                }`}
              >
                {style.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">Temperature</span>
          <div className="flex gap-1">
            <button
              onClick={() => setSettings(prev => ({ ...prev, temperatureUnit: 'C' }))}
              className={`px-2 py-1 text-xs rounded-lg transition-colors ${
                settings.temperatureUnit === 'C' ? 'bg-blue-500/20 text-blue-400' : 'hover:bg-gray-700/50'
              }`}
            >
              °C
            </button>
            <button
              onClick={() => setSettings(prev => ({ ...prev, temperatureUnit: 'F' }))}
              className={`px-2 py-1 text-xs rounded-lg transition-colors ${
                settings.temperatureUnit === 'F' ? 'bg-blue-500/20 text-blue-400' : 'hover:bg-gray-700/50'
              }`}
            >
              °F
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">Storage</span>
          <div className="flex gap-1">
            <button
              onClick={() => setSettings(prev => ({ ...prev, storageUnit: 'GB' }))}
              className={`px-2 py-1 text-xs rounded-lg transition-colors ${
                settings.storageUnit === 'GB' ? 'bg-blue-500/20 text-blue-400' : 'hover:bg-gray-700/50'
              }`}
            >
              GB
            </button>
            <button
              onClick={() => setSettings(prev => ({ ...prev, storageUnit: 'MB' }))}
              className={`px-2 py-1 text-xs rounded-lg transition-colors ${
                settings.storageUnit === 'MB' ? 'bg-blue-500/20 text-blue-400' : 'hover:bg-gray-700/50'
              }`}
            >
              MB
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">Transparency</span>
          <input
            type="range"
            min="0.7"
            max="1.0"
            step="0.05"
            value={settings.transparency}
            onChange={(e) => setSettings(prev => ({ ...prev, transparency: Number(e.target.value) }))}
            className="w-20 h-1 accent-blue-500"
          />
        </div>

        <div className="pt-2 border-t border-gray-700/50">
          <p className="text-xs text-gray-400 mb-2">Alert Thresholds</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs">CPU: {settings.cpuThreshold}%</span>
              <input
                type="range"
                min="50"
                max="100"
                step="5"
                value={settings.cpuThreshold}
                onChange={(e) => setSettings(prev => ({ ...prev, cpuThreshold: Number(e.target.value) }))}
                className="w-16 h-1 accent-blue-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs">Memory: {settings.memoryThreshold}%</span>
              <input
                type="range"
                min="50"
                max="100"
                step="5"
                value={settings.memoryThreshold}
                onChange={(e) => setSettings(prev => ({ ...prev, memoryThreshold: Number(e.target.value) }))}
                className="w-16 h-1 accent-blue-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
