---
name: kli-pm-cms-ops
description: >-
  Quy chuẩn vận hành CMS Keystatic, chuẩn hóa dữ liệu NotebookLM, kiểm soát thương hiệu và xử lý sự cố hiển thị / Cache trên Vercel cho dự án Cộng đồng Thể thao Kli. Kích hoạt khi PO/PM, Ban Biên Tập hoặc Developer cần biên tập nội dung, đồng bộ dữ liệu phòng tập, cập nhật giao diện UX/UI hoặc kiểm tra bài viết mới air lên website.
---

# KLI SPORTS — QUY TRÌNH VẬN HÀNH CMS & KIỂM SOÁT HIỂN THỊ (CHUẨN 2C)

> **Phiên bản Skill:** **`v3.0`** *(Cập nhật ngày `30/12/2026` — đồng bộ `File Master v3.0`, 6 mã lỗi khóa cứng, hệ sinh thái 7 Skills & Kli Editorial OS PA-A)*

Tài liệu kỹ năng này tuân thủ chuẩn **2C**:
- **Clarity (Rõ ràng):** Mỗi bước đều có đầu vào, thao tác cụ thể, điều kiện đạt và cách kiểm chứng bằng mắt thường hoặc công cụ trình duyệt.
- **Consistency (Nhất quán):** Mọi dữ liệu phòng tập, bài viết, cấu hình thương hiệu và kiểm tra bộ nhớ đệm đều đi qua một luồng chuẩn duy nhất từ **NotebookLM ➔ Keystatic CMS ➔ GitHub ➔ Vercel**.

---

## 1. PHÂN VAI VẬN HÀNH (TEAM ROSTER)

| Nhân sự / Vai trò | Trách nhiệm cốt lõi | Phạm vi thao tác |
| :--- | :--- | :--- |
| **PO/PM** | Duyệt ưu tiên, kiểm soát tính minh bạch và nghiệm thu bản phát hành | Keystatic CMS (`/keystatic`), Vercel Dashboard, NotebookLM |
| **Anh Trô - CMS** | Chuẩn hóa dữ liệu phòng tập/sân bãi từ nguồn NotebookLM vào CMS | Collection `locations` (`src/content/locations/*.json`), `keystatic.config.ts` |
| **Anh Giang - Brand Governance** | Quản lý thông tin thương hiệu, link Zalo/FB, hotline, disclaimer, ảnh thật | Singleton `brandSettings` (`src/content/settings/brand.json`), thư mục ảnh |
| **Em Phong - DEV** | Kết nối dữ liệu động Astro, tối ưu UX/UI, kiểm soát Build & Cache Header | `src/pages/*`, `src/layouts/Layout.astro`, `vercel.json`, HTTP Headers |
| **Chị Đông - Đóng gói dự án** | Tổng hợp báo cáo Master 5W1H, cập nhật Skills 2C, đồng bộ tài liệu NotebookLM | `docs/File_master_...`, `.agents/skills/kli-pm-cms-ops/SKILL.md` |

---

## 2. QUY CHUẨN BIÊN TẬP DỮ LIỆU & NỘI DUNG (ANH TRÔ & ANH GIANG)

