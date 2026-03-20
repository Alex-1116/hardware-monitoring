import type { AppSettings } from '../types'

export function formatBytes(bytes: number, unit: 'GB' | 'MB' = 'GB'): string {
  const gb = bytes / (1024 * 1024 * 1024)
  const mb = bytes / (1024 * 1024)
  
  if (unit === 'GB') {
    return gb.toFixed(2) + ' GB'
  }
  return mb.toFixed(0) + ' MB'
}

export function formatTemperature(celsius: number, unit: 'celsius' | 'fahrenheit'): string {
  if (unit === 'fahrenheit') {
    return ((celsius * 9/5) + 32).toFixed(1) + '°F'
  }
  return celsius.toFixed(1) + '°C'
}

export function formatFrequency(ghz: number): string {
  return ghz.toFixed(2) + ' GHz'
}

export function formatSpeed(mbps: number): string {
  return mbps.toFixed(2) + ' MB/s'
}

export function getUsageColor(usage: number): string {
  if (usage >= 90) return '#ef4444'
  if (usage >= 70) return '#f59e0b'
  if (usage >= 50) return '#eab308'
  return '#22c55e'
}

export function getTemperatureColor(temp: number, settings: AppSettings): string {
  const threshold = settings.cpuTempThreshold
  if (temp >= threshold) return '#ef4444'
  if (temp >= threshold - 10) return '#f59e0b'
  return '#22c55e'
}

export function isHighUsage(usage: number, threshold: number): boolean {
  return usage >= threshold
}

export function isHighTemperature(temp: number, threshold: number): boolean {
  return temp >= threshold
}
