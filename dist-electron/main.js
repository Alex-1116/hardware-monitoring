import { BrowserWindow as e, app as t, ipcMain as n } from "electron";
import { fileURLToPath as r } from "node:url";
import i from "node:path";
import * as a from "systeminformation";
//#region electron/main.ts
var o = i.dirname(r(import.meta.url));
process.env.APP_ROOT = i.join(o, "..");
var s = process.env.VITE_DEV_SERVER_URL, c = i.join(process.env.APP_ROOT, "dist-electron"), l = i.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = s ? i.join(process.env.APP_ROOT, "public") : l;
var u = null, d = null;
async function f() {
	try {
		let [e, t, n] = await Promise.all([
			a.currentLoad(),
			a.cpuTemperature(),
			a.cpuCurrentSpeed()
		]);
		return {
			usage: Math.round(e.currentLoad),
			temperature: t.main || 0,
			frequency: n.avg || 0
		};
	} catch (e) {
		return console.error("Error getting CPU info:", e), {
			usage: 0,
			temperature: 0,
			frequency: 0
		};
	}
}
async function p() {
	try {
		let e = await a.mem();
		return {
			total: e.total,
			used: e.used,
			free: e.free,
			usage: Math.round(e.used / e.total * 100)
		};
	} catch (e) {
		return console.error("Error getting memory info:", e), {
			total: 0,
			used: 0,
			free: 0,
			usage: 0
		};
	}
}
async function m() {
	try {
		let [e, t] = await Promise.all([a.graphics(), a.cpuTemperature()]), n = e.controllers[0];
		return {
			usage: n?.utilizationGpu || 0,
			temperature: t?.main || 0,
			memoryUsed: n?.memoryUsed || 0,
			memoryTotal: n?.memoryTotal || 0
		};
	} catch (e) {
		return console.error("Error getting GPU info:", e), {
			usage: 0,
			temperature: 0,
			memoryUsed: 0,
			memoryTotal: 0
		};
	}
}
async function h() {
	try {
		let [e, t] = await Promise.all([a.fsSize(), a.disksIO()]), n = e[0], r = Array.isArray(t) ? t[0] : null;
		return {
			usage: n ? Math.round(n.used / n.size * 100) : 0,
			readSpeed: r?.rIO_sec ? r.rIO_sec / (1024 * 1024) : 0,
			writeSpeed: r?.wIO_sec ? r.wIO_sec / (1024 * 1024) : 0,
			total: n?.size || 0,
			used: n?.used || 0
		};
	} catch (e) {
		return console.error("Error getting disk info:", e), {
			usage: 0,
			readSpeed: 0,
			writeSpeed: 0,
			total: 0,
			used: 0
		};
	}
}
async function g() {
	try {
		return await a.system(), [];
	} catch {
		return [];
	}
}
async function _() {
	try {
		return await a.system(), [];
	} catch {
		return [];
	}
}
var v = null;
async function y() {
	try {
		let [e, t] = await Promise.all([a.networkStats(), a.inetLatency()]), n = e.find((e) => e.iface !== "lo") || e[0], r = 0, i = 0;
		if (n && v) {
			let e = (Date.now() - v.timestamp) / 1e3;
			if (e > 0) {
				let t = n.rx_bytes - v.rx_bytes, a = n.tx_bytes - v.tx_bytes;
				i = Math.max(0, t / e / (1024 * 1024)), r = Math.max(0, a / e / (1024 * 1024));
			}
		}
		return n && (v = {
			rx_bytes: n.rx_bytes,
			tx_bytes: n.tx_bytes,
			timestamp: Date.now()
		}), {
			uploadSpeed: r,
			downloadSpeed: i,
			latency: t || 0,
			isOnline: !0,
			interfaceName: n?.iface || "unknown"
		};
	} catch (e) {
		return console.error("Error getting network info:", e), {
			uploadSpeed: 0,
			downloadSpeed: 0,
			latency: 0,
			isOnline: !1,
			interfaceName: "unknown"
		};
	}
}
async function b() {
	try {
		let [e, t, n, r, i, a, o] = await Promise.all([
			f(),
			p(),
			m(),
			h(),
			g(),
			_(),
			y()
		]);
		return {
			cpu: e,
			memory: t,
			gpu: n,
			disk: r,
			fans: i,
			voltages: a,
			network: o
		};
	} catch (e) {
		return console.error("Error getting all info:", e), null;
	}
}
function x() {
	u = new e({
		width: 400,
		height: 600,
		minWidth: 350,
		minHeight: 500,
		icon: i.join(process.env.VITE_PUBLIC ?? "", "icon.png"),
		webPreferences: {
			preload: i.join(o, "preload.js"),
			nodeIntegration: !1,
			contextIsolation: !0
		},
		titleBarStyle: "hiddenInset",
		trafficLightPosition: {
			x: 15,
			y: 15
		},
		vibrancy: "under-window",
		visualEffectState: "active",
		transparent: !0,
		frame: process.platform === "darwin"
	}), u.webContents.on("did-finish-load", () => {
		u?.webContents.send("main-window-ready");
	}), s ? u.loadURL(s) : u.loadFile(i.join(l, "index.html"));
}
function S() {
	if (d) {
		d.focus();
		return;
	}
	d = new e({
		width: 200,
		height: 120,
		frame: !1,
		alwaysOnTop: !0,
		transparent: !0,
		resizable: !1,
		webPreferences: {
			preload: i.join(o, "preload.js"),
			nodeIntegration: !1,
			contextIsolation: !0
		}
	}), s ? d.loadURL(s + "#floating") : d.loadFile(i.join(l, "index.html"), { hash: "floating" }), d.on("closed", () => {
		d = null;
	});
}
t.whenReady().then(() => {
	x(), t.on("activate", () => {
		e.getAllWindows().length === 0 && x();
	});
}), t.on("window-all-closed", () => {
	process.platform !== "darwin" && t.quit();
}), n.handle("get-cpu-info", f), n.handle("get-memory-info", p), n.handle("get-gpu-info", m), n.handle("get-disk-info", h), n.handle("get-fan-info", g), n.handle("get-voltage-info", _), n.handle("get-network-info", y), n.handle("get-all-info", b), n.handle("toggle-floating-window", () => d ? (d.close(), !1) : (S(), !0)), n.handle("set-window-opacity", (t, n) => {
	let r = e.getFocusedWindow();
	r && r.setOpacity(n);
}), n.handle("set-always-on-top", (t, n) => {
	let r = e.getFocusedWindow();
	r && r.setAlwaysOnTop(n);
});
//#endregion
export { c as MAIN_DIST, l as RENDERER_DIST, s as VITE_DEV_SERVER_URL };
