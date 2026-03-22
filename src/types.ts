export interface SystemInfo {
  cpu: {
    usage: number;
    temperature: number;
    speed: number;
    cores: number;
  };
  memory: {
    usage: number;
    used: number;
    total: number;
  };
  disk: {
    usage: number;
    readSpeed: number;
    writeSpeed: number;
  };
  gpu: {
    usage: number;
    temperature: number;
    vramUsed: number;
    vramTotal: number;
  };
  battery: {
    percent: number;
    isCharging: boolean;
  };
}

export interface Settings {
  refreshInterval: number;
  darkMode: boolean;
  transparency: number;
  displayStyle: 'progress' | 'number' | 'chart';
  cpuThreshold: number;
  gpuThreshold: number;
  memoryThreshold: number;
  temperatureUnit: 'C' | 'F';
  storageUnit: 'GB' | 'MB';
  isExpanded: boolean;
}

export interface CpuData {
  usage: number;
  temperature: number;
  speed: number;
  cores: number;
}

export interface MemoryData {
  usage: number;
  used: number;
  total: number;
}

export interface DiskData {
  usage: number;
  readSpeed: number;
  writeSpeed: number;
}

export interface GpuData {
  usage: number;
  temperature: number;
  vramUsed: number;
  vramTotal: number;
}

export interface CpuMonitorProps {
  data?: CpuData;
  settings: Settings;
}

export interface MemoryMonitorProps {
  data?: MemoryData;
  settings: Settings;
}

export interface DiskMonitorProps {
  data?: DiskData;
  settings: Settings;
}

export interface GpuMonitorProps {
  data?: GpuData;
  settings: Settings;
}

export type SetSettingsAction = 
  | Settings
  | ((prev: Settings) => Settings);

export interface SettingsPanelProps {
  settings: Settings;
  setSettings: (action: SetSettingsAction) => void;
  onClose: () => void;
}

export interface AlertPanelProps {
  alerts: string[];
  onClose: () => void;
}
