import { app, BrowserWindow, ipcMain } from 'electron';
import si from 'systeminformation';
import path from 'path';
import { fileURLToPath } from 'url';

app.commandLine.appendSwitch('no-sandbox');
app.commandLine.appendSwitch('disable-gpu-sandbox');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 380,
    height: 600,
    frame: true,
    transparent: false,
    alwaysOnTop: true,
    show: true,
    resizable: true,
    minimizable: true,
    maximizable: false,
    fullscreenable: false,
    skipTaskbar: false,
    title: 'Hardware Monitor',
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
  
  // Only open devtools in development
  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  }

  // Handle window visibility changes
  mainWindow.on('minimize', () => {
    mainWindow.setAlwaysOnTop(false);
  });

  mainWindow.on('restore', () => {
    mainWindow.setAlwaysOnTop(true, 'screen-saver');
  });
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
    const [cpu, mem, disk, temp, currentLoad, graphics, battery, network] = await Promise.all([
      si.cpu(),
      si.mem(),
      si.fsSize(),
      si.cpuTemperature(),
      si.currentLoad(),
      si.graphics(),
      si.battery(),
      si.networkStats(),
    ]);

    // Try to get GPU info
    let gpuInfo = {
      usage: 0,
      temperature: 0,
      vramUsed: 0,
      vramTotal: 0,
    };

    if (graphics && graphics.controllers && graphics.controllers.length > 0) {
      const gpu = graphics.controllers[0];
      gpuInfo = {
        usage: gpu.utilizationGpu || 0,
        temperature: gpu.temperatureGpu || 0,
        vramUsed: gpu.memoryUsed ? parseFloat((gpu.memoryUsed / 1024).toFixed(2)) : 0,
        vramTotal: gpu.memoryTotal ? parseFloat((gpu.memoryTotal / 1024).toFixed(2)) : 0,
      };
    }

    return {
      cpu: {
        usage: parseFloat(currentLoad.currentLoad.toFixed(1)),
        temperature: temp.main || 0,
        speed: cpu.speed,
        cores: cpu.cores,
      },
      memory: {
        usage: parseFloat(((mem.used / mem.total) * 100).toFixed(1)),
        used: parseFloat((mem.used / 1024 / 1024 / 1024).toFixed(2)),
        total: parseFloat((mem.total / 1024 / 1024 / 1024).toFixed(2)),
      },
      disk: {
        usage: disk.length > 0 ? parseFloat(((disk[0].used / disk[0].size) * 100).toFixed(1)) : 0,
        readSpeed: network.length > 0 ? parseFloat((network[0].rx_bytes / 1024 / 1024).toFixed(2)) : 0,
        writeSpeed: network.length > 0 ? parseFloat((network[0].tx_bytes / 1024 / 1024).toFixed(2)) : 0,
      },
      gpu: gpuInfo,
      battery: {
        percent: battery.percent,
        isCharging: battery.isCharging,
      },
    };
  } catch (error) {
    console.error('Error getting system info:', error);
    return null;
  }
});

// Handle always on top toggle
ipcMain.handle('toggle-always-on-top', async (_, isAlwaysOnTop) => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) {
    win.setAlwaysOnTop(isAlwaysOnTop, 'screen-saver');
    return win.isAlwaysOnTop();
  }
  return false;
});

// Handle minimize
ipcMain.handle('minimize-window', async () => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) {
    win.minimize();
  }
});

// Handle close
ipcMain.handle('close-window', async () => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) {
    win.close();
  }
});
