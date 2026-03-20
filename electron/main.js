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
    width: 400,
    height: 600,
    frame: true,
    transparent: false,
    alwaysOnTop: true,
    show: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.setAlwaysOnTop(true, 'screen-saver');
  mainWindow.show();
  mainWindow.webContents.openDevTools();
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
      gpu: {
        usage: 0,
        temperature: 0,
        vramUsed: 0,
        vramTotal: 0,
      },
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