### 2.1. Chuẩn hóa dữ liệu Phòng tập & Sân bãi (`locations`)
1. **Nguồn đối chiếu chuẩn:** Lấy từ nguồn `CONTENT WRITING - Danh_sach_Phong_tap_danh cho Cong dong the thao Kli` và các hồ sơ CLB trên NotebookLM.
2. **Quy tắc làm sạch bắt buộc:**
   - **Số điện thoại:** Kiểm tra đủ số `0` ở đầu (tránh lỗi Google Sheets tự xóa số `0`, ví dụ `367127708` ➔ `0367127708`).
   - **Trường hợp thiếu SĐT:** Để trống ô `phone` trong Keystatic CMS; giao diện web sẽ tự động hiển thị nút **`Chi tiết xem tại nhóm tập`** dẫn về link Zalo của cộng đồng.
   - **Ưu đãi có thời hạn:** Đối chiếu ngày hiện tại trước khi xuất bản. Nếu hết hạn (ví dụ mốc `30/11/2026`), gắn nhãn `Chờ xác minh T12` và ghi rõ ở trường `notes`.
   - **Phân khu vực (`area`):** Kiểm tra địa chỉ thực tế khớp mã quận (ví dụ `20 Ngô Thì Nhậm` phải thuộc `hai-ba-trung`).
   - **Hình ảnh thật & Quy chuẩn nhập liệu Excel `CONTENT WRITING - Danh_sach_Phong_tap_danh cho Cong dong the thao Kli`:**
     - **Cột `image - hình ảnh`:** Đặt tên file không dấu theo slug cơ sở (`gx-nguyen-thi-dinh.webp`). Chỉ dùng **`.webp`**, **`.jpg`** hoặc **`.png`** (tránh `.jfif` vì Zalo/FB hay mất ảnh preview), tỉ lệ ngang **`16:9`** (`1200x675px` hoặc `1200x630px`), dung lượng **`< 300 KB`**.
     - **Cột `link - ảnh`:** Dán link ảnh gốc (Google Drive mở quyền xem hoặc ảnh chính thức của CLB), không để `#` trống.
     - Khi nhập lên `/keystatic`, Biên tập viên tải ảnh từ link và kéo thả vào ô **Ảnh đại diện** để lưu tự động vào `public/images/...`.
   - **Số điện thoại (`phone` / `hotline`):** Không để ký tự `@` đầu số (ví dụ sửa `@908866393` ➔ `0908866393`) để thẻ `tel:` quay số được trên di động.

### 2.2. Quy chuẩn Bài viết, Lên Lịch Đăng Bài (`scheduled`), Vote Tương Tác & Hộp Đánh Giá (`posts` + `venueReview`)
1. **Nguyên tắc kiểm duyệt, lên lịch & minh bạch tuyệt đối:**
   - Mọi bài viết mới do AI hoặc Content soạn trước khi được PO/PM ký duyệt **đặt `status: draft`** (hoặc **`status: scheduled`** kèm `scheduledDate` + `scheduledTime` theo giờ Việt Nam `UTC+7` khi đã được PO/PM giao lên lịch theo tuần; tuyệt đối không tự ý đặt `published` hoặc tự ghi đè `featuredPosition` trang chủ khi chưa duyệt).
   - **Cơ chế "Lên lịch đăng bài" (`status: scheduled`) tương tự Facebook:**
     - Biên tập viên chọn **Trạng thái bài viết** = `🕒 Lên lịch đăng bài (Scheduled)`, sau đó chọn **Ngày lên lịch (`scheduledDate`)** và **Khung giờ (`scheduledTime`, UTC+7)**.
     - Trước giờ hẹn, bài viết **tự động ẩn hoàn toàn** trên Trang chủ (`/`), trang Danh sách bài viết (`/bai-viet`) và trang chi tiết (`/bai-viet/<slug>`).
     - Khi tới giờ hẹn, workflow tự động `.github/workflows/scheduled-publish.yml` (chạy mỗi 30 phút, chỉ kiểm tra bằng `scripts/check-scheduled-posts.mjs` và chỉ gọi `VERCEL_DEPLOY_HOOK_URL` nếu phát hiện bài đã tới giờ mà chưa live — **0 lần build thừa**) sẽ tự động kích hoạt Vercel rebuild để xuất bản bài viết.
     - *Thiết lập 1 lần duy nhất cho PO/PM:* Tạo Deploy Hook trên Vercel (`Project Settings ➔ Git ➔ Deploy Hooks`, nhánh `main`) và dán URL vào GitHub (`Repo Settings ➔ Secrets and variables ➔ Actions ➔ New repository secret` với tên **`VERCEL_DEPLOY_HOOK_URL`**).
   - Nếu không phải bài Review chấm điểm phòng tập (`isReviewPost: false`), **không tự điền dữ liệu giả định** vào các trường `pros`, `cons`, `verdict`.
