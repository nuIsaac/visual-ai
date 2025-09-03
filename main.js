const { app, BrowserWindow, globalShortcut, Tray, Menu, nativeImage } = require('electron');
const path = require('path');

let win;
let tray;

function createWindow() {
  win = new BrowserWindow({
    width: 420,
    height: 560,
    show: true,                 
    resizable: false,
    title: "Visual AI",
    webPreferences: {
      contextIsolation: true
    }
  });

  win.loadFile('index.html');

  // hide instead of fully closing, so it can live in tray
  win.on('close', (e) => {
    if (!app.isQuiting) {
      e.preventDefault();
      win.hide();
    }
  });
}

function registerHotkeys() {
  // Toggle window with Shift+Space
  const ok = globalShortcut.register('Shift+Space', () => {
    if (!win) return;
    if (win.isVisible()) {
      win.hide();
    } else {
      win.show();
      win.focus();
    }
  });
  if (!ok) console.log('Hotkey registration failed');
}

function createTray() {
  // placeholder tray icon (empty image). we’ll add a real icon later.
  const icon = nativeImage.createEmpty();
  tray = new Tray(icon);
  const menu = Menu.buildFromTemplate([
    { label: 'Show Visual AI', click: () => win.show() },
    { type: 'separator' },
    { label: 'Quit', click: () => { app.isQuiting = true; app.quit(); } }
  ]);
  tray.setToolTip('Visual AI');
  tray.setContextMenu(menu);
}

app.whenReady().then(() => {
  createWindow();
  createTray();
  registerHotkeys();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});
