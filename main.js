// main.js
const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow;
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    resizable: true,
    movable: true,
    maxWidth: 1920,
    maxHeight: 1080,
    fullscreenable: true,
    // transparent: true,
    // frame: false,
    autoHideMenuBar: true,
    minimizable: true,
    maximizable: true,
    closable: true,
    minWidth: 400,
    minHeight: 300,
    webPreferences: {
      nodeIntegration: true,
    },
  });



  mainWindow.loadURL(`file://${path.join(__dirname, 'index.html')}`);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.on('ready', createWindow);


app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});



