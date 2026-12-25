// Thêm hoặc bớt ứng dụng tại đây. `id` giữ phiên đăng nhập, đổi `id` là phải đăng nhập lại.
// `hosts`: tên miền được mở cửa sổ con và xin quyền; liên kết khác mở bằng trình duyệt mặc định.
module.exports = [
  { id: 'zalo', name: 'Zalo', url: 'https://chat.zalo.me/', hosts: ['zalo.me'] },
  { id: 'messenger', name: 'Messenger', url: 'https://www.messenger.com/', hosts: ['messenger.com', 'facebook.com'] },
  { id: 'telegram', name: 'Telegram', url: 'https://web.telegram.org/a/', hosts: ['telegram.org'] },
  { id: 'whatsapp', name: 'WhatsApp', url: 'https://web.whatsapp.com/', hosts: ['whatsapp.com'] },
  { id: 'lark', name: 'Lark', url: 'https://www.larksuite.com/messenger/', hosts: ['larksuite.com'] },
];
