import { BrowserWindow, app, ipcMain, screen } from "electron";
import path from "path";
import { fileURLToPath } from "url";
import si from "systeminformation";
//#region electron/main.ts
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var mainWindow = null;
var floatWindow = null;
var createMainWindow = () => {
	mainWindow = new BrowserWindow({
		width: 900,
		height: 700,
		minWidth: 600,
		minHeight: 500,
		webPreferences: {
			preload: path.join(__dirname, "preload.js"),
			contextIsolation: true,
			nodeIntegration: false
		},
		titleBarStyle: "hiddenInset",
		show: false
	});
	if (process.env.VITE_DEV_SERVER_URL) {
		mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
		mainWindow.webContents.openDevTools();
	} else mainWindow.loadFile(path.join(__dirname, "../dist/index.html"));
	mainWindow.once("ready-to-show", () => {
		mainWindow?.show();
	});
	mainWindow.on("closed", () => {
		mainWindow = null;
	});
};
var createFloatWindow = () => {
	if (floatWindow) {
		floatWindow.show();
		return;
	}
	const { width, height } = screen.getPrimaryDisplay().workAreaSize;
	floatWindow = new BrowserWindow({
		width: 320,
		height: 200,
		x: width - 340,
		y: 20,
		frame: false,
		alwaysOnTop: true,
		skipTaskbar: true,
		resizable: true,
		transparent: true,
		opacity: .9,
		webPreferences: {
			preload: path.join(__dirname, "preload.js"),
			contextIsolation: true,
			nodeIntegration: false
		}
	});
	if (process.env.VITE_DEV_SERVER_URL) floatWindow.loadURL(`${process.env.VITE_DEV_SERVER_URL}#/float`);
	else floatWindow.loadFile(path.join(__dirname, "../dist/index.html"), { hash: "#/float" });
	floatWindow.on("closed", () => {
		floatWindow = null;
	});
};
ipcMain.handle("get-cpu-data", async () => {
	try {
		const [cpu, cpuTemp, cpuSpeed] = await Promise.all([
			si.currentLoad(),
			si.cpuTemperature(),
			si.cpuCurrentSpeed()
		]);
		return {
			usage: cpu.currentLoad,
			temperature: cpuTemp.main || 0,
			frequency: cpuSpeed.avg || 0,
			cores: cpu.cpus.map((c, i) => ({
				id: i,
				usage: c.load
			}))
		};
	} catch (error) {
		console.error("Error getting CPU data:", error);
		return null;
	}
});
ipcMain.handle("get-memory-data", async () => {
	try {
		const mem = await si.mem();
		return {
			total: mem.total,
			used: mem.used,
			free: mem.free,
			usage: mem.used / mem.total * 100
		};
	} catch (error) {
		console.error("Error getting memory data:", error);
		return null;
	}
});
ipcMain.handle("get-gpu-data", async () => {
	try {
		return (await si.graphics()).controllers.map((gpu) => ({
			name: gpu.name,
			usage: gpu.utilizationGpu || 0,
			temperature: gpu.temperatureGpu || 0,
			memoryTotal: gpu.memoryTotal || 0,
			memoryUsed: gpu.memoryUsed || 0,
			memoryFree: gpu.memoryFree || 0
		}));
	} catch (error) {
		console.error("Error getting GPU data:", error);
		return [];
	}
});
ipcMain.handle("get-disk-data", async () => {
	try {
		const [fsSize, fsStats] = await Promise.all([si.fsSize(), si.disksIO()]);
		return fsSize.map((disk) => ({
			name: disk.fs,
			type: disk.type,
			total: disk.size,
			used: disk.used,
			free: disk.available,
			usage: disk.use,
			readSpeed: fsStats?.rIO || 0,
			writeSpeed: fsStats?.wIO || 0
		}));
	} catch (error) {
		console.error("Error getting disk data:", error);
		return [];
	}
});
ipcMain.handle("get-fans-data", async () => {
	try {
		await si.baseboard();
		return [{
			name: "System Fan",
			rpm: 0
		}];
	} catch (error) {
		console.error("Error getting fans data:", error);
		return [];
	}
});
ipcMain.handle("get-voltage-data", async () => {
	try {
		return await si.cpuTemperature();
	} catch (error) {
		console.error("Error getting voltage data:", error);
		return null;
	}
});
ipcMain.handle("get-system-info", async () => {
	try {
		const [cpu, osInfo] = await Promise.all([si.cpu(), si.osInfo()]);
		return {
			cpu: {
				manufacturer: cpu.manufacturer,
				brand: cpu.brand,
				speed: cpu.speed,
				cores: cpu.cores,
				physicalCores: cpu.physicalCores
			},
			os: {
				platform: osInfo.platform,
				distro: osInfo.distro,
				release: osInfo.release,
				arch: osInfo.arch
			}
		};
	} catch (error) {
		console.error("Error getting system info:", error);
		return null;
	}
});
ipcMain.handle("toggle-float-window", () => {
	if (floatWindow?.isVisible()) floatWindow.hide();
	else createFloatWindow();
});
ipcMain.handle("close-float-window", () => {
	floatWindow?.close();
});
ipcMain.handle("set-window-opacity", (_, opacity) => {
	if (floatWindow) floatWindow.setOpacity(opacity);
});
ipcMain.handle("set-always-on-top", (_, alwaysOnTop) => {
	if (floatWindow) floatWindow.setAlwaysOnTop(alwaysOnTop);
});
app.whenReady().then(() => {
	createMainWindow();
	app.on("activate", () => {
		if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
	});
});
app.on("window-all-closed", () => {
	if (process.platform !== "darwin") app.quit();
});
//#endregion

//# sourceMappingURL=main.js.map