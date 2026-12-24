# Hướng Dẫn Vận Hành & Chỉnh Sửa Album Ảnh "Christmas Lookbook '26" (Event Lookbook)

> **Tên sự kiện chính thức:** **Christmas Lookbook '26**  
> **Đường dẫn công khai (thuộc mục Tin tức & Sự kiện):** `https://congdongthethaokli.vercel.app/bai-viet/su-kien-giang-sinh`  
> **Trọng tâm trải nghiệm:** Người xem và người gửi ảnh thao tác **ưu tiên 100% mượt mà trên điện thoại (Mobile-first)**; PO/PM và Ban Biên Tập quản trị, duyệt ảnh & tùy biến giao diện **trực tiếp trên PC qua `/keystatic`**.

---

## 1. Luồng Quy Trình Nội Bộ, Phân Quyền Keystatic & Kiểm Duyệt Ảnh

```mermaid
flowchart LR
    A["1. Hội viên (Điện thoại)\nBấm 'Gửi ảnh ngay' -> Google Form"] --> B["2. Ảnh & chú thích lưu vào\nGoogle Drive + Google Sheet"]
    B --> C["3. BBT / Admin (PC)\nVào /keystatic -> Sự Kiện & Lookbook"]
    C --> D["4. Chọn ảnh / dán link Drive\nĐặt status: 'approved' & Bấm Save"]
    D --> E["5. Keystatic Cloud tự commit\n-> Vercel cập nhật sau 45–60s"]
```

* **Quyền biên tập cho BBT trên `/keystatic` (tương tự "Cấu Hình Chung Thương Hiệu"):**
  Mở `https://congdongthethaokli.vercel.app/keystatic` ➔ mục mới **`Sự Kiện & Lookbook`** gồm 2 khu vực:
  1. **`Cấu Hình Sự Kiện Christmas Lookbook '26`** *(Singleton)*: Chỉnh sửa tiêu đề, lời chào, ảnh bìa, link Google Form, danh sách chủ đề, **tùy chỉnh màu sắc / cỡ chữ / kéo thả thứ tự module** và **xem trước trực quan (Live Preview)** ngay trong Keystatic trước khi bấm Save.
  2. **`Ảnh Sự Kiện Christmas Lookbook '26`** *(Collection)*: Thêm ảnh mới (tải trực tiếp hoặc dán link Google Drive), chọn chủ đề lớp học, nhập chú thích/tác giả và bật/tắt trạng thái kiểm duyệt.
* **Nguyên tắc bảo vệ an toàn:** Giao diện Lookbook chỉ hiển thị những ảnh có `status: 'approved'`. Mọi ảnh để `status: 'pending'` sẽ **tự động ẩn hoàn toàn** khỏi trang công khai.
* **Trải nghiệm Mobile-first cho người xem & người gửi ảnh:**
  - Thanh công cụ nổi ở mép dưới màn hình điện thoại (vùng ngón cái) cho phép **1 chạm chuyển nhanh chủ đề** hoặc **1 chạm mở cổng "Gửi ảnh ngay"** dù đang cuộn ở bất kỳ đâu.
  - Bố cục lưới tạp chí **2 cột / 1 cột linh hoạt**, chạm ảnh mở Lightbox toàn màn hình, vuốt trái/phải chuyển ảnh và tải ảnh gốc tức thì.

---

## 2. Hướng Dẫn 3 Thao Tác Trên Keystatic (Cho PO/PM & BBT Không Chuyên Kỹ Thuật — Thao Tác Trên PC)

Không cần mở code hay VS Code — mọi chỉnh sửa thực hiện trực tiếp tại **`/keystatic` ➔ `Sự Kiện & Lookbook`**:

### Thao tác 1: Tùy biến giao diện, kéo thả Module & Xem trước trực tiếp (Visual Design Studio)
1. Mở **`Cấu Hình Sự Kiện Christmas Lookbook '26`** trên `/keystatic`.
2. Tại khối **`🎨 Thiết Kế Giao Diện & Xem Trước Trực Tiếp (Live Preview)`**:
   * **Chọn nhanh bộ màu** (*Giáng sinh Cổ điển*, *Rừng thông Sang trọng*, *Trắng Hiện đại Kli*) hoặc tự chỉnh **Màu nền, Màu tiêu đề, Màu nhấn, Màu nội dung, Màu đường kẻ vàng**.
   * **Chỉnh Cỡ chữ Tiêu đề / Cỡ chữ Nội dung** (`Nhỏ / Chuẩn / Lớn`) và **kiểu lưới trên điện thoại** (`2 cột tạp chí` hoặc `1 cột ảnh lớn`).
   * **Kéo thả (hoặc bấm `↑` / `↓`) để đổi thứ tự & Bật/Ẩn 4 module trang:** *Thiệp mời Hero*, *Dải thống kê nhanh*, *Album 5 chủ đề*, *Cổng gửi ảnh chân trang*.
   * **Quan sát trực tiếp khung mô phỏng ngay bên cạnh** (có nút chuyển giữa **📱 Điện thoại** và **💻 Máy tính**) cho tới khi ưng ý rồi bấm **Save**.

