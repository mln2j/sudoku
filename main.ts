import { app, BrowserWindow, Menu, MenuItemConstructorOptions } from 'electron';
import * as path from 'path';

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false, // za jednostavan ipc
      preload: path.join(__dirname, 'preload.js')
    }
  });

  const menuTemplate: MenuItemConstructorOptions[] = [
  {
    label: 'Electron',
    submenu: [
      {
        label: 'O aplikaciji',
        click: () => win.webContents.send('about-app')
      },
      {
        label: 'O Electronu',
        click: () => {
          require('electron').shell.openExternal('https://electronjs.org');
        }
      }
    ]
  },
  {
    label: 'Igra',
    submenu: [
      {
        label: 'Nova igra',
        click: () => {
            const newWin = new BrowserWindow({ width: 400, height: 300 });
            newWin.loadFile('new-game.html');
        }

      },
      {
        label: 'Otvori igru',
        click: () => win.webContents.send('otvori-igru')
      },
      {
        label: 'Spremi igru',
        click: () => win.webContents.send('spremi-igru')
      },
      {
        label: 'Veličina grida...',
        click: () => win.webContents.send('set-size')
      },
      {
        label: 'Razina težine',
        submenu: [
          {
            label: 'Lako',
            click: () => win.webContents.send('set-difficulty', 'easy')
          },
          {
            label: 'Srednje',
            click: () => win.webContents.send('set-difficulty', 'medium')
          },
          {
            label: 'Teško',
            click: () => win.webContents.send('set-difficulty', 'hard')
          }
        ]
      },
      { type: 'separator' },
      { label: 'Reset', click: () => win.webContents.send('reset-game') },
      { type: 'separator' },
      { role: 'quit' }
    ]
  },
  {
    label: 'Sudoku',
    submenu: [
      {
        label: 'Provjeri rješenje',
        click: () => win.webContents.send('provjeri-rjesenje')
      },
      {
        label: 'Pokaži rješenje',
        click: () => win.webContents.send('pokazi-rjesenje')
      },
      {
        label: 'Statistika',
        click: () => win.webContents.send('statistika')
      }
    ]
  },
  {
    label: 'Prozor',
    submenu: [
      { role: 'minimize' },
      { role: 'zoom' },
      { role: 'togglefullscreen' },
      { role: 'close' }
    ]
  },
  {
    label: 'Pomoć',
    submenu: [
      {
        label: 'Kako igrati',
        click: () => win.webContents.send('help-game')
      },
      {
        label: 'Kontakt/GitHub',
        click: () => require('electron').shell.openExternal('https://github.com/mln2j')
      },
      { role: 'about' }
    ]
  },
  {
    label: 'Edit',
    submenu: [
      { role: 'undo' },
      { role: 'redo' },
      { type: 'separator' },
      { role: 'cut' },
      { role: 'copy' },
      { role: 'paste' },
      { role: 'selectAll' }
    ]
  },
  {
    label: 'Debug',
    submenu: [
      {
        label: 'Reload',
        click: () => win.reload()
      },
      {
        label: 'DevTools',
        click: () => win.webContents.openDevTools()
      }
    ]
  }
];


  const menu = Menu.buildFromTemplate(menuTemplate);
  Menu.setApplicationMenu(menu);

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
