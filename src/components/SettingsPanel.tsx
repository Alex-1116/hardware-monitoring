

import { SettingsPanelProps } from '../types';

export const SettingsPanel = ({ settings, setSettings, onClose }: SettingsPanelProps) => {
  const refreshIntervals = [
    { value: 1000, label: '1 second' },
    { value: 2000, label: '2 seconds' },
    { value: 5000, label: '5 seconds' },
    { value: 10000, label: '10 seconds' },
  ];

  const displayStyles = [
    { value: 'progress', label: 'Progress Bar' },
    { value: 'number', label: 'Numbers Only' },
    { value: 'chart', label: 'Chart' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Settings</h2>
        <button
          onClick={onClose}
          className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Refresh Interval</label>
          <select
            value={settings.refreshInterval}
            onChange={(e) => setSettings(prev => ({ ...prev, refreshInterval: Number(e.target.value) }))}
            className={`w-full p-2 rounded-lg border ${settings.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
          >
            {refreshIntervals.map(interval => (
              <option key={interval.value} value={interval.value}>
                {interval.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Display Style</label>
          <select
            value={settings.displayStyle}
            onChange={(e) => setSettings(prev => ({ ...prev, displayStyle: e.target.value as 'progress' | 'number' | 'chart' }))}
            className={`w-full p-2 rounded-lg border ${settings.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
          >
            {displayStyles.map(style => (
              <option key={style.value} value={style.value}>
                {style.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Dark Mode</span>
          <button
            onClick={() => setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }))}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.darkMode ? 'bg-blue-500' : 'bg-gray-300'}`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.darkMode ? 'translate-x-6' : 'translate-x-1'}`}
            />
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Transparency: {settings.transparency.toFixed(1)}
          </label>
          <input
            type="range"
            min="0.5"
            max="1.0"
            step="0.1"
            value={settings.transparency}
            onChange={(e) => setSettings(prev => ({ ...prev, transparency: Number(e.target.value) }))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Temperature Unit</label>
          <div className="flex gap-2">
            <button
              onClick={() => setSettings(prev => ({ ...prev, temperatureUnit: 'C' }))}
              className={`flex-1 p-2 rounded-lg border transition-colors ${settings.temperatureUnit === 'C' ? 'bg-blue-500 border-blue-500' : settings.darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-300 hover:bg-gray-100'}`}
            >
              °C
            </button>
            <button
              onClick={() => setSettings(prev => ({ ...prev, temperatureUnit: 'F' }))}
              className={`flex-1 p-2 rounded-lg border transition-colors ${settings.temperatureUnit === 'F' ? 'bg-blue-500 border-blue-500' : settings.darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-300 hover:bg-gray-100'}`}
            >
              °F
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Storage Unit</label>
          <div className="flex gap-2">
            <button
              onClick={() => setSettings(prev => ({ ...prev, storageUnit: 'GB' }))}
              className={`flex-1 p-2 rounded-lg border transition-colors ${settings.storageUnit === 'GB' ? 'bg-blue-500 border-blue-500' : settings.darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-300 hover:bg-gray-100'}`}
            >
              GB
            </button>
            <button
              onClick={() => setSettings(prev => ({ ...prev, storageUnit: 'MB' }))}
              className={`flex-1 p-2 rounded-lg border transition-colors ${settings.storageUnit === 'MB' ? 'bg-blue-500 border-blue-500' : settings.darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-300 hover:bg-gray-100'}`}
            >
              MB
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            CPU Threshold: {settings.cpuThreshold}%
          </label>
          <input
            type="range"
            min="50"
            max="100"
            step="5"
            value={settings.cpuThreshold}
            onChange={(e) => setSettings(prev => ({ ...prev, cpuThreshold: Number(e.target.value) }))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            GPU Threshold: {settings.gpuThreshold}%
          </label>
          <input
            type="range"
            min="50"
            max="100"
            step="5"
            value={settings.gpuThreshold}
            onChange={(e) => setSettings(prev => ({ ...prev, gpuThreshold: Number(e.target.value) }))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Memory Threshold: {settings.memoryThreshold}%
          </label>
          <input
            type="range"
            min="50"
            max="100"
            step="5"
            value={settings.memoryThreshold}
            onChange={(e) => setSettings(prev => ({ ...prev, memoryThreshold: Number(e.target.value) }))}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};