2. **Quy tắc bắt buộc cho ảnh đại diện (`fields.image`) và ảnh chèn thân bài (`fields.document`):**
   - **Ảnh đại diện (`coverImage` trong `posts`, `avatarImage` trong `exchangePosts`, `image` trong `locations`):** Với Keystatic Cloud, mỗi bài viết/tin đăng **BẮT BUỘC lưu ảnh trong thư mục trùng đúng slug của chính bài đó** theo chuẩn `public/images/<collection>/<slug>/<fieldName>.jpg` (ví dụ: `/images/posts/<slug>/coverImage.jpg`, `/images/exchange/<slug>/avatarImage.jpg`). **Tuyệt đối không** gán chéo đường dẫn ảnh của bài viết khác vào `coverImage` vì khi bấm **Save** trên Keystatic Cloud sẽ phát sinh lỗi GitHub GraphQL `[GraphQL] A path was requested for deletion which does not exist`.
   - **Ảnh chèn giữa thân bài (`fields.document`):** Trong `keystatic.config.ts`, `fields.document` phải luôn cấu hình `images: { directory: 'public/images/posts/content', publicPath: '/images/posts/content/' }` để Biên tập viên chèn ảnh trực tiếp vào giữa thân bài mà không gây lỗi đường dẫn tương đối trên Astro. Tên file ảnh upload nên đặt không dấu, không khoảng trắng, không ngoặc đơn `()`.
3. **Ghim trang chủ:** Bật checkbox `isFeatured` và chọn vị trí `1`, `2`, `3` (chỉ sau khi PO/PM duyệt) để bài viết được ưu tiên lên Top 3 trang chủ.
4. **Bài viết Review & Chuyên đề bộ môn:** Bật `isReviewPost` (nếu là bài chấm điểm CLB), điền đủ điểm tổng thể, danh hiệu xếp hạng, 4 điểm tiêu chí thang 10, Ưu điểm, Lưu ý và Kết luận. Khi trích dẫn số liệu đối tác hoặc kiến thức fitness, luôn ghi rõ mốc thời gian và dẫn nguồn uy tín tại Việt Nam (`VnExpress`, `ELLE Man`, `Tiền Phong`, `Elite Fitness`, `CITIGYM`, `Les Mills Asia Pacific`...).
5. **Khối Vote trong thân bài (`votePoll`):** Biên tập viên có thể chèn khối `Khối Bình Chọn Yêu Thích` ngay giữa thân bài trên Keystatic (khai báo `pollId` duy nhất không dấu và danh sách `options` cách nhau bằng dấu phẩy) để người đọc bình chọn bộ môn/HLV yêu thích. Kết hợp tự động với nút **Like / Dislike** và nút CTA dẫn sang `/tim-kiem-chuyen-nhuong` ở cuối mỗi bài viết.

### 2.3. Quy chuẩn Chuyên mục Tìm Kiếm & Chuyển Nhượng (`exchangePosts` — Mini-project "Chuyển nhượng Kli")
- Quản lý tại mục **`Tìm Kiếm & Chuyển Nhượng`** trên `/keystatic` (lưu tại `src/content/exchange/*.json`). Quy trình phối hợp chi tiết giữa Ban Biên Tập – CSKH – Admin – DEV được đóng gói riêng tại skill **`kli-exchange-ops`** (`.agents/skills/kli-exchange-ops/SKILL.md`) và File Master `docs/Master_Mini_Project_Chuyen_Nhuong_Kli.md`.
- **Bảo mật & Hiển thị (Cập nhật 09/12/2026):** Áp dụng hộp **“Cam kết và Tiếp tục”** (Slide 05) ở bước đăng nhập Bên Bán/Bên Mua; thẻ tin công khai chỉ hiển thị gói tập/nhu cầu, tên hiển thị và ảnh đại diện khi được cho phép — **ẩn mặc định SĐT**, chỉ mở khi Bên Mua bấm nút **"Mua"**.
- **Nguyên tắc minh bạch & Lưu Data:** Nút **`Hoàn thành`** lưu dữ liệu về Google Sheet CSKH trước khi mở khóa nút **`Đăng ngay tin vào nhóm cộng đồng`**; áp dụng quy tắc hiển thị **20 ngày** và tuyệt đối không ghi lộ SĐT vào tiêu đề hoặc phần ghi chú mô tả.

