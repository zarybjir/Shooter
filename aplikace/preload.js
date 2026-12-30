// Hra podle window.aplikace pozná, že běží v aplikaci: má tlačítko Quit a nepovažuje dotykový displej za telefon.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('aplikace', { konec: () => ipcRenderer.send('konec') });
