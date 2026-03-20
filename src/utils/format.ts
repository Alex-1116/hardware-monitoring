export const formatBytes = (bytes: number, unit: 'GB' | 'MB' = 'GB'): string => {
  if (unit === 'MB') {
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  }
  return `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`
}

export const formatFrequency = (ghz: number): string => {
  return `${ghz.toFixed(2)} GHz`
}

export const formatTemperature = (celsius: number, unit: 'C' | 'F' = 'C'): string => {
  if (unit === 'F') {
    return `${((celsius * 9 / 5) + 32).toFixed(1)}°F`
  }
  return `${celsius.toFixed(1)}°C`
}

export const formatPercentage = (value: number): string => {
  return `${value.toFixed(1)}%`
}

export const formatSpeed = (mbps: number): string => {
  if (mbps > 1024) {
    return `${(mbps / 1024).toFixed(2)} GB/s`
  }
  return `${mbps.toFixed(1)} MB/s`
}

export const formatRPM = (rpm: number): string => {
  return `${Math.round(rpm)} RPM`
}

export const getTemperatureColor = (temp: number): string => {
  if (temp < 50) return '#4ade80'
  if (temp < 70) return '#facc15'
  if (temp < 85) return '#fb923c'
  return '#ef4444'
}

export const getUsageColor = (usage: number): string => {
  if (usage < 50) return '#4ade80'
  if (usage < 75) return '#facc15'
  if (usage < 90) return '#fb923c'
  return '#ef4444'
}