### Thao tác 2: Thay đổi Link Google Form & Thông tin sự kiện (Tiêu đề, Ngày tháng, Lời chúc, Chủ đề)
Trong cùng màn hình **`Cấu Hình Sự Kiện Christmas Lookbook '26`**:
1. **Đổi link Google Form nhận ảnh:** Dán URL Google Form thật vào ô **`Đường link Google Form nhận ảnh`** ➔ bấm **Save**. Nút **"Gửi ảnh ngay"** trên điện thoại & máy tính sẽ tự mở thẳng biểu mẫu.
2. **Đổi thông tin sự kiện:** Chỉnh trực tiếp các ô `Tên sự kiện` (`Christmas Lookbook '26`), `Khẩu hiệu phụ`, `Thời gian diễn ra`, `Địa điểm`, `Lời chào cộng đồng`, `Ảnh bìa Hero`.
3. **Thêm / bớt / sắp xếp chủ đề lớp học:** Kéo thả hoặc bấm **Add** trong mục **`Danh sách chủ đề lớp học`** (`Body Combat`, `Body Pump`, `Dance Fit`, `Zumba`, `Body Jam`...).
4. **Tắt bộ ảnh mẫu Demo khi đã có đủ ảnh thật:** Bỏ tích ô **`Hiển thị bộ ảnh mẫu Demo (25 ảnh minh họa)`** ➔ trang chỉ còn hiển thị các ảnh thật BBT duyệt trong Keystatic.

### Thao tác 3: Thêm & Duyệt ảnh mới sau khi nhận từ Google Form
1. Vào mục **`Ảnh Sự Kiện Christmas Lookbook '26`** trên `/keystatic` ➔ bấm **Add**.
2. Chọn 1 trong 2 nguồn ảnh:
   * **Cách A (Tải ảnh trực tiếp từ máy tính):** Kéo thả ảnh `.jpg` (`< 300 KB`, tên file không dấu) vào ô **`Ảnh tải lên trực tiếp`**.
   * **Cách B (Dán link Google Drive công khai):** Bật quyền *"Bất kỳ ai có liên kết đều xem được"* trên Drive, lấy `FILE_ID` trong `.../file/d/FILE_ID/view` và dán vào ô **`Hoặc dán link ảnh ngoài / Google Drive`** theo mẫu:
     `https://drive.google.com/thumbnail?id=FILE_ID&sz=w1600`
3. Chọn đúng **Chủ đề lớp học**, nhập **Chú thích ngắn**, **Tên người gửi / HLV**, đặt trạng thái **`🟢 Đã duyệt (approved)`** (hoặc giữ **`🟡 Chờ duyệt (pending)`** nếu chưa muốn lên sóng) ➔ bấm **Save**.
*(Ghi chú kỹ thuật: File dự phòng `src/data/photos.ts` vẫn giữ 25 ảnh mẫu minh họa và đồng bộ cấu trúc dữ liệu để fallback an toàn.)*

---

## 3. Lưu Ý Sau Khi Lưu Trên Keystatic
* Mỗi lần bấm **Save** trên Keystatic Cloud, hệ thống tự đẩy commit lên GitHub `main` và **Vercel tự động build lại sau khoảng 45–60 giây**.
* Mở `https://congdongthethaokli.vercel.app/bai-viet/su-kien-giang-sinh` (trên điện thoại hoặc máy tính) và tải lại trang (`Ctrl + Shift + R` trên PC) để kiểm tra hiển thị mới nhất.

---

## 4. Đánh Giá Của Anh Giang & Chị Đông: Có Nên Mở Thêm Sự Kiện Này Trên `/quan-tri-bai-viet` (Kli Editorial OS) Không?

| Tiêu chí đánh giá | Góc nhìn Anh Giang *(Brand Governance)* & Chị Đông *(Quy trình 2C)* |
| :--- | :--- |
| **Ưu tiên tiến độ hiện tại** | **KHÔNG cần làm ngay trong đợt này** để tập trung bàn giao nhanh giao diện Mobile-first + bộ công cụ tùy biến & Live Preview trên `/keystatic` kịp mùa Giáng sinh. |
| **Giá trị vận hành giai đoạn kế tiếp** | **NÊN mở 1 thẻ theo dõi gọn (Quick Card / Tab phụ `🎄 Sự kiện & Lookbook`)** trong `/quan-tri-bai-viet` **sau khi bản Lookbook chạy ổn định**, giúp BBT nhìn nhanh chỉ số **`X ảnh đã duyệt / Y ảnh chờ duyệt`** và mở nhanh 1-click sang `/keystatic` + trang Lookbook live. |
| **Nguyên tắc thiết kế (tránh rối)** | **KHÔNG trộn ảnh sự kiện vào Lịch (Calendar) bài viết SEO** của Editorial OS để giữ sạch lịch xuất bản bài định kỳ; chỉ theo dõi ở dạng bảng/thẻ kiểm duyệt riêng (tương tự cách tách riêng mục `Ghép thẻ - Chuyển nhượng`). |
