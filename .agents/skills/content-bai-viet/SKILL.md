---
name: content-bai-viet
description: >-
  Viết bài chuẩn SEO cho Cộng đồng Thể thao Kli từ nguồn NotebookLM hoặc trang uy tín,
  xuất thẳng file .mdoc đúng schema keystatic.config.ts (mặc định status: draft, để trống
  coverImage — không tự tạo ảnh, danh sách tight list không dòng trắng, overallRating chuẩn
  enum, gắn callout/votePoll/ctaButton và dẫn nguồn minh bạch).
disable-slash-command: false
---

# Quy Trình Viết Bài Chuẩn SEO Kli Sports (`/content-bai-viet`)

> **Phụ trách:** Anh Trô *(Nội dung & CMS)* + Anh Giang *(Minh bạch thương hiệu)*  
> **Nguyên tắc tách biệt ảnh (chốt PO/PM `21/12/2026`):** Lệnh này **KHÔNG tự động tạo ảnh** và **để trống `coverImage`** để giữ luồng biên tập chữ nhanh gọn. Khi cần tạo ảnh thumbnail/banner, PO/PM hoặc BBT gọi riêng lệnh **`/tao-anh-kli`**.

---

## 1. Tiếp Nhận & Xác Minh Nguồn Dữ Liệu (BẮT BUỘC)

1. **Đọc nguyên văn nguồn gốc trước khi viết:**
   - Nguồn NotebookLM của dự án (`https://notebook.google.com/notebook/f8a68e63-58f0-41a5-8482-2d501da25c23`), website chính thức của CLB/studio, hoặc báo/chuyên trang thể thao — dinh dưỡng uy tín tại Việt Nam (`VnExpress`, `Vinmec`, `ELLE Man`, `Tiền Phong`, `Les Mills Asia Pacific`...).
2. **Cam kết minh bạch tuyệt đối (Anh Giang):**
   - **KHÔNG bịa số liệu, giá gói, số buổi, lịch tập hay trích dẫn** khi nguồn chưa xác nhận.
   - Mọi chương trình ưu đãi, học phí, lịch tập đều phải **ghi rõ mốc thời gian đối chiếu** (ví dụ: *tham khảo tháng 12/2026*) và kèm lưu ý kiểm tra lại với CLB nếu ưu đãi có hạn.
   - Nếu không phải bài Review chấm điểm phòng tập (`isReviewPost: false`), **KHÔNG tự bịa điểm hoặc điền giả định** vào `pros`, `cons`, `verdict`.

---

## 2. Quy Chuẩn Schema Keystatic & Khóa 3 Họ Lỗi Kỹ Thuật

Mỗi bài viết được tạo tại `src/content/posts/<slug-khong-dau-gach-noi>.mdoc` phải tuân thủ **100%** các ràng buộc của `keystatic.config.ts`:

### A. Frontmatter YAML chuẩn
```yaml
---
title: >-
  Tiêu đề chuẩn SEO (55–75 ký tự, rõ lợi ích & từ khóa chính)
summary: >-
  Đoạn mô tả meta ngắn gọn 130–160 ký tự, tóm tắt giá trị cốt lõi cho người đọc.
publishedDate: 2026-12-23
author: Ban Biên Tập Kli
status: draft
scheduledDate: 2026-12-25
scheduledTime: '08:00'
category: group-x
tags:
  - Từ khóa 1
  - Từ khóa 2
isFeatured: false
featuredPosition: '3'
venueReview:
  isReviewPost: false
  overallRating: '5.0'
---
```

### B. Quy tắc khóa cứng lỗi (TUYỆT ĐỐI KHÔNG VI PHẠM)
1. **Trạng thái mặc định:** Luôn đặt `status: draft` (chỉ đặt `scheduled` nếu PO/PM chỉ định rõ ngày & giờ ngay trong yêu cầu; **tuyệt đối không** tự ý bật `isFeatured: true` khi PO/PM chưa duyệt Top 3).
2. **Ảnh bìa (`ERR-IMG-PATH`):**
   - **Để trống (bỏ hẳn dòng `coverImage`)** để BBT tự tải ảnh sau hoặc tạo qua `/tao-anh-kli`.
   - **TUYỆT ĐỐI KHÔNG** gán chéo đường dẫn ảnh của bài khác (`/images/posts/<slug-khac>/...`) vào `coverImage`.
