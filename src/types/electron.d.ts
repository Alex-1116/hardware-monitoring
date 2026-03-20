import type { HardwareAPI } from '../../electron/preload'

declare global {
  interface Window {
    hardwareAPI: HardwareAPI
  }
}

export {}
