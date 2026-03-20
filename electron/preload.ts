import { contextBridge, ipcRenderer } from 'electron'

export interface HardwareAPI {
  getCpuData: () => Promise<{
    usage: number
    temperature: number
    frequency: number
    cores: Array<{ id: number; usage: number }>
  } | null>
  getMemoryData: () => Promise<{
    total: number
    used: number
    free: number
    usage: number
  } | null>
  getGpuData: () => Promise<Array<{
    name: string
    usage: number
    temperature: number
    memoryTotal: number
    memoryUsed: number
    memoryFree: number
  }>>
  getDiskData: () => Promise<Array<{
    name: string
    type: string
    total: number
    used: number
    free: number
    usage: number
    readSpeed: number
    writeSpeed: number
  }>>
  getFansData: () => Promise<Array<{
    name: string
    rpm: number
  }>>
  getVoltageData: () => Promise<any>
  getSystemInfo: () => Promise<any>
  toggleFloatWindow: () => Promise<void>
  closeFloatWindow: () => Promise<void>
  setWindowOpacity: (opacity: number) => Promise<void>
  setAlwaysOnTop: (alwaysOnTop: boolean) => Promise<void>
}

const hardwareAPI: HardwareAPI = {
  getCpuData: () => ipcRenderer.invoke('get-cpu-data'),
  getMemoryData: () => ipcRenderer.invoke('get-memory-data'),
  getGpuData: () => ipcRenderer.invoke('get-gpu-data'),
  getDiskData: () => ipcRenderer.invoke('get-disk-data'),
  getFansData: () => ipcRenderer.invoke('get-fans-data'),
  getVoltageData: () => ipcRenderer.invoke('get-voltage-data'),
  getSystemInfo: () => ipcRenderer.invoke('get-system-info'),
  toggleFloatWindow: () => ipcRenderer.invoke('toggle-float-window'),
  closeFloatWindow: () => ipcRenderer.invoke('close-float-window'),
  setWindowOpacity: (opacity: number) => ipcRenderer.invoke('set-window-opacity', opacity),
  setAlwaysOnTop: (alwaysOnTop: boolean) => ipcRenderer.invoke('set-always-on-top', alwaysOnTop)
}

// Expose the API to the renderer process
contextBridge.exposeInMainWorld('hardwareAPI', hardwareAPI)

// Log for debugging
console.log('[Preload] Hardware API exposed to window')
