/// <reference types="vite/client" />

interface ElectronAPI {
  getSystemInfo: () => Promise<import('./types').SystemInfo | null>;
  minimizeWindow: () => Promise<void>;
  closeWindow: () => Promise<void>;
  setAlwaysOnTop: (value: boolean) => Promise<void>;
}

interface Window {
  electronAPI?: ElectronAPI;
}
