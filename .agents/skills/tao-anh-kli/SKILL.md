---
name: tao-anh-kli
description: >-
  Tạo, chỉnh sửa hoặc chuẩn bị nguồn ảnh Canva-ready cho dự án Cộng đồng Thể thao
  Kli từ ảnh đính kèm và mô tả của PO/PM. Hỗ trợ tỉ lệ linh hoạt theo mục đích SEO,
  cả tông nền sáng lẫn nền tối theo bảng màu thương hiệu Kli, gợi ý Alt text SEO
  và lưu đúng chuẩn thư mục Keystatic CMS.
disable-slash-command: false
---

# Quy Trình Tạo Ảnh Nhanh & Phối Hợp Canva — Kli Sports (`/tao-anh-kli`)

Kích hoạt khi PO/PM hoặc Ban Biên Tập gọi `/tao-anh-kli` kèm **ảnh đính kèm** và **mô tả**.

---

## 1. Tiếp nhận yêu cầu & Tỉ lệ mở theo mục đích SEO (KHÔNG ép cứng `16:9`)

1. **Đọc ảnh đính kèm & mô tả:** Xác định chủ thể cần giữ nguyên, chi tiết cần chỉnh sửa/xóa, và mục đích sử dụng thực tế của Content.
2. **Tỉ lệ khung hình linh hoạt (mở cho Content tự chọn theo SEO & kênh đăng):**
   - **Nếu PO/PM nêu rõ tỉ lệ hoặc kích thước:** Thực hiện chính xác theo yêu cầu đó.
   - **Nếu chỉ nêu mục đích sử dụng:** Tự động chọn tỉ lệ tối ưu tương ứng:
     - *Thumbnail / Ảnh bìa bài viết web & Slide:* `16:9` (`1200×675` hoặc `1600×900`)
     - *Chia sẻ link SEO / Open Graph (Facebook, Zalo):* `1.91:1` (`1200×630`)
     - *Ảnh chèn giữa thân bài (SEO bài viết):* **Linh hoạt theo bố cục đoạn** (`4:3`, `3:2`, `16:9` hoặc giữ nguyên tỉ lệ ảnh gốc để Content tự chèn tự nhiên)
     - *Bài đăng cộng đồng Facebook / Zalo / Thẻ ghép:* `1:1` (`1080×1080`) hoặc `4:5` (`1080×1350`, tối ưu Newsfeed di động)
     - *Story / Reels / Poster dọc:* `9:16` (`1080×1920`)
   - **Nếu không ghi rõ mục đích và có ảnh gốc:** Mặc định giữ nguyên tỉ lệ tự nhiên của ảnh gốc (hoặc đề xuất 1–2 tỉ lệ gợi ý kèm theo).

---

## 2. Hai bộ Tông màu chuẩn thương hiệu Kli Sports (Đồng bộ Website & Canva)

Mặc định áp dụng theo tông PO/PM yêu cầu (nếu không nêu rõ: dùng **Tông Nền Sáng** cho ảnh bảng giá, lịch tập, infographic, ảnh gửi Zalo/FB; dùng **Tông Nền Tối** cho ảnh bìa đồng bộ giao diện dark-mode của website):

### A. Tông Nền Sáng (Light Mode — Sạch sẽ, dễ đọc trên điện thoại & Canva)
- **Nền chính (Canvas):** `#F8FAFC` *(Trắng Khói Thể Thao)* hoặc `#FFFFFF` *(Trắng Thuần)*
- **Khối thẻ / Bảng nổi (Surface):** `#F1F5F9` | Viền: `#E2E8F0`
- **Chữ tiêu đề chính (Heading):** `#0F172A` *(Xanh Đen Slate — tương phản cao)*
- **Chữ nội dung phụ (Body):** `#475569` *(Xám Đậm dễ đọc)*
- **Màu nhấn chính (CTA / Tag Hot):** `#E11D48` hoặc `#FF2A54` *(Đỏ Năng Lượng Kli)* — nền tag nhạt `#FFF1F2`
- **Màu nhấn phụ 1 (Giá tốt / Ưu đãi / Xác thực):** `#059669` *(Xanh Ngọc Kli)* — nền tag nhạt `#ECFDF5`
- **Màu nhấn phụ 2 (Lịch tập / Lưu ý):** `#D97706` *(Hổ Phách)* — nền tag nhạt `#FFFBEB`

### B. Tông Nền Tối (Dark Mode — Đồng bộ giao diện website hiện tại)
- **Nền chính:** `#0B0D13` | **Khối thẻ:** `#121622` | **Viền:** `rgba(255,255,255,0.10)`
- **Chữ chính:** `#F8FAFC` | **Chữ phụ:** `#94A3B8`
- **Màu nhấn:** `#FF2A54` *(Đỏ Neon Kli)* & `#10B981` *(Xanh Lá Thể Thao)*

