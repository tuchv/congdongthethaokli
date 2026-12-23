# Hướng Dẫn Vận Hành & Chỉnh Sửa Album Ảnh "Sự Kiện Giáng Sinh" (Event Lookbook)

> **Đường dẫn công khai trên website (sau khi Push lên GitHub / Vercel):**  
> `https://congdongthethaokli.vercel.app/bai-viet/su-kien-giang-sinh`  
> *(Đồng thời có thẻ Spotlight nổi bật ngay đầu trang mục **Tin tức & Sự kiện** `/bai-viet`.)*

---

## 1. Luồng Quy Trình Nội Bộ & Kiểm Duyệt Ảnh Cộng Đồng

```mermaid
flowchart LR
    A["1. Hội viên bấm 'Gửi ảnh ngay'\ntrên Lookbook -> Google Form"] --> B["2. Ảnh & chú thích lưu vào\nGoogle Drive + Google Sheet"]
    B --> C["3. Admin kiểm duyệt\n(chất lượng, nội dung, quyền riêng tư)"]
    C --> D["4. Admin thêm 1 khối ảnh vào\nsrc/data/photos.ts (status: 'approved')"]
    D --> E["5. Commit & Push GitHub Desktop\n-> Vercel tự cập nhật sau 45–60s"]
```

* **Nguyên tắc bảo vệ an toàn:** Giao diện Lookbook chỉ hiển thị những ảnh có `status: 'approved'`. Bất kỳ ảnh nào đang để `status: 'pending'` sẽ **tự động ẩn hoàn toàn** khỏi trang công khai.

---

## 2. Hướng Dẫn 3 Thao Tác Cho Người Không Chuyên Kỹ Thuật

Mọi chỉnh sửa đều tập trung tại **duy nhất 1 file**: `src/data/photos.ts` (mở trực tiếp bằng VS Code, Notepad hoặc trình chỉnh sửa ngay trên GitHub).

### Thao tác 1: Thay đổi link Google Form nhận ảnh
1. Mở file `src/data/photos.ts`, tìm dòng **`GOOGLE_FORM_URL`** (khoảng dòng 39):
   ```ts
   export const GOOGLE_FORM_URL =
     'https://docs.google.com/forms/d/e/THAY_LINK_GOOGLE_FORM_CUA_BAN_TAI_DAY/viewform';
   ```
2. Thay phần trong dấu nháy đơn `'...'` bằng đường link Google Form thật của bạn (ví dụ: `'https://forms.gle/abcXYZ123'`).
3. Lưu file và **Commit & Push** lên GitHub ➔ nút **"Gửi ảnh ngay"** ở chân trang sẽ tự động mở thẳng Google Form.

### Thao tác 2: Thêm ảnh mới sau khi Admin kiểm duyệt
Bạn có **2 cách** đưa ảnh đã duyệt lên Lookbook:

* **Cách A — Lấy trực tiếp từ Google Drive (nhanh nhất, không cần tải ảnh vào repo):**
  1. Trên Google Drive, chuột phải vào ảnh đã duyệt ➔ **Chia sẻ (Share)** ➔ chọn **Bất kỳ ai có đường liên kết đều có thể xem**.
  2. Lấy đoạn mã `FILE_ID` trong link Drive (`https://drive.google.com/file/d/FILE_ID/view`).
  3. Ghép thành đường dẫn hiển thị:
     `https://drive.google.com/thumbnail?id=FILE_ID&sz=w1600`

* **Cách B — Lưu ảnh trực tiếp vào thư mục website (tải siêu nhanh, ổn định lâu dài):**
  1. Nén ảnh `.jpg` dưới `300 KB`, đặt tên không dấu không khoảng trắng (ví dụ `combat-noel-06.jpg`).
  2. Chép vào thư mục `public/images/events/giang-sinh-2026/`.
  3. Đường dẫn ảnh sẽ là: `'/images/events/giang-sinh-2026/combat-noel-06.jpg'`.

* **Bước dán vào file `src/data/photos.ts`:**
  Cuộn xuống danh sách `EVENT_PHOTOS`, sao chép 1 khối mẫu rồi điền thông tin:
  ```ts
  {
    id: 'bc-06',                        // Mã ảnh duy nhất (tự đặt tăng dần)
    category: 'body-combat',            // Chọn 1 trong 5 mã: 'body-combat' | 'body-pump' | 'dance-fit' | 'zumba' | 'body-jam'
    imageUrl: '/images/events/giang-sinh-2026/combat-noel-06.jpg',
    caption: 'Khoảnh khắc tập thể lớp Body Combat tối 24/12 cực cháy!',
    author: 'Chị Minh Anh (Hội viên Kli)',
    status: 'approved',                 // Đổi thành 'pending' nếu muốn tạm ẩn
  },
  ```

### Thao tác 3: Thay đổi thông tin sự kiện (Tiêu đề, Ngày tháng, Lời chúc, Chủ đề)
1. **Đổi tiêu đề, ngày diễn ra, địa điểm, lời chúc mở đầu:**
   Mở `src/data/photos.ts`, tìm khối **`EVENT_CONFIG`** (dòng 42–58) và sửa trực tiếp các dòng chữ tiếng Việt trong dấu nháy đơn `'...'`:
   - `title`: Tên sự kiện lớn ở Hero (vd: `'Christmas Fitness Celebration 2026'`)
   - `subtitle`: Câu slogan phụ in nghiêng
   - `dateLabel`: Thời gian tổ chức (vd: `'20 – 25 Tháng 12, 2026'`)
   - `locationLabel`: Địa điểm / hệ thống studio
   - `greeting`: Lời chào ấm áp gửi cộng đồng
   - `heroImage`: Đường dẫn ảnh bìa lớn ở đầu trang
2. **Thêm hoặc bớt chủ đề lớp học (ví dụ thêm `Yoga Noel`):**
   Tìm khối **`THEME_CATEGORIES`** trong cùng file `src/data/photos.ts` và thêm 1 mục mới (thanh menu tab dính trên cùng, ô tìm kiếm và khu vực Album sẽ **tự động cập nhật theo** mà không cần sửa code giao diện!).

---

## 3. Lưu Ý Sau Khi Chỉnh Sửa
1. Lưu file `src/data/photos.ts` ➔ mở **GitHub Desktop** ➔ bấm **Commit to main** ➔ **Push origin**.
2. Đợi khoảng **45–60 giây** để Vercel tự động build lại, sau đó mở `/bai-viet/su-kien-giang-sinh` và bấm **`Ctrl + Shift + R`** để xem ngay hình ảnh mới.
