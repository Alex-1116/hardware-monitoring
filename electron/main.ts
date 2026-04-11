import { app, BrowserWindow, ipcMain, screen } from 'electron'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import * as si from 'systeminformation'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

process.env.APP_ROOT = path.join(__dirname, '..')
export const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']
export const MAIN_DIST = path.join(process.env.APP_ROOT, 'dist-electron')
export const RENDERER_DIST = path.join(process.env.APP_ROOT, 'dist')

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL
  ? path.join(process.env.APP_ROOT, 'public')
  : RENDERER_DIST

let win: BrowserWindow | null = null
let floatingWin: BrowserWindow | null = null

async function getCpuInfo() {
  try {
    const [currentLoad, cpuTemperature, cpuCurrentSpeed] = await Promise.all([
      si.currentLoad(),
      si.cpuTemperature(),
      si.cpuCurrentSpeed()
    ])
    
    return {
      usage: Math.round(currentLoad.currentLoad),
      temperature: cpuTemperature.main || 0,
      frequency: cpuCurrentSpeed.avg || 0
    }
  } catch (error) {
    console.error('Error getting CPU info:', error)
    return { usage: 0, temperature: 0, frequency: 0 }
  }
}

async function getMemoryInfo() {
  try {
    const mem = await si.mem()
    return {
      total: mem.total,
      used: mem.used,
      free: mem.free,
      usage: Math.round((mem.used / mem.total) * 100)
    }
  } catch (error) {
    console.error('Error getting memory info:', error)
    return { total: 0, used: 0, free: 0, usage: 0 }
  }
}

async function getGpuInfo() {
  try {
    const [graphics, cpuTemperature] = await Promise.all([
      si.graphics(),
      si.cpuTemperature()
    ])
    
    const gpu = graphics.controllers[0]
    return {
      usage: gpu?.utilizationGpu || 0,
      temperature: cpuTemperature?.main || 0,
      memoryUsed: gpu?.memoryUsed || 0,
      memoryTotal: gpu?.memoryTotal || 0
    }
  } catch (error) {
    console.error('Error getting GPU info:', error)
    return { usage: 0, temperature: 0, memoryUsed: 0, memoryTotal: 0 }
  }
}

async function getDiskInfo() {
  try {
    const [fsSize, disksIO] = await Promise.all([
      si.fsSize(),
      si.disksIO()
    ])
    
    const mainDisk = fsSize[0]
    const io = Array.isArray(disksIO) ? disksIO[0] : null
    
    return {
      usage: mainDisk ? Math.round((mainDisk.used / mainDisk.size) * 100) : 0,
      readSpeed: io?.rIO_sec ? io.rIO_sec / (1024 * 1024) : 0,
      writeSpeed: io?.wIO_sec ? io.wIO_sec / (1024 * 1024) : 0,
      total: mainDisk?.size || 0,
      used: mainDisk?.used || 0
    }
  } catch (error) {
    console.error('Error getting disk info:', error)
    return { usage: 0, readSpeed: 0, writeSpeed: 0, total: 0, used: 0 }
  }
}

async function getFanInfo() {
  try {
    const data = await si.system()
    return []
  } catch {
    return []
  }
}

async function getVoltageInfo() {
  try {
    const data = await si.system()
    return []
  } catch {
    return []
  }
}

async function getNetworkInfo() {
  try {
    const [networkStats, networkInterfaces, pingLatency] = await Promise.all([
      si.networkStats(),
      si.networkInterfaces(),
      si.inetLatency().catch(() => 0)
    ])

    const defaultInterface = Array.isArray(networkStats) ? networkStats[0] : networkStats
    const activeInterface = networkInterfaces.find(iface => iface.operstate === 'up' && (iface.type === 'wireless' || iface.type === 'wired'))

    return {
      uploadSpeed: defaultInterface?.tx_sec ? defaultInterface.tx_sec / (1024 * 1024) : 0,
      downloadSpeed: defaultInterface?.rx_sec ? defaultInterface.rx_sec / (1024 * 1024) : 0,
      pingLatency: typeof pingLatency === 'number' ? pingLatency : 0,
      isOnline: true,
      interfaceName: activeInterface?.iface || '未知',
      connectionType: activeInterface?.type || 'unknown'
    }
  } catch (error) {
    console.error('Error getting network info:', error)
    return {
      uploadSpeed: 0,
      downloadSpeed: 0,
      pingLatency: 0,
      isOnline: false,
      interfaceName: '未知',
      connectionType: 'unknown'
    }
  }
}

async function getAllInfo() {
  try {
    const [cpu, memory, gpu, disk, fans, voltages, network] = await Promise.all([
      getCpuInfo(),
      getMemoryInfo(),
      getGpuInfo(),
      getDiskInfo(),
      getFanInfo(),
      getVoltageInfo(),
      getNetworkInfo()
    ])
    
    return { cpu, memory, gpu, disk, fans, voltages, network }
  } catch (error) {
    console.error('Error getting all info:', error)
    return null
  }
}

function createWindow() {
  win = new BrowserWindow({
    width: 400,
    height: 600,
    minWidth: 350,
    minHeight: 500,
    icon: path.join(process.env.VITE_PUBLIC ?? '', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 15, y: 15 },
    vibrancy: 'under-window',
    visualEffectState: 'active',
    transparent: true,
    frame: process.platform === 'darwin' ? true : false,
  })

  win.webContents.on('did-finish-load', () => {
    win?.webContents.send('main-window-ready')
  })

  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL)
  } else {
    win.loadFile(path.join(RENDERER_DIST, 'index.html'))
  }
}

function createFloatingWindow() {
  if (floatingWin) {
    floatingWin.focus()
    return
  }

  floatingWin = new BrowserWindow({
    width: 200,
    height: 120,
    frame: false,
    alwaysOnTop: true,
    transparent: true,
    resizable: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
  })

  if (VITE_DEV_SERVER_URL) {
    floatingWin.loadURL(VITE_DEV_SERVER_URL + '#floating')
  } else {
    floatingWin.loadFile(path.join(RENDERER_DIST, 'index.html'), { hash: 'floating' })
  }

  floatingWin.on('closed', () => {
    floatingWin = null
  })
}

app.whenReady().then(() => {
  createWindow()
  
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

ipcMain.handle('get-cpu-info', getCpuInfo)
ipcMain.handle('get-memory-info', getMemoryInfo)
ipcMain.handle('get-gpu-info', getGpuInfo)
ipcMain.handle('get-disk-info', getDiskInfo)
ipcMain.handle('get-fan-info', getFanInfo)
ipcMain.handle('get-voltage-info', getVoltageInfo)
ipcMain.handle('get-network-info', getNetworkInfo)
ipcMain.handle('get-all-info', getAllInfo)

ipcMain.handle('toggle-floating-window', () => {
  if (floatingWin) {
    floatingWin.close()
    return false
  } else {
    createFloatingWindow()
    return true
  }
})

ipcMain.handle('set-window-opacity', (_event, opacity: number) => {
  const window = BrowserWindow.getFocusedWindow()
  if (window) {
    window.setOpacity(opacity)
  }
})

ipcMain.handle('set-always-on-top', (_event, flag: boolean) => {
  const window = BrowserWindow.getFocusedWindow()
  if (window) {
    window.setAlwaysOnTop(flag)
  }
})
