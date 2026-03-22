import type { SettingsPanelProps } from '../types';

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
    <div className="space-y-5">
      <div className="flex justify-between items-center pb-3 border-b border-gray-700/50">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <h2 className="text-lg font-bold">Settings</h2>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-lg hover:bg-gray-700/50 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="space-y-5">
        {/* 刷新间隔 */}
        <div>
          <label className="block text-sm font-medium mb-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Refresh Interval
          </label>
          <select
            value={settings.refreshInterval}
            onChange={(e) => setSettings(prev => ({ ...prev, refreshInterval: Number(e.target.value) }))}
            className={`w-full p-2.5 rounded-lg border text-sm ${settings.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
          >
            {refreshIntervals.map(interval => (
              <option key={interval.value} value={interval.value}>
                {interval.label}
              </option>
            ))}
          </select>
        </div>

        {/* 显示样式 */}
        <div>
          <label className="block text-sm font-medium mb-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Display Style
          </label>
          <div className="grid grid-cols-3 gap-2">
            {displayStyles.map(style => (
              <button
                key={style.value}
                onClick={() => setSettings(prev => ({ ...prev, displayStyle: style.value as 'progress' | 'number' | 'chart' }))}
                className={`p-2 rounded-lg border text-sm transition-colors ${
                  settings.displayStyle === style.value 
                    ? 'bg-blue-500 border-blue-500 text-white' 
                    : settings.darkMode 
                      ? 'border-gray-700 hover:bg-gray-700' 
                      : 'border-gray-300 hover:bg-gray-100'
                }`}
              >
                {style.label}
              </button>
            ))}
          </div>
        </div>

        {/* 深色模式开关 */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-gray-800/30">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
            <span className="text-sm font-medium">Dark Mode</span>
          </div>
          <button
            onClick={() => setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }))}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.darkMode ? 'bg-blue-500' : 'bg-gray-600'}`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.darkMode ? 'translate-x-6' : 'translate-x-1'}`}
            />
          </button>
        </div>

        {/* 透明度滑块 */}
        <div>
          <label className="block text-sm font-medium mb-2 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Window Transparency
            </span>
            <span className="text-xs text-gray-400">{Math.round(settings.transparency * 100)}%</span>
          </label>
          <input
            type="range"
            min="0.5"
            max="1.0"
            step="0.05"
            value={settings.transparency}
            onChange={(e) => setSettings(prev => ({ ...prev, transparency: Number(e.target.value) }))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* 单位设置 */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Temperature</label>
            <div className="flex gap-2">
              <button
                onClick={() => setSettings(prev => ({ ...prev, temperatureUnit: 'C' }))}
                className={`flex-1 p-2 rounded-lg border text-sm transition-colors ${settings.temperatureUnit === 'C' ? 'bg-blue-500 border-blue-500' : settings.darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-300 hover:bg-gray-100'}`}
              >
                °C
              </button>
              <button
                onClick={() => setSettings(prev => ({ ...prev, temperatureUnit: 'F' }))}
                className={`flex-1 p-2 rounded-lg border text-sm transition-colors ${settings.temperatureUnit === 'F' ? 'bg-blue-500 border-blue-500' : settings.darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-300 hover:bg-gray-100'}`}
              >
                °F
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Storage</label>
            <div className="flex gap-2">
              <button
                onClick={() => setSettings(prev => ({ ...prev, storageUnit: 'GB' }))}
                className={`flex-1 p-2 rounded-lg border text-sm transition-colors ${settings.storageUnit === 'GB' ? 'bg-blue-500 border-blue-500' : settings.darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-300 hover:bg-gray-100'}`}
              >
                GB
              </button>
              <button
                onClick={() => setSettings(prev => ({ ...prev, storageUnit: 'MB' }))}
                className={`flex-1 p-2 rounded-lg border text-sm transition-colors ${settings.storageUnit === 'MB' ? 'bg-blue-500 border-blue-500' : settings.darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-300 hover:bg-gray-100'}`}
              >
                MB
              </button>
            </div>
          </div>
        </div>

        {/* 阈值设置 */}
        <div className="space-y-4 pt-3 border-t border-gray-700/50">
          <h3 className="text-sm font-medium text-gray-400 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Alert Thresholds
          </h3>
          
          <div>
            <label className="block text-xs text-gray-400 mb-1 flex justify-between">
              <span>CPU</span>
              <span>{settings.cpuThreshold}%</span>
            </label>
            <input
              type="range"
              min="50"
              max="100"
              step="5"
              value={settings.cpuThreshold}
              onChange={(e) => setSettings(prev => ({ ...prev, cpuThreshold: Number(e.target.value) }))}
              className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1 flex justify-between">
              <span>GPU</span>
              <span>{settings.gpuThreshold}%</span>
            </label>
            <input
              type="range"
              min="50"
              max="100"
              step="5"
              value={settings.gpuThreshold}
              onChange={(e) => setSettings(prev => ({ ...prev, gpuThreshold: Number(e.target.value) }))}
              className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1 flex justify-between">
              <span>Memory</span>
              <span>{settings.memoryThreshold}%</span>
            </label>
            <input
              type="range"
              min="50"
              max="100"
              step="5"
              value={settings.memoryThreshold}
              onChange={(e) => setSettings(prev => ({ ...prev, memoryThreshold: Number(e.target.value) }))}
              className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
