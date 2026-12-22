---
name: content-duyet
description: >-
  Cổng kiểm duyệt tổng (Pre-Air Audit) cho CẢ 3 hạng mục CMS của Kli Sports (Bài viết & Tin tức,
  Phòng tập & Sân bãi, Danh sách Tin Ghép thẻ - Chuyển nhượng) trước khi đẩy lên GitHub/air bài.
  Khóa cứng các họ lỗi kỹ thuật (ERR-IMG-PATH, ERR-MDOC-LOOSE-LIST, ERR-SCHEMA-ENUM, trùng ảnh
  thân bài), kiểm soát tính minh bạch nguồn và các quy chuẩn đặc thù từng hạng mục.
disable-slash-command: false
---

# Cổng Kiểm Duyệt Tổng Pre-Air CMS Kli Sports (`/content-duyet`)

> **Phụ trách:** Anh Giang *(Minh bạch nội dung)* + Em Phong DEV *(Khóa lỗi kỹ thuật CMS)* + Chị Đông *(Governance & Sổ lưu vết)*  
> **Làm rõ phạm vi:** Lệnh này **KHÔNG phải** skill viết tin cho mục "Ghép thẻ - Chuyển nhượng" *(việc viết/vận hành tin Ghép thẻ thuộc skill `kli-exchange-ops`)*. Đây là **cổng kiểm tra chất lượng cuối cùng cho TẤT CẢ 3 hạng mục CMS** trước khi PO/PM bấm Push/Air.

---

## 1. Phạm Vi Kiểm Toán (3 Hạng Mục CMS)

1. **Bài viết & Tin tức:** `src/content/posts/*.mdoc`
2. **Phòng tập & Sân bãi:** `src/content/locations/*.json`
3. **Danh sách Tin Ghép thẻ - Chuyển nhượng:** `src/content/exchange/*.json`

*(Nếu PO/PM chỉ định kiểm duyệt riêng 1 bài hoặc 1 nhóm bài vừa tạo, ưu tiên quét kỹ nhóm đó và chạy kèm kiểm tra tổng thể để chắc chắn `0` lỗi tồn đọng trên toàn repo.)*

---

## 2. Quy Trình Kiểm Duyệt 3 Lớp Bắt Buộc

### Lớp 1 — Minh Bạch & Chuẩn Nội Dung (Anh Giang — Áp dụng cả 3 hạng mục)
- [ ] **Không bịa số liệu / không giả định chưa xác minh:** Kiểm tra giá gói, số buổi, lịch tập, trích dẫn HLV khớp nguồn đối chiếu.
- [ ] **Dẫn nguồn & Disclaimer rõ ràng:** Bài viết có mục nguồn tham khảo/thời điểm cập nhật; ưu đãi có hạn không bị quảng bá quá hạn.
- [ ] **Tránh cam kết quá đà / cạnh tranh tiêu cực:** Giữ văn phong khách quan, tôn trọng đối tác phòng tập và bảo vệ quyền lợi người tập.

### Lớp 2 — Khóa Cứng Lỗi Kỹ Thuật CMS (Em Phong DEV — Áp dụng cả 3 hạng mục)
Chạy `scripts/validate-cms-content.mjs` (hoặc chạy kiểm tra tương đương bằng PowerShell nếu máy không có `node` trong `PATH`) để xác minh **0 lỗi** ở tất cả các họ lỗi đã lưu vết:
- [ ] **`ERR-IMG-PATH` (Ảnh đại diện `coverImage` / `image` / `avatarImage`):**
  - Nếu có khai báo ảnh, URL **PHẢI** bắt đầu đúng bằng `/images/<collection>/<chinh-slug-do>/` (cấm gán chéo slug khác) **VÀ** file ảnh vật lý phải tồn tại trên đĩa dưới `public/`.
  - Không dùng đuôi `.jfif`, không có khoảng trắng hoặc ngoặc đơn `()` trong tên file.
