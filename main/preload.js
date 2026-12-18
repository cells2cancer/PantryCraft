'use strict';
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('pc', {
  call: async (name, ...args) => { const r = await ipcRenderer.invoke('pc', name, ...args); if (r.error) throw new Error(r.error); return r.ok; },
  on: fn => { ipcRenderer.on('pc', (_e, ch, d) => fn(ch, d)); },
});
