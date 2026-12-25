# Gộp tin nhắn

Mở Zalo, Messenger, Telegram, WhatsApp và Lark trong một cửa sổ Windows.

## Chạy

Cần [Node.js](https://nodejs.org) 22.12 trở lên.

```
git clone https://github.com/imdatpham-ux/gop-tin-nhan.git
cd gop-tin-nhan
npm install
npm start
```

Bấm tên ứng dụng ở cột trái để chuyển. Ứng dụng đã mở vẫn chạy nền.

## Thêm hoặc bớt ứng dụng

Sửa danh sách trong `apps.js` rồi mở lại.

## Dữ liệu của bạn

- Bạn đăng nhập trên trang web chính thức của từng dịch vụ. Mỗi dịch vụ có phiên riêng, lưu trong `%APPDATA%\gop-tin-nhan` trên máy bạn.
- Mã nguồn này không đọc, lưu hay gửi tin nhắn đi nơi khác.
- Ai dùng được tài khoản Windows của bạn cũng mở được các phiên đã đăng nhập.

## Giới hạn

- Mới kiểm tra đến trang đăng nhập của từng dịch vụ, chưa kiểm tra gửi nhận tin, gọi điện hay thông báo.
- Đăng nhập bằng Google có thể bị Google chặn; hãy dùng mã QR, số điện thoại hoặc mật khẩu.
- Ứng dụng bỏ chữ "Electron" khỏi user agent vì WhatsApp Web cần nhận ra trình duyệt Chrome. Dịch vụ có thể đổi chính sách và ngừng hỗ trợ bất cứ lúc nào.
- Chưa có hộp thư chung, nhiều tài khoản cho một dịch vụ, hay bộ cài `.exe`.

Dự án độc lập, không liên kết với các dịch vụ nêu trên.

## Kiểm thử

```
npm test
```

Giấy phép [MIT](LICENSE).
