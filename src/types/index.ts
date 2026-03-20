export interface CPUData {
  usage: number
  temperature: number
  frequency: number
  cores: Array<{ id: number; usage: number }>
}

export interface MemoryData {
  total: number
  used: number
  free: number
  usage: number
}

export interface GPUData {
  name: string
  usage: number
  temperature: number
  memoryTotal: number
  memoryUsed: number
  memoryFree: number
}

export interface DiskData {
  name: string
  type: string
  total: number
  used: number
  free: number
  usage: number
  readSpeed: number
  writeSpeed: number
}

export interface FanData {
  name: string
  rpm: number
}

export interface SystemInfo {
  cpu: {
    manufacturer: string
    brand: string
    speed: number
    cores: number
    physicalCores: number
  }
  os: {
    platform: string
    distro: string
    release: string
    arch: string
  }
}

export interface HardwareData {
  cpu: CPUData | null
  memory: MemoryData | null
  gpus: GPUData[]
  disks: DiskData[]
  fans: FanData[]
  systemInfo: SystemInfo | null
}

export interface Settings {
  refreshInterval: number
  theme: 'dark' | 'light'
  opacity: number
  displayStyle: 'progress' | 'number' | 'chart'
  temperatureUnit: 'C' | 'F'
  memoryUnit: 'GB' | 'MB'
  alerts: {
    cpuTempThreshold: number
    gpuTempThreshold: number
    memoryThreshold: number
    enabled: boolean
  }
  floatWindow: {
    enabled: boolean
    alwaysOnTop: boolean
  }
}

export const defaultSettings: Settings = {
  refreshInterval: 2000,
  theme: 'dark',
  opacity: 0.9,
  displayStyle: 'progress',
  temperatureUnit: 'C',
  memoryUnit: 'GB',
  alerts: {
    cpuTempThreshold: 80,
    gpuTempThreshold: 80,
    memoryThreshold: 90,
    enabled: true
  },
  floatWindow: {
    enabled: false,
    alwaysOnTop: true
  }
}
