import type { CpuInfo, MemoryInfo, GpuInfo, DiskInfo, FanInfo, VoltageInfo, NetworkInfo, AllHardwareInfo } from '../../electron/preload'

export type {
  CpuInfo,
  MemoryInfo,
  GpuInfo,
  DiskInfo,
  FanInfo,
  VoltageInfo,
  NetworkInfo,
  AllHardwareInfo
}

export interface AppSettings {
  refreshInterval: number
  theme: 'light' | 'dark'
  opacity: number
  displayStyle: 'progress' | 'number' | 'chart'
  temperatureUnit: 'celsius' | 'fahrenheit'
  memoryUnit: 'GB' | 'MB'
  cpuTempThreshold: number
  gpuTempThreshold: number
  memoryUsageThreshold: number
  alwaysOnTop: boolean
}

export const DEFAULT_SETTINGS: AppSettings = {
  refreshInterval: 2000,
  theme: 'dark',
  opacity: 0.95,
  displayStyle: 'progress',
  temperatureUnit: 'celsius',
  memoryUnit: 'GB',
  cpuTempThreshold: 80,
  gpuTempThreshold: 85,
  memoryUsageThreshold: 90,
  alwaysOnTop: false
}

export type RefreshIntervalOption = 1000 | 2000 | 5000 | 10000

export const REFRESH_INTERVAL_OPTIONS: { value: RefreshIntervalOption; label: string }[] = [
  { value: 1000, label: '1秒' },
  { value: 2000, label: '2秒' },
  { value: 5000, label: '5秒' },
  { value: 10000, label: '10秒' }
]
