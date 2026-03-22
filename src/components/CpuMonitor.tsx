import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { CpuMonitorProps } from '../types';

export const CpuMonitor = ({ data, settings }: CpuMonitorProps) => {
  const [history, setHistory] = useState<{ time: number; usage: number }[]>([]);

  useEffect(() => {
    if (data) {
      setHistory((prev: { time: number; usage: number }[]) => {
        const newHistory = [...prev, { time: Date.now(), usage: data.usage }];
        return newHistory.slice(-20);
      });
    }
  }, [data]);

  const convertTemperature = (temp: number) => {
    if (settings.temperatureUnit === 'F') {
      return (temp * 9/5) + 32;
    }
    return temp;
  };

  const getStatusColor = (usage: number) => {
    if (usage >= 90) return 'text-red-500';
    if (usage >= 70) return 'text-yellow-500';
    return 'text-green-500';
  };

  const getProgressColor = (usage: number) => {
    if (usage >= 90) return 'bg-red-500';
    if (usage >= 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  if (!data) {
    return (
      <div className={`monitor-card p-4 rounded-xl border ${settings.darkMode ? 'border-gray-700/50 bg-gray-800/50 backdrop-blur-sm' : 'border-gray-200/50 bg-gray-50/80 backdrop-blur-sm'}`}>
        <div className="animate-pulse-slow">
          <div className="h-4 bg-gray-500/30 rounded w-1/4 mb-4"></div>
          <div className="h-2 bg-gray-500/30 rounded mb-2"></div>
          <div className="h-2 bg-gray-500/30 rounded w-5/6"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`monitor-card p-4 rounded-xl border ${settings.darkMode ? 'border-gray-700/50 bg-gray-800/50 backdrop-blur-sm' : 'border-gray-200/50 bg-gray-50/80 backdrop-blur-sm'}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-blue-500/10">
            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
          </div>
          <h3 className="font-semibold text-sm">CPU</h3>
        </div>
        <span className={`text-2xl font-bold ${getStatusColor(data.usage)}`}>
          {data.usage.toFixed(1)}%
        </span>
      </div>

      {settings.displayStyle === 'progress' && (
        <div className="space-y-2">
          <div className="w-full bg-gray-700/50 rounded-full h-2 overflow-hidden">
            <div
              className={`progress-bar h-2 rounded-full ${getProgressColor(data.usage)}`}
              style={{ width: `${data.usage}%` }}
            ></div>
          </div>
        </div>
      )}

      {settings.displayStyle === 'chart' && (
        <div className="h-24 mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={history}>
              <XAxis dataKey="time" hide />
              <YAxis domain={[0, 100]} hide />
              <Line
                type="monotone"
                dataKey="usage"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2 mt-3 text-xs">
        <div className={`p-2 rounded-lg ${settings.darkMode ? 'bg-gray-700/30' : 'bg-gray-100/80'}`}>
          <div className="text-gray-400 mb-1">Temp</div>
          <div className="font-semibold">
            {convertTemperature(data.temperature).toFixed(0)}°{settings.temperatureUnit}
          </div>
        </div>
        <div className={`p-2 rounded-lg ${settings.darkMode ? 'bg-gray-700/30' : 'bg-gray-100/80'}`}>
          <div className="text-gray-400 mb-1">Speed</div>
          <div className="font-semibold">{data.speed} GHz</div>
        </div>
        <div className={`p-2 rounded-lg ${settings.darkMode ? 'bg-gray-700/30' : 'bg-gray-100/80'}`}>
          <div className="text-gray-400 mb-1">Cores</div>
          <div className="font-semibold">{data.cores}</div>
        </div>
      </div>
    </div>
  );
};
