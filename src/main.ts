import { app, BrowserWindow, Menu, MenuItemConstructorOptions } from 'electron';
import * as path from 'path';

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 700,
    title: 'Sudoku',
    icon: path.join(__dirname, '../public/assets/icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  const menuTemplate: MenuItemConstructorOptions[] = [
    // APP MENU (macOS style)
    {
      label: 'Sudoku',
      submenu: [
        { role: 'about' },
        { type: 'separator' },
        { label: 'GitHub', click: () => require('electron').shell.openExternal('https://github.com/mln2j/sudoku') },
        { type: 'separator' },
        { role: 'hide' },           // Sakrij Sudoku
        { role: 'hideOthers' },     // Sakrij Ostalo
        { role: 'unhide' },         // Sakrij Sve (actually "Show All")
        { type: 'separator' },
        { role: 'quit' }
      ]
    },
    {
      label: 'Igra',
      submenu: [
        { label: 'Nova igra', click: () => win.webContents.send('nova-igra') },
        { label: 'Otvori igru', click: () => win.webContents.send('otvori-igru') },
        { label: 'Spremi igru', click: () => win.webContents.send('spremi-igru') },
        { type: 'separator' },
        { label: 'Veličina grida', click: () => win.webContents.send('set-size') },
        { label: 'Resetiraj', click: () => win.webContents.send('reset-game') }
      ]
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo', label: 'Undo' },
        { role: 'redo', label: 'Redo' },
        { type: 'separator' },
        { role: 'cut', label: 'Cut' },
        { role: 'copy', label: 'Copy' },
        { role: 'paste', label: 'Paste' },
        { role: 'selectAll', label: 'Select All' }
      ]
    }
  ];


  const menu = Menu.buildFromTemplate(menuTemplate);
  Menu.setApplicationMenu(menu);

  win.loadFile(path.join(__dirname, '../public/index.html'));
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