### 2.4. Quản trị Thông tin Thương hiệu (`brandSettings`)
- Mọi nội dung hiển thị công khai (Hotline, Link Zalo, Link Facebook, Nhãn nút khi thiếu SĐT, 4 chỉ số thống kê, Khối Sứ mệnh, Banner CTA, Văn bản Miễn trừ trách nhiệm) **chỉ chỉnh sửa tại mục `Cấu Hình Chung Thương Hiệu` trên `/keystatic`**. Tuyệt đối không sửa cứng trong code.
- **Quy ước tăng traffic Zalo giai đoạn đầu:** Trường `fbGroup` được giữ tạm theo link Zalo Group cho đến khi cộng đồng Zalo đạt **≥ 100 thành viên**, sau đó PO/PM mới cập nhật URL Group Facebook chính thức trên CMS.

---

## 3. CƠ CHẾ BUILD-TIME & QUY TRÌNH XỬ LÝ KHI KHÔNG THẤY BÀI VIẾT / UX-UI MỚI (EM PHONG - DEV)

### 3.1. Xác nhận cơ chế xuất bản Build-Time (SSG) & Markdoc (`.mdoc`)
- Website sử dụng **Astro 5 ở chế độ Build-Time Static Site Generation (SSG)** cho các trang nội dung (`index.astro`, `bai-viet/index.astro`, `bai-viet/[slug].astro` dùng `getCollection` & `prerender = true`).
- Các file bài viết `.mdoc` của Keystatic bắt buộc phải có tích hợp **`@astrojs/markdoc`** (trong `package.json`, `astro.config.mjs`) và khai báo thẻ custom `callout`, `ctaButton`, `votePoll` trong `markdoc.config.mjs`; nếu thiếu `@astrojs/markdoc`, trang `/bai-viet` sẽ hiển thị `0` bài viết dù bài đã `Published`.
- **Hệ quả vận hành:** Khi PO/PM bấm **Save/Publish** trên Keystatic Cloud, bài viết được commit lên GitHub `main`, sau đó **Vercel bắt buộc phải chạy một lần Build & Deploy mới (mất khoảng 30–60 giây)** thì nội dung mới hoặc thay đổi giao diện UX/UI mới xuất hiện trên website.

### 3.2. Chính sách Cache phân tầng trên Vercel (`vercel.json`)
Không áp dụng `max-age=0` một cách máy móc cho toàn bộ file; cấu hình phải phân tách rõ theo loại tài nguyên:
- **Trang HTML (`/`, `/bai-viet`, `/bai-viet/*`):** `public, max-age=0, must-revalidate` — buộc trình duyệt luôn kiểm tra lại bản HTML mới nhất từ Vercel Edge CDN sau mỗi lần deploy.
- **Tài nguyên tĩnh đã gắn mã hash (`/_astro/*.css`, `/_astro/*.js`):** `public, max-age=31536000, immutable` — tên file tự động đổi mỗi lần CSS/JS thay đổi nên Cache dài hạn vừa tăng tốc tối đa, vừa không bao giờ dính giao diện cũ.
- **Hình ảnh CMS (`/images/*`):** `public, max-age=3600, must-revalidate` — cân bằng tốc độ tải ảnh và khả năng cập nhật ảnh mới.

### 3.3. Quy trình 5 bước xử lý khi không thấy bài viết mới hoặc thay đổi UX/UI
Khi vừa xuất bản trên Keystatic hoặc vừa push giao diện mới nhưng mở web chưa thấy thay đổi, thực hiện đúng thứ tự sau:

1. **Bước 1 — Kiểm tra trạng thái Build trên Vercel (Nguyên nhân hay gặp nhất):**
   - Mở Vercel Dashboard ➔ Tab **Deployments**.
   - Xác nhận Deployment mới nhất đã chuyển trạng thái **`Ready`** (màu xanh). Nếu đang **`Building`**, chờ thêm 30–60 giây. Nếu **`Error`**, mở Build Logs kiểm tra lỗi cú pháp hoặc schema (`src/content.config.ts`).
2. **Bước 2 — Kiểm tra trạng thái bài viết & Commit trên GitHub:**
   - Mở `/keystatic`, kiểm tra bài viết có đang để nhầm **`Draft`** thay vì **`Published`** hay không.
   - Kiểm tra trên GitHub `main` xem commit từ Keystatic Cloud đã xuất hiện chưa.
