import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import type { DiskMonitorProps } from '../types';

export const DiskMonitor = ({ data, settings, isCompact }: DiskMonitorProps) => {
  const [history, setHistory] = useState<{ time: number; read: number; write: number }[]>([]);

  useEffect(() => {
    if (data) {
      setHistory((prev: { time: number; read: number; write: number }[]) => {
        const newHistory = [...prev, { time: Date.now(), read: data.readSpeed, write: data.writeSpeed }];
        return newHistory.slice(-20);
      });
    }
  }, [data]);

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

  // 简洁模式
  if (isCompact) {
    return (
      <div className={`p-2 rounded-lg border ${settings.darkMode ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-gray-50'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
            </svg>
            <span className="text-sm font-medium">Disk</span>
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-lg font-bold ${getStatusColor(data.usage)}`}>
              {data.usage}%
            </span>
            <span className="text-xs text-gray-400">
              R:{data.readSpeed} W:{data.writeSpeed} MB/s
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
            <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
            </svg>
            <h3 className="font-semibold">Disk</h3>
          </div>
          <span className={`text-3xl font-bold ${getStatusColor(data.usage)}`}>
            {data.usage}%
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-center">
          <div className={`p-2 rounded ${settings.darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <div className="text-xs text-gray-400">Read</div>
            <div className="font-semibold">{data.readSpeed} MB/s</div>
          </div>
          <div className={`p-2 rounded ${settings.darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <div className="text-xs text-gray-400">Write</div>
            <div className="font-semibold">{data.writeSpeed} MB/s</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-4 rounded-lg border ${settings.darkMode ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-gray-50'}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
          </svg>
          <h3 className="font-semibold">Disk</h3>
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
              <YAxis hide />
              <Line
                type="monotone"
                dataKey="read"
                stroke="#f59e0b"
                strokeWidth={2}
                dot={false}
                name="Read"
              />
              <Line
                type="monotone"
                dataKey="write"
                stroke="#ef4444"
                strokeWidth={2}
                dot={false}
                name="Write"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
        <div className={`p-2 rounded ${settings.darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
          <div className="text-gray-400">Read Speed</div>
          <div className="font-semibold">{data.readSpeed} MB/s</div>
        </div>
        <div className={`p-2 rounded ${settings.darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
          <div className="text-gray-400">Write Speed</div>
          <div className="font-semibold">{data.writeSpeed} MB/s</div>
        </div>
      </div>
    </div>
  );
};