*(Font đồng bộ có sẵn miễn phí trên Canva & website Kli: **`Plus Jakarta Sans`** — ExtraBold cho tiêu đề, Medium/SemiBold cho nội dung.)*

---

## 3. Tối ưu cho quy trình xử lý ảnh bằng Canva của PO/PM

Hỗ trợ **2 chế độ đầu ra** linh hoạt theo nhu cầu của PO/PM:

1. **Chế độ 1 — Ảnh nguồn `Canva-Ready` (Mặc định ưu tiên khi PO/PM muốn tự thêm chữ/logo trên Canva):**
   - Xuất ảnh chủ thể sắc nét, **KHÔNG chèn chữ AI bị lỗi font tiếng Việt** (*text-free*), chừa sẵn **khoảng thở an toàn (safe-zone 25–35%)** ở góc/cạnh phù hợp để PO/PM kéo thẳng vào Canva đặt tiêu đề, gắn logo Kli và đổi tỉ lệ (Resize) sang nhiều kênh khác nhau.
   - Kèm theo gợi ý ngắn: **Tiêu đề gợi ý gõ trên Canva**, **mã màu Hex áp dụng**, và **vị trí đặt chữ/logo đẹp nhất**.
2. **Chế độ 2 — Ảnh hoàn chỉnh dùng ngay (Khi PO/PM yêu cầu chèn sẵn chữ/bảng giá/infographic):**
   - Nếu là ảnh minh họa/chỉnh ảnh nghệ thuật ít chữ: gọi subagent **`image-generator`** tham chiếu ảnh đính kèm.
   - Nếu là banner/infographic/bảng so sánh **nhiều chữ tiếng Việt chính xác tuyệt đối** (hoặc khi `image-generator` quá tải): dựng layout HTML/CSS đúng kích thước yêu cầu và chụp xuất `.png` sắc nét qua Edge headless (đảm bảo 0 lỗi dấu tiếng Việt).
   - *(Nếu đã kết nối plugin **Canva MCP** trên Antigravity, có thể trực tiếp tạo/chỉnh/resize thiết kế trong Canva theo yêu cầu PO/PM.)*

---

## 4. Quy chuẩn lưu file & SEO (Khóa cứng lỗi `ERR-IMG-PATH` Keystatic Cloud)

- **Định dạng:** Chỉ xuất **`.jpg`** (ưu tiên ảnh chụp, tối ưu dung lượng `< 300 KB`) hoặc **`.png`** (ảnh đồ họa, infographic, ảnh trong suốt đưa vào Canva). **Tuyệt đối không dùng `.jfif`**.
- **Tên file chuẩn SEO:** Viết thường, không dấu, gạch nối `-`, không khoảng trắng, không ký tự đặc biệt `()` (ví dụ: `goi-unlimited-day-pass-gx-nguyen-thi-dinh.jpg`).
- **Đường dẫn lưu theo đúng tình huống:**
  - **Ảnh nguồn đưa vào Canva xử lý tiếp / xem duyệt trước (chưa gắn bài):** Lưu vào `docs/images/<ten-file-seo>.png` (hoặc `.jpg`).
  - **Ảnh bìa bài viết (`posts` — đã chốt slug):** Lưu đúng `public/images/posts/<slug>/coverImage.jpg` (hoặc `.png`) và đồng bộ `coverImage` trong `src/content/posts/<slug>.mdoc`.
  - **Ảnh chèn giữa thân bài (`content` — đã chốt slug):** Lưu đúng `public/images/posts/content/<slug>/<ten-file-seo>.jpg` (để Content tự do chèn ở vị trí phù hợp SEO mà không dính lỗi Keystatic).
  - **Ảnh Phòng tập (`locations`) / Tin Ghép thẻ (`exchange`):** Lưu đúng `public/images/locations/<slug>/image.jpg` hoặc `public/images/exchange/<slug>/avatarImage.jpg`.

---

## 5. Định dạng báo cáo bàn giao sau khi tạo ảnh

Mỗi lần chạy `/tao-anh-kli`, luôn trả về gọn trong 4 ý:
1. **Link file ảnh đã xuất** (clickable `file:///...`) + thông số (kích thước, tỉ lệ, tông màu, chế độ Canva-ready hay ảnh hoàn chỉnh).
2. **Gợi ý kéo vào Canva (nếu chế độ Canva-ready):** Vị trí chừa khoảng thở, font `Plus Jakarta Sans`, mã màu Hex nhấn tương ứng.
3. **Gợi ý chuẩn SEO cho Ban Biên Tập:** Tên file + dòng **Alt text tiếng Việt** sẵn sàng copy dán vào bài.
4. Hỏi ngắn: PO/PM muốn chỉnh thêm chi tiết nào hay gắn thẳng vào bài viết trên Keystatic?
