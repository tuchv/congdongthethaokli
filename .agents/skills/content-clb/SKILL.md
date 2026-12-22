---
name: content-clb
description: >-
  Chuẩn hóa nhanh dữ liệu phòng tập, studio hoặc sân bãi mới vào src/content/locations/<slug>.json
  đúng schema keystatic.config.ts: làm sạch SĐT (đủ số 0, cấm @), gán chuẩn region/area/sport cho
  bộ lọc Cấp 2 /tim-phong-tap và trang chi tiết Cấp 3 /tim-phong-tap/<slug>, kiểm tra trùng lặp cơ sở.
disable-slash-command: false
---

# Quy Trình Chuẩn Hóa Danh Bạ Phòng Tập & Sân Bãi (`/content-clb`)

> **Phụ trách:** Anh Trô *(CMS)* + Em Phong DEV *(Chuẩn hóa bộ lọc & hiển thị Cấp 2–3)*  
> **Nguyên tắc tách biệt ảnh:** Lệnh này **KHÔNG tự động tạo ảnh mới**. Nếu cơ sở chưa có ảnh thật trong `public/images/locations/<slug>/`, để trống (bỏ trường `image`) để website tự dùng ảnh dự phòng sạch theo bộ môn và BBT bổ sung sau qua `/tao-anh-kli` hoặc Keystatic.

---

## 1. Kiểm Tra Trùng Lặp & Đọc Nguồn Gốc

1. **Rà soát danh bạ hiện có (`src/content/locations/*.json`):**
   - Kiểm tra xem cơ sở / chi nhánh đã tồn tại chưa (tránh tạo 2 file trùng cho cùng 1 địa chỉ).
   - Nếu đã tồn tại: **cập nhật/làm giàu file hiện có** thay vì tạo bản sao mới.
2. **Đối chiếu nguồn chuẩn:** Đọc nguyên văn từ NotebookLM dự án, website/fanpage chính thức của CLB hoặc file Excel danh sách phòng tập Kli. Không tự bịa giá, số điện thoại hay chính sách hỗ trợ Cali khi nguồn không có.

---

## 2. Quy Chuẩn Schema JSON (`src/content/locations/<slug>.json`)

### A. Mẫu JSON chuẩn `keystatic.config.ts`
```json
{
  "name": "Tên cơ sở / Studio rõ ràng (kèm khu vực nếu thuộc chuỗi)",
  "region": "ha-noi",
  "area": "hai-ba-trung",
  "areaName": "Hai Bà Trưng",
  "sport": "group-x",
  "address": "Địa chỉ đầy đủ, chính xác theo nguồn CLB",
  "phone": "0901234567",
  "priceRange": "Mức giá tham khảo rõ ràng (hoặc 'Liên hệ / Cập nhật tại CLB')",
  "rating": "4.8",
  "reviewsCount": 25,
  "badge": "Huy hiệu ngắn nổi bật (vd: Les Mills Bản Quyền, Hỗ trợ Cali)",
  "supportCali": "Trạng thái thực tế (vd: 'Có - Hỗ trợ chuyển đổi' hoặc 'Liên hệ trực tiếp CLB')",
  "specialOffer": "Ưu đãi / điểm nổi bật kèm thời hạn áp dụng (nếu có)",
  "description": "Mô tả súc tích không gian, bộ môn chủ lực, đối tượng phù hợp.",
  "notes": "Giờ mở cửa, bãi đỗ xe, lưu ý xác minh ưu đãi hết hạn...",
  "facilities": [
    "Tiện ích 1",
    "Tiện ích 2",
    "Tiện ích 3"
  ],
  "isFeatured": true
}
```

### B. Bảng mã Enum bắt buộc (Khóa cứng `ERR-SCHEMA-ENUM` cho bộ lọc `/tim-phong-tap`)
* **`region` (Tỉnh/Thành phố):**
  - `ha-noi` | `hcm` | `da-nang` | `bien-hoa`
* **`area` (Mã khu vực/quận — phải khớp địa chỉ thực tế):**
  - `le-van-luong` | `cau-giay` | `dong-da` | `hai-ba-trung` | `tay-ho` | `long-bien` | `nam-tu-liem` | `ha-dong` | `nguyen-khuyen` | `ba-dinh` | `quan-7` | `other`
* **`sport` (Bộ môn chính):**
  - `gym` | `group-x` | `yoga` | `indoor` | `swimming` | `outdoor`

---

## 3. Quy Tắc Làm Sạch Dữ Liệu Bắt Buộc

1. **Số điện thoại (`phone`):**
   - Kiểm tra đủ số `0` ở đầu (ví dụ `367127708` ➔ `0367127708`).
   - **TUYỆT ĐỐI không để ký tự `@`** ở đầu số (`@908866393` ➔ `0908866393`).
   - Nếu nguồn không có SĐT chính thức: **bỏ trống/không điền trường `phone`** — website tự động hiện nút **`Chi tiết xem tại nhóm tập`** dẫn về nhóm Zalo Kli.
2. **Ưu đãi có thời hạn:**
   - Đối chiếu ngày hiện tại; nếu ưu đãi đã qua hạn, ghi rõ `Chờ xác minh` vào `notes` và không quảng bá như ưu đãi đang chạy.
3. **Đường dẫn ảnh (`ERR-IMG-PATH`):**
   - Nếu gán `image`, file ảnh vật lý **PHẢI tồn tại** tại `public/images/locations/<chinh-slug-clb>/image.jpg` (hoặc `.png`/`.webp`, `< 300 KB`, cấm `.jfif`).
   - **KHÔNG** gán chéo ảnh của CLB khác. Nếu chưa có ảnh riêng, bỏ trường `image`.
4. **Chuỗi nhiều chi nhánh:** Tách mỗi chi nhánh thành **1 file `.json` riêng** với slug phân biệt rõ khu vực (ví dụ: `bluegym-vo-thi-sau-hai-ba-trung.json`, `bluegym-ha-dong-ellipse.json`) để lọc đúng theo quận ở `/tim-phong-tap` và tự sinh trang Cấp 3 `/tim-phong-tap/<slug>`.

---

## 4. Kiểm Tra & Bàn Giao

1. Kiểm tra lại toàn bộ file `.json` mới/cập nhật theo chuẩn `scripts/validate-cms-content.mjs` (đúng cú pháp JSON, đúng `region`/`area`/`sport`, không `@` trong `phone`, không lỗi đường dẫn ảnh).
2. Báo cáo gọn cho PO/PM:
   - Bảng danh sách CLB đã thêm/cập nhật (Tên, Slug, `region`/`area`/`sport`, SĐT, trạng thái ảnh).
   - Tổng số CLB hiện có trong `src/content/locations/` và các thông tin còn thiếu cần BBT bổ sung (nếu có).
