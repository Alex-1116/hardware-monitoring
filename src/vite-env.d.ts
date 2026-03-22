/// <reference types="vite/client" />

declare global {
  interface Window {
    electronAPI?: {
      getSystemInfo: () => Promise<any>;
      toggleAlwaysOnTop: (isAlwaysOnTop: boolean) => Promise<boolean>;
      minimizeWindow: () => Promise<void>;
      closeWindow: () => Promise<void>;
    };
  }
}

export {};
