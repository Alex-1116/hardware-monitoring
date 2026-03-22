import { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { GpuMonitorProps } from '../types';

export const GpuMonitor = ({ data, settings }: GpuMonitorProps) => {
  const [history, setHistory] = useState<{ time: number; usage: number }[]>([]);

  useEffect(() => {
    if (data) {
      setHistory(prev => {
        const newHistory = [...prev, { time: Date.now(), usage: data.usage }];
        return newHistory.slice(-30);
      });
    }
  }, [data]);

  const convertTemperature = (temp: number) => {
    if (settings.temperatureUnit === 'F') {
      return (temp * 9/5) + 32;
    }
    return temp;
  };

  const convertStorage = (value: number) => {
    if (settings.storageUnit === 'MB') {
      return (value * 1024).toFixed(0);
    }
    return value.toFixed(1);
  };

  const getStatusColor = (usage: number) => {
    if (usage >= 90) return 'text-red-400';
    if (usage >= 70) return 'text-yellow-400';
    return 'text-green-400';
  };

  const getProgressColor = (usage: number) => {
    if (usage >= 90) return 'bg-red-500';
    if (usage >= 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getProgressBgColor = (usage: number) => {
    if (usage >= 90) return 'bg-red-500/20';
    if (usage >= 70) return 'bg-yellow-500/20';
    return 'bg-green-500/20';
  };

  if (!data) {
    return (
      <div className={`p-4 rounded-xl border ${settings.darkMode ? 'border-gray-700/50 bg-gray-800/50' : 'border-gray-200 bg-gray-50'}`}>
        <div className="animate-pulse space-y-3">
          <div className="h-4 bg-gray-600 rounded w-1/4"></div>
          <div className="h-2 bg-gray-600 rounded"></div>
          <div className="h-2 bg-gray-600 rounded w-5/6"></div>
        </div>
      </div>
    );
  }

  const hasGpuData = data.vramTotal > 0 || data.temperature > 0 || data.usage > 0;

  return (
    <div className={`p-4 rounded-xl border ${settings.darkMode ? 'border-gray-700/50 bg-gray-800/50' : 'border-gray-200 bg-white'} backdrop-blur-sm transition-all duration-300 hover:border-purple-500/30`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-purple-500/20">
            <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-sm">GPU</h3>
            <p className="text-xs text-gray-400">
              {hasGpuData ? 'Graphics Card' : 'No GPU data'}
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className={`text-2xl font-bold ${getStatusColor(data.usage)}`}>
            {data.usage.toFixed(1)}%
          </span>
        </div>
      </div>

      {settings.displayStyle === 'progress' && (
        <div className="space-y-2 mb-3">
          <div className={`w-full ${getProgressBgColor(data.usage)} rounded-full h-2 overflow-hidden`}>
            <div
              className={`h-2 rounded-full transition-all duration-500 progress-bar ${getProgressColor(data.usage)}`}
              style={{ width: `${Math.min(data.usage, 100)}%` }}
            ></div>
          </div>
        </div>
      )}

      {settings.displayStyle === 'chart' && (
        <div className="h-20 mb-3">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={history}>
              <Line
                type="monotone"
                dataKey="usage"
                stroke="#8b5cf6"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        <div className={`p-2 rounded-lg ${settings.darkMode ? 'bg-gray-700/50' : 'bg-gray-100'}`}>
          <div className="text-xs text-gray-400 mb-1">Temperature</div>
          <div className="font-semibold text-sm">
            {data.temperature > 0 
              ? `${convertTemperature(data.temperature).toFixed(0)}°${settings.temperatureUnit}`
              : 'N/A'
            }
          </div>
        </div>
        <div className={`p-2 rounded-lg ${settings.darkMode ? 'bg-gray-700/50' : 'bg-gray-100'}`}>
          <div className="text-xs text-gray-400 mb-1">VRAM</div>
          <div className="font-semibold text-sm">
            {data.vramTotal > 0 
              ? `${convertStorage(data.vramUsed)} / ${convertStorage(data.vramTotal)} ${settings.storageUnit}`
              : 'N/A'
            }
          </div>
        </div>
      </div>
    </div>
  );
};
