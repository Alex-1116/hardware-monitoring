import { app, BrowserWindow, ipcMain } from 'electron';
import si from 'systeminformation';
import path from 'path';
import { fileURLToPath } from 'url';

app.commandLine.appendSwitch('no-sandbox');
app.commandLine.appendSwitch('disable-gpu-sandbox');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 400,
    height: 650,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false,
    show: true,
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
  
  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  }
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

ipcMain.handle('minimize-window', () => {
  if (mainWindow) {
    mainWindow.minimize();
  }
});

ipcMain.handle('close-window', () => {
  if (mainWindow) {
    mainWindow.close();
  }
});

ipcMain.handle('set-always-on-top', (_event, value) => {
  if (mainWindow) {
    mainWindow.setAlwaysOnTop(value, 'screen-saver');
  }
});

ipcMain.handle('get-system-info', async () => {
  try {
    const [cpu, mem, disk, temp, currentLoad, graphics, battery] = await Promise.all([
      si.cpu(),
      si.mem(),
      si.fsSize(),
      si.cpuTemperature(),
      si.currentLoad(),
      si.graphics(),
      si.battery(),
    ]);

    let diskIo = { rx: 0, wx: 0 };
    try {
      const disksIO = await si.disksIO();
      if (disksIO && disksIO.length > 0) {
        diskIo = {
          rx: disksIO[0].rx || 0,
          wx: disksIO[0].wx || 0,
        };
      }
    } catch {
      diskIo = { rx: 0, wx: 0 };
    }

    let gpuData = {
      usage: 0,
      temperature: 0,
      vramUsed: 0,
      vramTotal: 0,
    };

    try {
      if (graphics.controllers && graphics.controllers.length > 0) {
        const controller = graphics.controllers[0];
        gpuData = {
          usage: controller.utilizationGpu || 0,
          temperature: controller.temperatureGpu || 0,
          vramUsed: (controller.memoryUsed || 0) / 1024,
          vramTotal: (controller.memoryTotal || 0) / 1024,
        };
      }
    } catch {
      gpuData = { usage: 0, temperature: 0, vramUsed: 0, vramTotal: 0 };
    }

    return {
      cpu: {
        usage: parseFloat(currentLoad.currentLoad.toFixed(1)),
        temperature: temp.main || 0,
        speed: cpu.speed || 0,
        cores: cpu.cores || 1,
      },
      memory: {
        usage: parseFloat(((mem.used / mem.total) * 100).toFixed(1)),
        used: parseFloat((mem.used / 1024 / 1024 / 1024).toFixed(2)),
        total: parseFloat((mem.total / 1024 / 1024 / 1024).toFixed(2)),
      },
      disk: {
        usage: disk.length > 0 ? parseFloat(((disk[0].used / disk[0].size) * 100).toFixed(1)) : 0,
        readSpeed: parseFloat((diskIo.rx / 1024 / 1024).toFixed(2)),
        writeSpeed: parseFloat((diskIo.wx / 1024 / 1024).toFixed(2)),
      },
      gpu: gpuData,
      battery: {
        percent: battery.percent || 0,
        isCharging: battery.isCharging || false,
      },
    };
  } catch (error) {
    console.error('Error getting system info:', error);
    return null;
  }
});