- [ ] **`ERR-MDOC-LOOSE-LIST` (Danh sách rời trong `.mdoc`):**
  - Không có dòng trắng ngăn cách giữa các mục `1.` / `-` trong cùng danh sách; không có đoạn văn lồng xuống dòng bên trong mục danh sách (tránh crash `Unknown inline node type: paragraph` khi mở trên Keystatic Cloud).
- [ ] **`ERR-SCHEMA-ENUM` (Giá trị `fields.select` khớp 100% `keystatic.config.ts`):**
  - **Posts:** `status`, `scheduledTime`, `category`, `featuredPosition`, `venueReview.overallRating` (`5.0` / `4.5` / `4.0` / `3.5` / `3.0`).
  - **Locations:** `region`, `area`, `sport`.
  - **Exchange:** `needType`, `sport`, `role`, `sellerResponseStatus`, `status`.
- [ ] **Kiểm tra ảnh thân bài (`ERR-BODY-IMG-COLLISION` & dung lượng):**
  - Phát hiện cảnh báo nếu **1 bài `.mdoc` chèn từ 2 ảnh trở lên dùng chung 1 đường dẫn** (đặc biệt lỗi dán clipboard trùng tên `image.png` khiến ảnh dưới ghi đè ảnh trên khi Save trên Keystatic).
  - Cảnh báo mọi ảnh trong `public/images/` vượt quá `500 KB` (khuyến nghị `< 300 KB` định dạng `.jpg`/`.webp`).

### Lớp 3 — Kiểm Soát Đặc Thù Từng Hạng Mục (Chị Đông)
* **Với Bài viết (`posts`):**
  - [ ] Tổng số bài công khai đang bật `isFeatured: true` **tối đa đúng 3 bài** (không ghim thừa ngoài Top 3).
  - [ ] Mọi `pollId` trong `{% votePoll %}` là **duy nhất trên toàn bộ bài viết**, không trùng nhau.
  - [ ] Bài `scheduled` có đủ `scheduledDate` + `scheduledTime` hợp lệ và `publishedDate` đồng bộ đúng ngày hẹn đăng.
* **Với Phòng tập (`locations`):**
  - [ ] Trường `phone` không chứa `@`, đủ số `0` ở đầu (hoặc để trống nếu không có SĐT).
  - [ ] Không có 2 file trùng cùng 1 địa chỉ cơ sở.
* **Với Tin Ghép thẻ - Chuyển nhượng (`exchange`):**
  - [ ] Đối chiếu quy chuẩn `kli-exchange-ops`: **KHÔNG lộ SĐT cá nhân** trong `title`, `scheduleNote` hoặc các trường mô tả hiển thị công khai (SĐT chỉ được đặt duy nhất trong trường `contactPhone` ẩn mặc định).

---

## 3. Định Dạng Báo Cáo Kết Quả Kiểm Duyệt

Trả về bảng tổng kết rõ ràng gồm 4 phần:
1. **Kết luận tổng quan:** `✅ ĐẠT CHUẨN PUSH/AIR` hoặc `❌ CẦN SỬA TRƯỚC KHI PUSH` (kèm số lượng đã quét: `X` bài viết, `Y` CLB, `Z` tin Ghép thẻ).
2. **Danh sách Lỗi Nghiêm Trọng (Blocker — bắt buộc sửa):** Ghi rõ mã lỗi (`ERR-IMG-PATH` / `ERR-MDOC-LOOSE-LIST` / `ERR-SCHEMA-ENUM` / lộ SĐT), tên file và dòng lỗi.
3. **Danh sách Cảnh Báo (Warning — nên tối ưu):** Ví dụ bài chưa có `coverImage` (gợi ý gọi `/tao-anh-kli`), ảnh nặng `> 500 KB`, trùng đường dẫn `image.png` trong thân bài, ưu đãi sắp/đã hết hạn.
4. **Đề xuất xử lý nhanh:** Hỏi PO/PM có muốn em sửa tự động ngay các lỗi kỹ thuật (nếu có) trước khi đẩy lên GitHub không.
