---
name: content-lich-tuan
description: >-
  Phân bổ các bài viết draft đã duyệt vào lịch đăng theo tuần (1-2 bài/ngày, khung giờ vàng
  08:00 / 12:00 / 19:00 UTC+7), chuyển sang status: scheduled đồng bộ publishedDate để GitHub
  Actions tự động air bài và hiển thị trên Kli Editorial OS (/quan-tri-bai-viet), đồng thời
  liệt kê danh sách bài còn trống ảnh bìa để BBT chủ động gọi /tao-anh-kli khi cần.
disable-slash-command: false
---

# Quy Trình Lập Lịch Đăng Bài Theo Tuần Kli Sports (`/content-lich-tuan`)

> **Phụ trách:** Anh Trô *(Điều phối nhịp nội dung)* + Chị Đông *(Giám sát tiến độ Editorial OS)*  
> **Nguyên tắc tách biệt ảnh:** Lệnh này **KHÔNG tự động tạo ảnh**, mà xuất rõ cột **Trạng thái ảnh bìa** trong bảng lịch tuần để BBT chủ động dùng `/tao-anh-kli` hoặc tự chèn ảnh trước giờ air.

---

## 1. Quét Hàng Đợi Bài Viết Hiện Có

1. Đọc toàn bộ `src/content/posts/*.mdoc`, phân loại theo:
   - **`draft`:** Danh sách bài nháp sẵn sàng xếp lịch.
   - **`scheduled`:** Các bài đã có lịch hẹn (để tránh xếp đè trùng ngày/giờ).
   - **`published`:** Kiểm tra nhanh tổng số bài đang ghim `isFeatured: true` (giữ đúng Top 3).
2. Kiểm tra điều kiện tiên quyết: Trước khi chuyển bài từ `draft` ➔ `scheduled`, đảm bảo bài **đạt kiểm toán kỹ thuật** (`0` lỗi `ERR-IMG-PATH`, `ERR-MDOC-LOOSE-LIST`, `ERR-SCHEMA-ENUM`).

---

## 2. Nguyên Tắc Phân Bổ Nhịp Đăng Tuần Chuẩn Kli

1. **Tần suất chuẩn:** **1–2 bài/ngày** (trừ khi PO/PM chỉ định mật độ khác).
2. **Khung giờ vàng mặc định (giờ Việt Nam `UTC+7`, đúng enum `keystatic.config.ts`):**
   - **Sáng:** `08:00` *(đón nhịp tập & đọc tin buổi sáng)*
   - **Trưa:** `12:00` *(giờ nghỉ trưa dân văn phòng)*
   - **Tối:** `19:00` hoặc `20:00` *(giờ vàng tương tác cộng đồng buổi tối)*
   - *(Khung đặc biệt cuối tuần săn slot Group X: `21:30` hoặc `22:00` Chủ nhật nếu bài về bí kíp săn slot.)*
3. **Xen kẽ chủ đề tránh nhàm chán:** Không xếp 2 bài cùng 1 CLB hoặc cùng 1 chủ đề hẹp liền kề trong cùng 1 ngày (ví dụ: Sáng bài CLB/Lịch tập ➔ Tối bài Dinh dưỡng/Chân dung HLV/Cộng đồng).
4. **Đồng bộ BẮT BUỘC cả 3 trường thời gian trong frontmatter `.mdoc`:**
   - `status: scheduled`
   - `scheduledDate: YYYY-MM-DD`
   - `scheduledTime: 'HH:mm'` *(khớp đúng enum `keystatic.config.ts`)*
   - **`publishedDate: YYYY-MM-DD`** *(**BẮT BUỘC ghi trùng `scheduledDate`** để khi GitHub Actions tự đổi `status: scheduled` ➔ `published`, website hiển thị đúng ngày mới và đẩy bài lên đầu dòng thời gian `/bai-viet`)*.

---

## 3. Cơ Chế Tự Động Air Bài & Đồng Bộ Kli Editorial OS

* Khi PO/PM đẩy các thay đổi lịch lên nhánh `main`:
  - Bài `scheduled` ở tương lai **tự động ẩn** trên website công khai và hiện ở cột **🕒 Chờ lên lịch** + đúng ô ngày trên Lịch của **Kli Editorial OS (`/quan-tri-bai-viet`)**.
  - Workflow `.github/workflows/scheduled-publish.yml` chạy định kỳ **mỗi 30 phút** (`scripts/check-scheduled-posts.mjs`): khi đến mốc `scheduledDate + scheduledTime` (`UTC+7`), bot tự đổi `status: scheduled` ➔ `status: published`, commit lên `main` và kích hoạt Vercel tự xuất bản mà BBT không cần mở máy bấm tay.
* **Trường hợp dời lịch cho bài đã `published`:** Đổi `status: published` ➔ `scheduled`, cập nhật đồng thời cả `scheduledDate`, `scheduledTime` và `publishedDate` *(cảnh báo PO/PM nếu link bài đã gửi vào Zalo/FB vì bài sẽ tạm ẩn 404 đến giờ hẹn mới)*.

---

## 4. Định Dạng Bảng Bàn Giao Lịch Tuần

Sau khi lập/cập nhật lịch, luôn trình bày gọn bằng 1 bảng lịch tuần + 2 ghi chú:

| Ngày (Thứ) | Giờ (UTC+7) | Tiêu đề bài viết (Link file) | Chuyên mục | Trạng thái | Ảnh bìa (`coverImage`) |
| :--- | :---: | :--- | :--- | :---: | :---: |
| `DD/MM/YYYY` | `08:00` | [Tên bài](file:///...) | `group-x` | `scheduled` | ✅ Đã có / ⚠️ Còn trống |

Kèm theo:
1. **Danh sách bài còn trống ảnh bìa:** Liệt kê rõ các bài đang `⚠️ Còn trống` theo thứ tự ngày sắp air gần nhất để PO/PM và BBT chủ động bổ sung ảnh hoặc gọi **`/tao-anh-kli`**.
2. **Nhắc nhở đồng bộ sau khi Push:** Nhắc PO/PM `Commit & Push` trên GitHub Desktop và nhấn `Ctrl + Shift + R` nếu mở lại `/keystatic` hoặc `/quan-tri-bai-viet`.
