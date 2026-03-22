import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import type { CpuMonitorProps } from '../types';

export const CpuMonitor = ({ data, settings, isCompact }: CpuMonitorProps) => {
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
      <div className={`p-4 rounded-lg border ${settings.darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'} ${isCompact ? 'py-2' : ''}`}>
        <div className="animate-pulse">
          <div className="h-4 bg-gray-300 rounded w-1/4 mb-4"></div>
          <div className="h-2 bg-gray-300 rounded mb-2"></div>
          <div className="h-2 bg-gray-300 rounded w-5/6"></div>
        </div>
      </div>
    );
  }

  // 简洁模式 - 只显示核心数字
  if (isCompact) {
    return (
      <div className={`p-2 rounded-lg border ${settings.darkMode ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-gray-50'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
            <span className="text-sm font-medium">CPU</span>
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-lg font-bold ${getStatusColor(data.usage)}`}>
              {data.usage}%
            </span>
            <span className="text-xs text-gray-400">
              {convertTemperature(data.temperature).toFixed(0)}°{settings.temperatureUnit}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 数字显示模式
  if (settings.displayStyle === 'number') {
    return (
      <div className={`p-4 rounded-lg border ${settings.darkMode ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-gray-50'}`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
            <h3 className="font-semibold">CPU</h3>
          </div>
          <span className={`text-3xl font-bold ${getStatusColor(data.usage)}`}>
            {data.usage}%
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className={`p-2 rounded ${settings.darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <div className="text-xs text-gray-400">Temp</div>
            <div className="font-semibold">{convertTemperature(data.temperature).toFixed(1)}°{settings.temperatureUnit}</div>
          </div>
          <div className={`p-2 rounded ${settings.darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <div className="text-xs text-gray-400">Speed</div>
            <div className="font-semibold">{data.speed} GHz</div>
          </div>
          <div className={`p-2 rounded ${settings.darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <div className="text-xs text-gray-400">Cores</div>
            <div className="font-semibold">{data.cores}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-4 rounded-lg border ${settings.darkMode ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-gray-50'}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
          </svg>
          <h3 className="font-semibold">CPU</h3>
        </div>
        <span className={`text-2xl font-bold ${getStatusColor(data.usage)}`}>
          {data.usage}%
        </span>
      </div>

      {settings.displayStyle === 'progress' && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Usage</span>
            <span>{data.usage}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(data.usage)}`}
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

      <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
        <div className={`p-2 rounded ${settings.darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
          <div className="text-gray-400">Temperature</div>
          <div className="font-semibold">
            {convertTemperature(data.temperature).toFixed(1)}°{settings.temperatureUnit}
          </div>
        </div>
        <div className={`p-2 rounded ${settings.darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
          <div className="text-gray-400">Speed</div>
          <div className="font-semibold">{data.speed} GHz</div>
        </div>
        <div className={`p-2 rounded ${settings.darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
          <div className="text-gray-400">Cores</div>
          <div className="font-semibold">{data.cores}</div>
        </div>
      </div>
    </div>
  );
};
