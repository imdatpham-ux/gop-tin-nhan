const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('gop', {
  apps: () => ipcRenderer.invoke('apps'),
  show: (id) => ipcRenderer.send('show', id),
  reload: () => ipcRenderer.send('reload'),
});
