let electron = require("electron");
//#region electron/preload.ts
electron.contextBridge.exposeInMainWorld("hardwareAPI", {
	getCpuData: () => electron.ipcRenderer.invoke("get-cpu-data"),
	getMemoryData: () => electron.ipcRenderer.invoke("get-memory-data"),
	getGpuData: () => electron.ipcRenderer.invoke("get-gpu-data"),
	getDiskData: () => electron.ipcRenderer.invoke("get-disk-data"),
	getFansData: () => electron.ipcRenderer.invoke("get-fans-data"),
	getVoltageData: () => electron.ipcRenderer.invoke("get-voltage-data"),
	getSystemInfo: () => electron.ipcRenderer.invoke("get-system-info"),
	toggleFloatWindow: () => electron.ipcRenderer.invoke("toggle-float-window"),
	closeFloatWindow: () => electron.ipcRenderer.invoke("close-float-window"),
	setWindowOpacity: (opacity) => electron.ipcRenderer.invoke("set-window-opacity", opacity),
	setAlwaysOnTop: (alwaysOnTop) => electron.ipcRenderer.invoke("set-always-on-top", alwaysOnTop)
});
console.log("[Preload] Hardware API exposed to window");
//#endregion

//# sourceMappingURL=preload.js.map