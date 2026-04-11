let electron = require("electron");
//#region electron/preload.ts
electron.contextBridge.exposeInMainWorld("electronAPI", {
	getCpuInfo: () => electron.ipcRenderer.invoke("get-cpu-info"),
	getMemoryInfo: () => electron.ipcRenderer.invoke("get-memory-info"),
	getGpuInfo: () => electron.ipcRenderer.invoke("get-gpu-info"),
	getDiskInfo: () => electron.ipcRenderer.invoke("get-disk-info"),
	getFanInfo: () => electron.ipcRenderer.invoke("get-fan-info"),
	getVoltageInfo: () => electron.ipcRenderer.invoke("get-voltage-info"),
	getNetworkInfo: () => electron.ipcRenderer.invoke("get-network-info"),
	getAllInfo: () => electron.ipcRenderer.invoke("get-all-info"),
	toggleFloatingWindow: () => electron.ipcRenderer.invoke("toggle-floating-window"),
	setWindowOpacity: (opacity) => electron.ipcRenderer.invoke("set-window-opacity", opacity),
	setAlwaysOnTop: (flag) => electron.ipcRenderer.invoke("set-always-on-top", flag),
	onMainWindowReady: (callback) => {
		electron.ipcRenderer.on("main-window-ready", callback);
		return () => electron.ipcRenderer.removeListener("main-window-ready", callback);
	}
});
//#endregion
