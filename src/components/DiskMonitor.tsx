import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { DiskMonitorProps } from '../types';

export const DiskMonitor = ({ data, settings }: DiskMonitorProps) => {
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
          <div className="p-2 rounded-lg bg-yellow-500/10">
            <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
            </svg>
          </div>
          <h3 className="font-semibold text-sm">Disk</h3>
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

      <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
        <div className={`p-2 rounded-lg ${settings.darkMode ? 'bg-gray-700/30' : 'bg-gray-100/80'}`}>
          <div className="text-gray-400 mb-1">Read</div>
          <div className="font-semibold">{data.readSpeed.toFixed(1)} MB/s</div>
        </div>
        <div className={`p-2 rounded-lg ${settings.darkMode ? 'bg-gray-700/30' : 'bg-gray-100/80'}`}>
          <div className="text-gray-400 mb-1">Write</div>
          <div className="font-semibold">{data.writeSpeed.toFixed(1)} MB/s</div>
        </div>
      </div>
    </div>
  );
};
