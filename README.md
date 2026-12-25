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

Bấm tên ứng dụng ở cột trái để chuyển. Mọi ứng dụng được mở sẵn và chạy nền.

Thanh phía trên gom thông báo của mọi ứng dụng: mỗi ứng dụng một mục, gồm số tin chưa xem và tin mới nhất. Bấm vào để mở ứng dụng đó.

## Thêm hoặc bớt ứng dụng

Sửa danh sách trong `apps.js` rồi mở lại.

## Dữ liệu của bạn

- Bạn đăng nhập trên trang web chính thức của từng dịch vụ. Mỗi dịch vụ có phiên riêng, lưu trong `%APPDATA%\gop-tin-nhan` trên máy bạn.
- Thanh thông báo đọc tiêu đề và nội dung thông báo mà từng trang tạo ra, chỉ giữ trong bộ nhớ đến khi bạn mở ứng dụng đó hoặc thoát. Mã nguồn này không ghi tin nhắn ra đĩa hay gửi đi nơi khác.
- Ai dùng được tài khoản Windows của bạn cũng mở được các phiên đã đăng nhập.

## Giới hạn

- Mới kiểm tra đến trang đăng nhập và thanh thông báo với thông báo giả, chưa kiểm tra tin nhắn thật hay gọi điện.
- Thanh chỉ hiện khi trang web tự tạo thông báo; bạn cần bật thông báo trong cài đặt của từng dịch vụ.
- Đăng nhập bằng Google có thể bị Google chặn; hãy dùng mã QR, số điện thoại hoặc mật khẩu.
- Ứng dụng bỏ chữ "Electron" khỏi user agent vì WhatsApp Web cần nhận ra trình duyệt Chrome. Dịch vụ có thể đổi chính sách và ngừng hỗ trợ bất cứ lúc nào.
- Chưa có hộp thư chung, nhiều tài khoản cho một dịch vụ, hay bộ cài `.exe`.

Dự án độc lập, không liên kết với các dịch vụ nêu trên.

## Kiểm thử

```
npm test
```

Giấy phép [MIT](LICENSE).
