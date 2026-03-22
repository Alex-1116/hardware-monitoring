import { app, BrowserWindow, ipcMain } from 'electron';
import * as si from 'systeminformation';
import path from 'path';
import { fileURLToPath } from 'url';

app.commandLine.appendSwitch('no-sandbox');
app.commandLine.appendSwitch('disable-gpu-sandbox');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 400,
    height: 600,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    show: true,
    resizable: true,
    minimizable: false,
    maximizable: false,
    skipTaskbar: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false,
      preload: path.join(__dirname, 'preload.cjs'),
    },
  });

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.setAlwaysOnTop(true, 'screen-saver');
  mainWindow.show();

  // 开发模式下打开开发者工具
  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.webContents.openDevTools();
  }

  return mainWindow;
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.handle('get-system-info', async () => {
  try {
    const [cpu, mem, disk, temp, currentLoad, graphics, battery, network, processes] = await Promise.all([
      si.cpu(),
      si.mem(),
      si.fsSize(),
      si.cpuTemperature(),
      si.currentLoad(),
      si.graphics(),
      si.battery(),
      si.networkStats(),
      si.processes(),
    ]);

    // 获取真实的GPU信息
    let gpuInfo = {
      usage: 0,
      temperature: 0,
      vramUsed: 0,
      vramTotal: 0,
    };

    // 尝试从 graphics 获取 GPU 信息
    if (graphics && graphics.controllers && graphics.controllers.length > 0) {
      const gpu = graphics.controllers[0];
      gpuInfo = {
        usage: gpu.utilizationGpu || 0,
        temperature: gpu.temperatureGpu || 0,
        vramUsed: gpu.memoryUsed ? parseFloat((gpu.memoryUsed / 1024).toFixed(2)) : 0,
        vramTotal: gpu.memoryTotal ? parseFloat((gpu.memoryTotal / 1024).toFixed(2)) : 0,
      };
    }

    // 计算磁盘读写速度 (MB/s)
    let readSpeed = 0;
    let writeSpeed = 0;
    if (disk && disk.length > 0) {
      // 使用第一个磁盘的信息
      const mainDisk = disk[0];
      readSpeed = mainDisk.ms ? parseFloat((mainDisk.ms / 100).toFixed(2)) : 0;
    }

    return {
      cpu: {
        usage: parseFloat((currentLoad.currentLoad || 0).toFixed(1)),
        temperature: temp.main || 0,
        speed: cpu.speed || 0,
        cores: cpu.cores || 0,
      },
      memory: {
        usage: parseFloat(((mem.used / mem.total) * 100).toFixed(1)),
        used: parseFloat((mem.used / 1024 / 1024 / 1024).toFixed(2)),
        total: parseFloat((mem.total / 1024 / 1024 / 1024).toFixed(2)),
      },
      disk: {
        usage: disk.length > 0 ? parseFloat(((disk[0].used / disk[0].size) * 100).toFixed(1)) : 0,
        readSpeed: readSpeed,
        writeSpeed: writeSpeed,
      },
      gpu: gpuInfo,
      battery: {
        percent: battery.percent || 0,
        isCharging: battery.isCharging || false,
      },
      processes: {
        running: processes.running || 0,
        blocked: processes.blocked || 0,
        sleeping: processes.sleeping || 0,
      },
    };
  } catch (error) {
    console.error('Error getting system info:', error);
    // 返回默认数据而不是 null，避免 UI 崩溃
    return {
      cpu: { usage: 0, temperature: 0, speed: 0, cores: 0 },
      memory: { usage: 0, used: 0, total: 0 },
      disk: { usage: 0, readSpeed: 0, writeSpeed: 0 },
      gpu: { usage: 0, temperature: 0, vramUsed: 0, vramTotal: 0 },
      battery: { percent: 0, isCharging: false },
      processes: { running: 0, blocked: 0, sleeping: 0 },
    };
  }
});
