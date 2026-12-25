const { contextBridge, ipcRenderer } = require('electron');

// Báo cho thanh chung mỗi khi trang tạo thông báo; thông báo Windows vẫn hiện như cũ.
contextBridge.executeInMainWorld({
  func: (send) => {
    const report = (title, options) => {
      try { send(String(title), String(options?.body ?? '')); } catch { /* không để lỗi ở đây chặn thông báo gốc */ }
    };
    window.Notification = new Proxy(window.Notification, {
      construct(target, args, newTarget) {
        report(...args);
        return Reflect.construct(target, args, newTarget);
      },
    });
    const proto = window.ServiceWorkerRegistration?.prototype;
    if (proto?.showNotification) {
      proto.showNotification = new Proxy(proto.showNotification, {
        apply(target, self, args) {
          report(...args);
          return Reflect.apply(target, self, args);
        },
      });
    }
  },
  args: [(title, body) => ipcRenderer.send('notice', title, body)],
});