3. **Bước 3 — Xóa bộ nhớ đệm (Cache) trình duyệt để so sánh UX/UI tức thì:**
   - Nhấn tổ hợp phím **Hard Reload**: `Ctrl + Shift + R` (Windows) hoặc `Cmd + Shift + R` (macOS).
   - Hoặc mở bằng **Tab Ẩn danh (Incognito: `Ctrl + Shift + N`)** để xem giao diện sạch hoàn toàn.
   - Khi cần so sánh liên tục nhiều bản UX/UI: Mở **DevTools (`F12`) ➔ tab `Network` ➔ tích chọn `Disable cache`** (giữ bảng DevTools mở khi tải lại trang), hoặc thêm query string kiểm tra nhanh ở thanh địa chỉ (ví dụ `/?v=2`).
4. **Bước 4 — Kiểm tra HTTP Header thực tế sau Deployment (Xác minh kỹ thuật):**
   - Trong **DevTools ➔ tab `Network` ➔ chọn request tài liệu chính (`congdongthethaokli.vercel.app`) ➔ mục `Response Headers`** (hoặc chạy `curl -I https://congdongthethaokli.vercel.app/`):
     - Kiểm tra dòng `cache-control`: Trang HTML phải trả về `public, max-age=0, must-revalidate` (không bị rule khác ghi đè `max-age` lớn).
     - Kiểm tra `x-vercel-cache` và `etag` đã đổi sang bản build mới sau khi deploy.
     - Kiểm tra file CSS/JS trong `/_astro/` trả về `public, max-age=31536000, immutable` và có tên hash mới.
5. **Bước 5 — Kiểm tra đồng bộ Git trước khi sửa code tiếp:**
   - Trước mỗi đợt chỉnh sửa code tại máy cá nhân (local), luôn chạy **`Fetch origin` / `Pull origin`** trên GitHub Desktop để kéo về các bài viết mà Biên tập viên đã tạo trên Keystatic Cloud, tránh xung đột dữ liệu.

---

## 4. SỔ LƯU VẾT LỖI LẶP LẠI & CHECKLIST KHÓA LỖI (CHỊ ĐÔNG — GOVERNANCE)

Mọi sự cố cùng cơ chế/cốt lõi phải được lưu vết mã lỗi và số lần tái diễn tại đây (đồng bộ với Phần 7 trong `docs/File_master_Nhat_ky_Toan_bo_Trao_doi_Du_an_Kli.md`):

