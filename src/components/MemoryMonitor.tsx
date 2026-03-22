import { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { MemoryMonitorProps } from '../types';

export const MemoryMonitor = ({ data, settings }: MemoryMonitorProps) => {
  const [history, setHistory] = useState<{ time: number; usage: number }[]>([]);

  useEffect(() => {
    if (data) {
      setHistory(prev => {
        const newHistory = [...prev, { time: Date.now(), usage: data.usage }];
        return newHistory.slice(-30);
      });
    }
  }, [data]);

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

  return (
    <div className={`p-4 rounded-xl border ${settings.darkMode ? 'border-gray-700/50 bg-gray-800/50' : 'border-gray-200 bg-white'} backdrop-blur-sm transition-all duration-300 hover:border-green-500/30`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-green-500/20">
            <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-sm">Memory</h3>
            <p className="text-xs text-gray-400">{convertStorage(data.used)} / {convertStorage(data.total)} {settings.storageUnit}</p>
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
                stroke="#10b981"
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
          <div className="text-xs text-gray-400 mb-1">Used</div>
          <div className="font-semibold text-sm">{convertStorage(data.used)} {settings.storageUnit}</div>
        </div>
        <div className={`p-2 rounded-lg ${settings.darkMode ? 'bg-gray-700/50' : 'bg-gray-100'}`}>
          <div className="text-xs text-gray-400 mb-1">Total</div>
          <div className="font-semibold text-sm">{convertStorage(data.total)} {settings.storageUnit}</div>
        </div>
      </div>
    </div>
  );
};
