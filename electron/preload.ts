import { contextBridge, ipcRenderer } from 'electron'

export interface CpuInfo {
  usage: number
  temperature: number
  frequency: number
}

export interface MemoryInfo {
  total: number
  used: number
  free: number
  usage: number
}

export interface GpuInfo {
  usage: number
  temperature: number
  memoryUsed: number
  memoryTotal: number
}

export interface DiskInfo {
  usage: number
  readSpeed: number
  writeSpeed: number
  total: number
  used: number
}

export interface FanInfo {
  name: string
  speed: number
}

export interface VoltageInfo {
  name: string
  value: number
}

export interface NetworkInfo {
  uploadSpeed: number
  downloadSpeed: number
  pingLatency: number
  isOnline: boolean
  interfaceName: string
  connectionType: string
}

export interface AllHardwareInfo {
  cpu: CpuInfo
  memory: MemoryInfo
  gpu: GpuInfo
  disk: DiskInfo
  fans: FanInfo[]
  voltages: VoltageInfo[]
  network: NetworkInfo
}

contextBridge.exposeInMainWorld('electronAPI', {
  getCpuInfo: (): Promise<CpuInfo> => ipcRenderer.invoke('get-cpu-info'),
  getMemoryInfo: (): Promise<MemoryInfo> => ipcRenderer.invoke('get-memory-info'),
  getGpuInfo: (): Promise<GpuInfo> => ipcRenderer.invoke('get-gpu-info'),
  getDiskInfo: (): Promise<DiskInfo> => ipcRenderer.invoke('get-disk-info'),
  getFanInfo: (): Promise<FanInfo[]> => ipcRenderer.invoke('get-fan-info'),
  getVoltageInfo: (): Promise<VoltageInfo[]> => ipcRenderer.invoke('get-voltage-info'),
  getNetworkInfo: (): Promise<NetworkInfo> => ipcRenderer.invoke('get-network-info'),
  getAllInfo: (): Promise<AllHardwareInfo> => ipcRenderer.invoke('get-all-info'),
  toggleFloatingWindow: (): Promise<boolean> => ipcRenderer.invoke('toggle-floating-window'),
  setWindowOpacity: (opacity: number): Promise<void> => ipcRenderer.invoke('set-window-opacity', opacity),
  setAlwaysOnTop: (flag: boolean): Promise<void> => ipcRenderer.invoke('set-always-on-top', flag),
  onMainWindowReady: (callback: () => void) => {
    ipcRenderer.on('main-window-ready', callback)
    return () => ipcRenderer.removeListener('main-window-ready', callback)
  }
})