| Mã lỗi | Cơ chế cốt lõi | Số lần lặp | Các mốc xảy ra | Checklist khóa cứng bắt buộc trước khi bàn giao |
| :--- | :--- | :---: | :--- | :--- |
| **`ERR-IMG-PATH`** | Đường dẫn ảnh trong `.mdoc`/`.json` lệch chuẩn thư mục quản lý của Keystatic (`fields.document` & `fields.image`) + cache `initialFiles` trên tab mở cũ (`Thinkmill/keystatic#1627` / `PR #1686`) | **`02 lần`** | • **Lần 1 (`05–06/12/2026`):** Ảnh thân bài `fields.document` sai đường dẫn tương đối & chứa ký tự `()` ➔ Sập Vercel Build.<br>• **Lần 2 (`12–14/12/2026`):** Ảnh đại diện `fields.image` (`coverImage` 10 bài lên lịch, `avatarImage` 3 tin Ghép thẻ) gán chéo slug khác ➔ Lỗi GitHub GraphQL khi bấm **Save** trên Keystatic Cloud *(đã xác nhận hết lỗi hoàn toàn ở commit `66f7b99` sau khi Hard Reload tab Keystatic)*. | 1. **Ảnh đại diện (`fields.image`):** Mọi file tạo ngoài Keystatic **PHẢI** đặt ảnh tại `public/images/<collection>/<own-slug>/<fieldName>.jpg` và URL bắt đầu đúng bằng `/images/<collection>/<own-slug>/` (tuyệt đối không dùng chung ảnh chéo slug).<br>2. **Ảnh thân bài (`fields.document`):** Luôn nằm trong `public/images/posts/content/<own-slug>/`, tên file không dấu, không khoảng trắng, không `()`.<br>3. **Chạy kiểm toán 2 lớp trước khi bàn giao:** Kiểm tra cả `Test-Path` (file tồn tại) **LẪN** `StartsWith("/images/<collection>/<own-slug>/")` đạt 100%.<br>4. **Hard Reload sau mỗi lần Push:** Bắt buộc `Ctrl + Shift + R` trên `/keystatic` sau khi push từ GitHub Desktop để xóa `initialFiles` cũ trước khi bấm **Save**. |
| **`ERR-MDOC-LOOSE-LIST`** | Danh sách rời (Loose List — có dòng trắng ngăn giữa các mục `1.` hoặc `-`) bị Markdoc bọc `item ➔ paragraph ➔ inline`, làm crash parser `fields.document` tại `from-markdoc.ts#L91` (`Unknown inline node type: paragraph`) | **`01 lần`** | • **Lần 1 (`21/12/2026`):** Bài `chan-dung-maika-hang-phan-founder-8fit-studio-va-hanh-trinh-les-mills.mdoc` (commit `310de3f`) phát sinh dòng trắng giữa 3 mục đánh số `1.` / dòng trắng / `1.` / dòng trắng / `1.` sau khi biên tập trên Keystatic Cloud. | 1. **Quy tắc biên tập cho BBT:** Không bấm `Enter` tạo dòng trắng tách rời giữa các mục của cùng một danh sách đánh số (`1. 2. 3.`) hoặc gạch đầu dòng (`-`). Nếu muốn giãn cách rõ giữa các ý dài, chuyển thành tiêu đề phụ **`H3`** hoặc đoạn văn thường in đậm.<br>2. **Quy tắc tạo bài tự động & kiểm toán:** Luôn giữ danh sách dạng **tight list** (các mục nằm liền dòng nhau) và kiểm tra bằng `scripts/validate-cms-content.mjs` (đạt `0` lỗi loose list) trước khi bàn giao. |
| **`ERR-SCHEMA-ENUM`** | Giá trị của trường `fields.select` ghi trực tiếp trong `.mdoc`/`.json` nằm ngoài danh sách `options` hợp lệ của `keystatic.config.ts` | **`01 lần`** | • **Lần 1 (`21/12/2026`):** 10 bài mới (BlueGym, 8Fit, MIPEC) ghi `venueReview.overallRating: '4.9' / '4.8' / '4.7'` ngoài tập hợp `['5.0','4.5','4.0','3.5','3.0']` ➔ Keystatic báo `Must be a valid option`. | Mọi đợt tạo file `.mdoc`/`.json` ngoài Keystatic **BẮT BUỘC** đối chiếu đúng `options` trong `keystatic.config.ts` (`overallRating` chỉ nhận `'5.0'`, `'4.5'`, `'4.0'`, `'3.5'`, `'3.0'`; mặc định `'5.0'` khi `isReviewPost: false`) và chạy kiểm toán toàn diện mọi trường `select` qua `scripts/validate-cms-content.mjs`. |
| **`ERR-BODY-IMG-COLLISION`** | Dán ảnh trực tiếp từ clipboard (`Ctrl+V`) vào thân bài Keystatic tạo tên mặc định `image.png` trùng lặp, ghi đè file cũ và dính cache trình duyệt | **`01 lần`** | • **Lần 1 (`22/12/2026`):** BBT nhiều lần đổi ảnh thân bài `chan-dung-maika...mdoc` bằng dán trực tiếp nhưng ảnh hiển thị vẫn là ảnh cũ. | 1. **Cấm dán trực tiếp (`Ctrl+V`)** khi thay ảnh thân bài trên Keystatic.<br>2. Lưu ảnh ra máy tính với tên mới không dấu có hậu tố số (vd: `maika-02.jpg`), sau đó chèn bằng nút **Insert Image** và Hard Reload (`Ctrl+Shift+R`) sau khi Vercel deploy xong. |
| **`ERR-BASE64-MD`** | File nguồn `.md` xuất trực tiếp từ Google Docs nhúng nguyên ảnh dạng chuỗi Base64 (`700 KB – 1,5 MB`/file) làm đốt token AI và nặng NotebookLM | **`01 lần`** | • **Lần 1 (`26/12/2026`):** Nhiều file nguồn trong Google Drive (`bluegym hanoi.md`, `_MIPEC...md`...) nặng gấp ~100 lần văn bản thuần. | Luôn tách ảnh và chữ khi chuẩn hóa nguồn đầu vào (chỉ giữ chữ + thông số sạch trong `.md` kích thước **`5–15 KB`**); lưu ảnh gốc ở thư mục riêng của PO/PM (**không yêu cầu cấp quyền Google Drive cá nhân cho AI**). |
| **`ERR-DEPLOY-STORAGE-10GB`** | Tổng dung lượng ảnh trong `public/images/` quá lớn (`44,92 MB`) nhân qua ~85–100 bản deploy chạm trần `10 GB Deployment Storage` gói Vercel Hobby | **`01 lần`** | • **Lần 1 (`28/12/2026`):** Vercel gửi email cảnh báo đầy 100% `Deployment Storage (10 GB)` và tự xóa bản deploy cũ. | 1. Mọi ảnh trước khi đưa vào `public/images/` bắt buộc nén **JPG/WebP `< 300 KB`** (tối đa `1200–1600px`), tuyệt đối không đưa ảnh Canva PNG gốc `> 1 MB` vào repo.<br>2. Theo dõi trực tiếp **Thanh Sức khỏe Hệ thống PA-A** trên `/quan-tri-bai-viet` (ngưỡng Xanh `< 20 MB`, Vàng `20–30 MB`, Đỏ `> 30 MB`) và soi đồng hồ Vercel 2 lần/tháng. |

