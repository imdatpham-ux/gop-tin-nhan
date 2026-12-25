const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('gop', {
  apps: () => ipcRenderer.invoke('apps'),
  show: (id) => ipcRenderer.send('show', id),
  onNotices: (callback) => ipcRenderer.on('notices', (_event, notices) => callback(notices)),
  reload: () => ipcRenderer.send('reload'),
});
