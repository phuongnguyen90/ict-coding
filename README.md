# ICT & Coding: website quản lý trung tâm

Website gồm bảng vàng thành tích, đăng ký học theo số điện thoại phụ huynh, học phí chuyển khoản bằng mã VietQR, theo dõi học tập của con và trang quản trị cho giáo viên.

## Cấu trúc

| Tệp | Vai trò |
|---|---|
| `index.html` | Giao diện (một trang, các tab dùng `#hash`) |
| `core.js` | Logic dữ liệu dùng chung cho máy chủ và chế độ xem thử |
| `api/data.js` | Vercel Serverless Function, lưu dữ liệu vào Upstash Redis |
| `qrcode.min.js` | Thư viện tạo mã QR (qrcode-generator 1.4.4, MIT) |

Dự án không cần cài thư viện hay build.

## Triển khai lên Vercel

1. Trên vercel.com: **Add New → Project**, chọn repo `ict-coding`, **Framework Preset: Other**, rồi bấm **Deploy**.
2. Trong project vừa tạo, vào **Storage → Create Database → Upstash (Redis)**. Chọn gói Free và **Connect** vào project. Các biến `KV_REST_API_URL` và `KV_REST_API_TOKEN` sẽ được thêm tự động.
3. Vào **Settings → Environment Variables** và thêm `ADMIN_PASSWORD`, giá trị là mật khẩu quản trị cô tự đặt.
4. Vào **Deployments**, bấm **Redeploy** để các biến môi trường có hiệu lực.
5. Mở website, vào tab **Quản trị** và đăng nhập. Bấm **Tạo 11 khóa học mẫu**, sau đó nhập thông tin ngân hàng để bật mã QR.

Mở `index.html` trực tiếp trên máy (không qua máy chủ) thì trang chạy ở chế độ xem thử. Ở chế độ này dữ liệu chỉ lưu trên trình duyệt và mật khẩu nào cũng đăng nhập được.

## Phân quyền

- **Phụ huynh** không cần tài khoản. Phụ huynh xem được bảng vàng và khóa học, gửi được đơn đăng ký, tra học phí và theo dõi con bằng đúng số điện thoại đã đăng ký.
- **Giáo viên** đăng nhập bằng `ADMIN_PASSWORD` để duyệt đơn, xếp lớp, cộng điểm, điểm danh và sửa học sinh, khóa học, tài khoản ngân hàng.
- Bảng vàng công khai không hiển thị số điện thoại hay tên phụ huynh.
