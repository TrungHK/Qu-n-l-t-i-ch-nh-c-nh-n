## FinApp - Bảng Điều Khiển Quản Lý Tài Chính Cá Nhân (Bản chưa có BackEnd)

Chào mừng anh đến với dự án **FinApp**! Đây là một ứng dụng web Quản lý tài chính cá nhân được thiết kế hiện đại với giao diện Glassmorphism (hiệu ứng kính mờ), kết hợp sức mạnh của Trí tuệ Nhân tạo (Google Gemini) để làm trợ lý tài chính tư vấn trực tiếp cho người dùng.

## Tính năng nổi bật

*   **Tính toán số dư tự động:** Cập nhật ngay lập tức tỷ lệ thu chi và số dư hiện có.
*   **Trực quan hóa dữ liệu (Charts):** Sử dụng các biểu đồ (Pie Chart, Bar Chart, Line Chart) cực tinh tế thông qua Recharts.
*   **Trợ lý Ảo AI (FinBot):** Được tích hợp Google GenAI (Mô hình Gemini 2.5 Flash), FinBot có thể "đọc" chỉ số tài chính của bạn và đưa ra lời khuyên thiết thực như một chuyên gia tài chính thật sự.
*   **Lịch thông minh:** Theo dõi ngày giờ và lịch sử giao dịch trực quan.


## Hướng dẫn cài đặt và chạy ứng dụng

Thực hiện các bước sau để chạy dự án trên máy của bạn:

### 1. Yêu cầu hệ thống
*   Đã cài đặt [Node.js](https://nodejs.org/) .

### 2. Cài đặt các thư viện (Dependencies)
```bash
npm install
```

### 3. Cấu hình biến môi trường (AI Key)
Tạo một file `.env` ở thư mục gốc (cùng cấp với `package.json`) và thêm mật khẩu API Gemini của bạn vào:
```env
VITE_GEMINI_API_KEY=điền_mã_api_key_của_bạn_vào_đây
```
*(Bạn có thể lấy API Key miễn phí tại [Google AI Studio](https://aistudio.google.com/app/apikey)).*

### 4. Chạy máy chủ phát triển (Dev Server)
```bash
npm run dev
```
Trình duyệt sẽ tự động cung cấp một đường dẫn (ví dụ: `http://localhost:5173`). Hãy click vào đó để xem thành quả!

