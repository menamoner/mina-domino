const { app, BrowserWindow, shell } = require('electron');
function createWindow() {
  const win = new BrowserWindow({ width: 1280, height: 760, backgroundColor: '#0b3d2e', autoHideMenuBar: true, title: 'Mina Domino' });
  win.setMenuBarVisibility(false);
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.loadFile('www/index.html');
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());