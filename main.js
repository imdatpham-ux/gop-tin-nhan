const { app, BrowserWindow, WebContentsView, ipcMain, session, shell } = require('electron');
const path = require('node:path');
const apps = require('./apps');
const { isInternal, isWeb } = require('./links');

const SIDEBAR = 120;
const PERMISSIONS = ['notifications', 'media', 'fullscreen', 'clipboard-sanitized-write'];
const views = new Map();
let win;
let current;

function layout() {
  if (!current) return;
  const [width, height] = win.getContentSize();
  current.setBounds({ x: SIDEBAR, y: 0, width: Math.max(0, width - SIDEBAR), height });
}

function createView(item) {
  const partition = `persist:${item.id}`;
  const ses = session.fromPartition(partition);
  // WhatsApp từ chối trình duyệt có chữ Electron trong user agent.
  ses.setUserAgent(ses.getUserAgent().replace(/ (Electron|gop-tin-nhan)\/\S+/g, ''));
  const allowed = (permission, url) => PERMISSIONS.includes(permission) && isInternal(url, item.hosts);
  ses.setPermissionRequestHandler((_wc, permission, done, details) => done(allowed(permission, details.requestingUrl)));
  ses.setPermissionCheckHandler((_wc, permission, origin) => allowed(permission, origin));

  const view = new WebContentsView({ webPreferences: { partition } });
  view.webContents.setWindowOpenHandler(({ url }) => {
    if (isInternal(url, item.hosts)) return { action: 'allow' };
    if (isWeb(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  view.webContents.loadURL(item.url).catch((err) => console.error(`${item.name}: ${err.message}`));
  win.contentView.addChildView(view);
  views.set(item.id, view);
  return view;
}

function show(id) {
  const item = apps.find((a) => a.id === id);
  if (!item) return;
  const next = views.get(id) ?? createView(item);
  if (current && current !== next) current.setVisible(false);
  current = next;
  current.setVisible(true);
  layout();
  current.webContents.focus();
}

// Hai bản chạy cùng lúc sẽ tranh nhau dữ liệu đăng nhập.
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win?.isMinimized()) win.restore();
    win?.focus();
  });
  app.on('window-all-closed', () => app.quit());

  app.whenReady().then(() => {
    app.setAppUserModelId('gop-tin-nhan');
    ipcMain.handle('apps', () => apps.map(({ id, name }) => ({ id, name })));
    ipcMain.on('show', (_event, id) => show(id));
    ipcMain.on('reload', () => current?.webContents.reload());

    win = new BrowserWindow({
      width: 1200,
      height: 800,
      minWidth: 600,
      minHeight: 400,
      autoHideMenuBar: true,
      webPreferences: { preload: path.join(__dirname, 'preload.js') },
    });
    win.on('resize', layout);
    // Đóng cửa sổ không tự hủy các view con.
    win.on('closed', () => app.quit());
    win.loadFile('index.html');
  });
}