---

## 5. HỆ SINH THÁI 7 SKILLS & TRUNG TÂM ĐIỀU HÀNH KLI EDITORIAL OS (`30/12/2026`)

1. **Định tuyến sử dụng 7 Skills nội bộ (`.agents/skills/`):**
   - `kli-pm-cms-ops` *(v3.0)*: Quy chuẩn CMS, Cache, Build-Time & Sổ khóa 6 mã lỗi.
   - `kli-exchange-ops` *(v1.0)*: Vận hành chuyên mục Ghép thẻ - Chuyển nhượng chuẩn 2C.
   - `tao-anh-kli` *(v1.0)*: Tạo/chỉnh sửa ảnh Canva-ready, linh hoạt tỉ lệ SEO & gợi ý Alt text.
   - `content-bai-viet` *(v1.0)*: Viết bài SEO `.mdoc` đúng schema (mặc định `draft`, để trống ảnh bìa).
   - `content-clb` *(v1.0)*: Chuẩn hóa dữ liệu CLB/studio mới vào `src/content/locations/<slug>.json`.
   - `content-duyet` *(v1.0)*: Cổng kiểm toán tổng Pre-Air Audit cho cả 3 collection CMS trước khi push.
   - `content-lich-tuan` *(v1.0)*: Xếp lịch tuần vào khung giờ vàng (`08:00 / 12:00 / 19:00 UTC+7`).
2. **Phân tách vai trò giữa `/keystatic` và `/quan-tri-bai-viet` (Kli Editorial OS):**
   - **`/quan-tri-bai-viet` (Kli Editorial OS — Chế độ Theo dõi & Điều phối):** Xem tổng quan tiến độ cả 3 collection, Lịch xuất bản kiểu Google Calendar, **Thanh Sức khỏe Hệ thống PA-A** (`public/images` / tổng repo / Quick Link Vercel), và **Tab `🛠️ PM/PO & Nợ Tech`** (tick việc tức thì bằng Kiến trúc Lai `pm-tech-debt.json` + `localStorage` / Google Sheet với **`0` lần Vercel Build thừa**).
   - **`/keystatic` (Keystatic Cloud — Chế độ Biên tập & Xuất bản):** Dùng khi BBT/PO cần gõ nội dung, đổi ảnh, sửa cấu hình thương hiệu (`brandSettings`), cấu hình sự kiện (`christmasLookbook`) hoặc bấm **Save** ghi commit lên GitHub.
