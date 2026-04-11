import type { CpuInfo, MemoryInfo, GpuInfo, DiskInfo, FanInfo, VoltageInfo, NetworkInfo, AllHardwareInfo } from './types'

declare global {
  interface Window {
    electronAPI: {
      getCpuInfo: () => Promise<CpuInfo>
      getMemoryInfo: () => Promise<MemoryInfo>
      getGpuInfo: () => Promise<GpuInfo>
      getDiskInfo: () => Promise<DiskInfo>
      getFanInfo: () => Promise<FanInfo[]>
      getVoltageInfo: () => Promise<VoltageInfo[]>
      getNetworkInfo: () => Promise<NetworkInfo>
      getAllInfo: () => Promise<AllHardwareInfo>
      toggleFloatingWindow: () => Promise<boolean>
      setWindowOpacity: (opacity: number) => Promise<void>
      setAlwaysOnTop: (flag: boolean) => Promise<void>
      onMainWindowReady: (callback: () => void) => () => void
    }
  }
}

export {}
