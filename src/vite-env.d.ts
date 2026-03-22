/// <reference types="vite/client" />

interface Window {
  electronAPI: {
    getSystemInfo: () => Promise<any>;
  };
}