3. **Danh sách liền dòng (`ERR-MDOC-LOOSE-LIST`):**
   - Mọi danh sách đánh số (`1. 2. 3.`) hoặc gạch đầu dòng (`-`) **PHẢI viết liền dòng (tight list)** — **KHÔNG được có dòng trắng** ngăn giữa các mục danh sách và **KHÔNG** lồng nhiều đoạn văn bên trong 1 mục danh sách.
   - Nếu các ý dài cần giãn cách rõ, hãy tách thành tiêu đề **`###`** hoặc đoạn văn thường có từ khóa in đậm ở đầu dòng.
4. **Giá trị `select` đúng enum (`ERR-SCHEMA-ENUM`):**
   - `status`: `published` | `scheduled` | `draft`
   - `scheduledTime`: chỉ chọn trong `06:00`, `07:00`, `08:00`, `09:00`, `10:00`, `11:30`, `12:00`, `14:00`, `15:00`, `16:30`, `17:30`, `18:00`, `19:00`, `19:30`, `20:00`, `20:30`, `21:00`, `21:30`, `22:00`
   - `category`: `gym` | `group-x` | `yoga` | `indoor` | `swimming` | `outdoor` | `nutrition` | `community`
   - `featuredPosition`: `'1'` | `'2'` | `'3'`
   - `venueReview.overallRating`: **CHỈ nhận 5 giá trị `'5.0'`, `'4.5'`, `'4.0'`, `'3.5'`, `'3.0'`** *(tuyệt đối không ghi `'4.8'`, `'4.9'`, `'4.7'`)*.

---

## 3. Cấu Trúc Thân Bài Chuẩn SEO & Component Tương Tác Kli

1. **Mở bài (Lead 2–3 câu):** Nêu thẳng nhu cầu/vấn đề người tập và giá trị thực tế bài viết giải quyết.
2. **Thân bài (H2 `##` / H3 `###` rõ ràng):** Dùng bảng Markdown gọn khi so sánh giá/lịch tập; ưu tiên ngắn gọn, dễ đọc trên màn hình điện thoại.
3. **Tận dụng 3 khối component chuẩn `markdoc.config.mjs` (đúng ngữ cảnh, không lạm dụng):**
   - **Hộp lưu ý (`callout`):**
     ```markdoc
     {% callout
        title="LƯU Ý MINH BẠCH CHO HỘI VIÊN"
        tone="info"
        message="Thông tin lịch tập và mức giá được đối chiếu theo nguồn CLB tại thời điểm viết bài; vui lòng xác nhận lại khi đăng ký." /%}
     ```
   - **Khối bình chọn (`votePoll` — `pollId` phải duy nhất không dấu trên toàn website):**
     ```markdoc
     {% votePoll
        pollId="poll-slug-duy-nhat"
        title="Bạn quan tâm nhất điều gì ở cơ sở / bộ môn này?"
        subtitle="Bấm bình chọn để cộng đồng Kli tổng hợp trải nghiệm thực tế"
        category="Bộ môn / CLB"
        options="Lựa chọn 1, Lựa chọn 2, Lựa chọn 3" /%}
     ```
   - **Nút hành động (`ctaButton` — dẫn về `/tim-kiem-chuyen-nhuong`, `/tim-phong-tap` hoặc nhóm Zalo Kli):**
     ```markdoc
     {% ctaButton
        text="Tìm Bạn Ghép Thẻ & Chuyển Nhượng Minh Bạch Tại Kli"
        url="/tim-kiem-chuyen-nhuong"
        style="primary" /%}
     ```
4. **Dẫn nguồn cuối bài:** Luôn kết bằng mục **Nguồn đối chiếu / Tham khảo** ghi rõ tên nguồn, link/tài liệu và thời điểm cập nhật.

---

## 4. Kiểm Tra & Bàn Giao Sau Khi Viết

1. Tự kiểm tra bằng bộ tiêu chí của **`/content-duyet`** (chạy `scripts/validate-cms-content.mjs` hoặc kiểm toán tương đương để bảo đảm `0` lỗi `ERR-IMG-PATH`, `ERR-MDOC-LOOSE-LIST`, `ERR-SCHEMA-ENUM`).
2. Báo cáo ngắn gọn cho PO/PM:
   - Danh sách file `.mdoc` đã tạo (kèm link `file:///...`), chuyên mục, `status: draft`, ghi chú `coverImage: để trống (chờ /tao-anh-kli nếu cần)`.
   - Tóm tắt nguồn đã đối chiếu và các mục cần BBT xác minh thêm (nếu có).
