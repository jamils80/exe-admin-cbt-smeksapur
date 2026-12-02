const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 960,
    minHeight: 650,
    title: 'Admin Exam Online - SMKN 1 Purwoasri',
    icon: path.join(__dirname, 'icon.ico'),
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadURL('https://jamils80.github.io/cbt-smeksapur/admin.html');

  // Buka tautan eksternal di browser default, namun izinkan halaman dalam domain CBT
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (!url.startsWith('https://jamils80.github.io/cbt-smeksapur')) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
