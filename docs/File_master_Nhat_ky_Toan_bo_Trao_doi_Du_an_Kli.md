# FILE MASTER: NHẬT KÝ TOÀN BỘ TRAO ĐỔI & TỔNG HỢP DỰ ÁN CỘNG ĐỒNG THỂ THAO KLI

- **Mã tài liệu:** `KLI-MASTER-2026-12-01`
- **Phiên bản hiện tại:** **`v3.0`** *(Khởi tạo `v1.0` ngày `01–02/12/2026` ➔ `v1.5` ngày `14/12/2026` ➔ `v2.0` ngày `21/12/2026` ➔ **`v3.0` ngày `30/12/2026`**)*
- **Ngày báo cáo:** `01/12/2026` *(Cập nhật đóng gói toàn diện V1.0 ➔ V23.1: `30/12/2026`)*
- **Người chủ trì:** PO/PM (`tuchv`)
- **Đội ngũ thực hiện:** Anh Trô (CMS), Anh Giang (Brand Governance), Em Phong (DEV), Chị Đông (Đóng gói dự án)
- **Nguồn trích dẫn đối chiếu:**
  1. Kho tri thức **NotebookLM — Cộng đồng thể thao Kli** (`https://notebook.google.com/notebook/f8a68e63-58f0-41a5-8482-2d501da25c23`, gồm 15 nguồn: `CONTENT WRITING - Danh_sach_Phong_tap_danh cho Cong dong the thao Kli`, `Docs - MÔ TẢ DỰ ÁN`, `GIAO DIỆN WEB`, `Công ty công nghệ P2.pdf`, `Phac_thao_giao_dien.pdf`, `30_Bai_Viet_SEO_Hoi_Vien_California.docx`, `File_master_Nhat_ky_Toan_bo_Trao_doi_Du_an_Kli`, 5 hồ sơ CLB `NOVA FITNESS`, `MVP Fitness`, `VINAFIT`, `GOLDEN FITNESS`, `Royal Fitness`, và 2 cơ sở `YOGA 82 MỸ ĐÌNH`, `YOGA NGUYỄN VĂN LỘC`).
  2. Kho mã nguồn **GitHub:** `https://github.com/tuchv/congdongthethaokli`
  3. Môi trường chạy thực tế **Vercel:** `https://congdongthethaokli.vercel.app` & **Keystatic Cloud:** `tuchv/congdongthethaokli`

---

## PHẦN 1: TỔNG HỢP DỰ ÁN THEO MÔ HÌNH 5W1H

### 1.1. WHAT — Dự án là gì & Đã xây dựng được những gì?
**Cộng Đồng Thể Thao Kli (KLI Sports Community)** là nền tảng web phi lợi nhuận giúp hội viên California Fitness (và người yêu thể thao) tra cứu phòng tập Gym, studio Group X, Yoga, sân Pickleball, Cầu lông, Bơi lội, Tennis uy tín cùng chính sách hỗ trợ chuyển đổi minh bạch.

**Các sản phẩm đã hoàn thiện từ khởi tạo đến hiện tại:**
- **Phiên bản V1.0 (Nền tảng tĩnh):** Trang HTML/CSS/JS thuần (`backup_legacy/index.html`, `backup_legacy/data.js`), giao diện Dark Mode thể thao hiện đại, tìm kiếm đa bộ lọc.
- **Phiên bản V0.2 (Chuyển đổi CMS):** Nâng cấp lên **Astro 5 + React + Keystatic CMS**, xây dựng chuyên mục bài viết (`/bai-viet`), trang chi tiết tích hợp **Hộp Đánh Giá & Xếp Hạng Phòng Tập (`venueReview`)** và tích hợp kết nối **Vercel + Keystatic Cloud**.
- **Phiên bản nâng cấp 02/12/2026 (Đồng bộ CMS 100% & Chuẩn hóa dữ liệu):**
  - Chuẩn hóa **15 địa điểm thực tế** từ nguồn NotebookLM vào `src/content/locations/*.json` (bao gồm 13 địa điểm từ bảng Google Sheets của Content + 2 cơ sở Yoga `82 Mỹ Đình` và `Nguyễn Văn Lộc` của Lĩnh Hoàng).
  - Đấu nối 100% trang chủ (`index.astro`), khung trang (`Layout.astro`) và trang bài viết (`[slug].astro`) đọc dữ liệu trực tiếp từ Keystatic CMS (`locations`, `posts`, `brandSettings`), xóa phụ thuộc vào file tĩnh rời rạc.
  - Bổ sung nút **`Chi tiết xem tại nhóm tập`** tự động cho các sân bãi chưa có SĐT liên hệ trực tiếp.
  - Cấu hình `vercel.json` phân tách chính sách `Cache-Control` cho HTML và tài nguyên tĩnh có hash.

### 1.2. WHY — Tại sao triển khai và nâng cấp lên CMS?
1. **Nhu cầu cộng đồng cấp thiết:** Theo tài liệu `Docs - MÔ TẢ DỰ ÁN`, khi một số trung tâm California Fitness tạm ngưng hoạt động, hàng nghìn hội viên cần nguồn thông tin minh bạch để chuyển đổi gói tập, tìm lại HLV Group X quen thuộc hoặc chuyển sang các bộ môn thay thế (Cầu lông, Pickleball, Bơi, Yoga, Dinh dưỡng tiết kiệm).
2. **Nhu cầu tự chủ của PO/PM (Non-tech):** Ở phiên bản HTML/JS cũ, mỗi lần thêm phòng tập, sửa SĐT hay đăng bài viết đều phải sửa code thủ công trong `data.js`. Việc chuyển sang **Astro + Keystatic Cloud** giúp PO/PM và Biên tập viên quản trị trực quan như Notion (tạo bài nháp, xuất bản, tải ảnh, chấm điểm đánh giá, sửa hotline/Zalo/FB) với chi phí hạ tầng **0 VNĐ**.

### 1.3. WHO — Ai tham gia & Phân công vai trò
- **PO/PM (`tuchv`):** Định hướng sản phẩm, kiểm duyệt dữ liệu nguồn, quản lý NotebookLM, phê duyệt ưu tiên và nghiệm thu sản phẩm trên Vercel.
- **Anh Trô - CMS (`Content Research & CMS Control`):** Kiểm toán dữ liệu từ NotebookLM, chuẩn hóa 15 trường phòng tập, khắc phục lỗi mất số `0` đầu SĐT, cảnh báo ưu đãi hết hạn (`30/11/2026`).
- **Anh Giang - Brand Governance (`Content & Brand Governance`):** Quản lý tính minh bạch thương hiệu, đưa toàn bộ hotline, link Zalo/FB, số liệu thống kê, khối giới thiệu và văn bản miễn trừ trách nhiệm vào `brandSettings` trên CMS.
- **Em Phong - DEV (`Developer Fullstack`):** Xây dựng kiến trúc Astro 5 + Vercel Adapter, đấu nối bộ lọc động từ CMS, thiết kế chiến lược `Cache-Control` phân tầng và quy trình kiểm tra Deploy/Header.
- **Chị Đông - Đóng gói dự án (`Knowledge & Documentation Management`):** Đóng gói File Skills chuẩn 2C, File Master chuẩn 5W1H, đồng bộ đổi tên nguồn cũ trên NotebookLM và xuất bản kiểm tra dạng PDF.

### 1.4. WHEN — Dòng thời gian chi tiết từ khởi tạo đến hiện tại
| Mốc thời gian | Sự kiện / Commit | Chi tiết thực hiện & Nguồn đối chiếu |
| :--- | :--- | :--- |
| **Trước 19/11/2026** | Khởi tạo ý tưởng & Kho nội dung | Hình thành tài liệu `Docs - MÔ TẢ DỰ ÁN`, 30 bài viết SEO, 30 bài Group X, bảng 13 phòng tập, khởi tạo repo `tuchv/congdongthethaokli` (log `Nhat_ky_Toan_bo_Trao_doi...`). |
| **24/11/2026** | Thiết kế UX/UI mới (`V1.0`) | Thiết kế lại toàn bộ giao diện *Athletic Dark* (`index.html`, `data.js`), tích hợp tìm kiếm đa bộ lọc và nhận diện `Cộng đồng Thể thao Kli`. |
| **25/11/2026** | Chuyển đổi Astro + Keystatic (`V0.2`) | PO/PM chọn Phương án 2 (Astro + Keystatic); thêm trường Đánh giá xếp hạng `venueReview`; sao lưu bản cũ vào `backup_legacy/`; sửa lỗi `[NoAdapterInstalled]` (`Fix Vercel adapter` `ed89ba4`) và lỗi OAuth 500 (`Connect Keystatic Cloud` `10ae784`). |
| **26/11/2026** | Kích hoạt Keystatic Cloud | Liên kết thành công `tuchv/congdongthethaokli` trên `keystatic.cloud` với `Primary URL: https://congdongthethaokli.vercel.app`. |
| **29/11/2026** | Xuất bản bài viết CMS đầu tiên | PO/PM tạo và xuất bản thành công bài viết `loi-ich-cua-viec-da-dang-hoa-mo-hinh-tap-luyen` trực tiếp trên `/keystatic`. |
| **01/12/2026** | Kiểm toán S.M.A.R.T & Bổ sung nguồn | Nạp bảng `CONTENT WRITING - Danh_sach_Phong_tap...` & hồ sơ CLB vào NotebookLM (15 nguồn); lập Checklist kiểm duyệt 4 vai trò. |
| **02/12/2026** | Triển khai đồng bộ & Đóng gói Master | Đổi tên nguồn NotebookLM; nạp 15 phòng tập chuẩn vào CMS; cấu hình `brandSettings`, nút `Chi tiết xem tại nhóm tập`, `vercel.json` và xuất File Skills (2C) + File Master (5W1H). |
| **03/12/2026** | Nghiên cứu đối tác GX Nguyễn Thị Định & Fix hiển thị `.mdoc` | Khảo sát trực tiếp `https://groupxstudio.vercel.app/` (12 gói tập, 41 lớp tuần `30/11–06/12`, 24 HLV); kiểm tra web thực tế `congdongthethaokli.vercel.app`; phát hiện & sửa lỗi thiếu `@astrojs/markdoc` khiến `/bai-viet` hiện `0` bài; cập nhật địa chỉ `Số 22, Ngõ 01, Nguyễn Thị Định`, SĐT `0908866393` & lên bài Draft review GX Nguyễn Thị Định. |
| **05/12/2026** | Chuyên đề Body Combat & Mở trang Tìm kiếm - Chuyển nhượng | Nạp nguồn `Content Writting - Giáo viên và Bộ môn GX.md` (17 nguồn NotebookLM); Anh Trô xuất bản 3 bài Body Combat (HLV, Cộng đồng One Movement Times City, Bộ môn) trích dẫn báo chí/chuyên trang VN; Em Phong thêm **Vote trong thân bài**, **Like/Dislike kết bài**, **CTA** và xây dựng chuyên mục **`/tim-kiem-chuyen-nhuong`** quản trị qua CMS `exchangePosts`. |

### 1.5. WHERE — Hệ sinh thái vận hành
- **Kho tri thức & Tài liệu nguồn:** Google NotebookLM (`https://notebook.google.com/notebook/f8a68e63-58f0-41a5-8482-2d501da25c23`)
- **Kho mã nguồn & Lưu trữ bài viết (Git-as-DB):** GitHub (`https://github.com/tuchv/congdongthethaokli`)
- **Nền tảng Hosting & Build tự động:** Vercel (`https://congdongthethaokli.vercel.app`)
- **Cổng quản trị nội dung (Admin UI):** Keystatic Cloud (`https://congdongthethaokli.vercel.app/keystatic`)
- **Kênh cộng đồng kết nối hội viên:** Nhóm Zalo & Facebook Group của Cộng đồng Thể thao Kli (cấu hình động trong `brandSettings`).

### 1.6. HOW — Cách thức vận hành & Cơ chế kỹ thuật
1. **Luồng xuất bản nội dung (Build-time SSG — Static Site Generation):**
   `Biên tập viên sửa/tạo bài trên /keystatic` ➔ `Keystatic Cloud commit vào GitHub main` ➔ `Vercel tự động chạy astro build lại toàn bộ nhánh main (30–60 giây)` ➔ `Xuất bản HTML tĩnh + tài nguyên hash ra Edge CDN`.
   - **Mục đích & Ý nghĩa đối với PO/PM (Cần hiểu đúng khi vận hành):**
     1. **Đồng bộ toàn trang không cần Database (Chi phí 0 VNĐ):** Vì web không thuê máy chủ SQL, mọi liên kết (Trang chủ Top 3 ghim, trang `/bai-viet`, bộ lọc, tags) được biên dịch lại cùng lúc thành các trang HTML tĩnh hoàn chỉnh nên tải tức thì và chịu được lượng truy cập cực lớn mà không sập server.
     2. **An toàn tuyệt đối cho bản đang chạy (Atomic Deployment):** Khi có bất kỳ 1 bài viết bị lỗi (ví dụ thiếu file ảnh ở `47ff41f`), Vercel sẽ **chặn bản build lỗi và giữ nguyên bản build thành công gần nhất (`a5e057a`)** đang chạy ngoài thực tế. Người dùng cuối không bao giờ thấy web bị sập hoặc trắng trang — nhưng đồng thời các bản sửa tiếp theo trên `main` cũng chưa thể lên sóng cho tới khi file lỗi đó được xử lý xong.
     3. **Bảo mật cao:** Không có cổng cơ sở dữ liệu mở ra ngoài để bị tấn công đánh cắp dữ liệu.
2. **Kiểm soát bộ nhớ đệm (Cache Strategy):**
   Áp dụng chính sách phân biệt rõ giữa **HTML** (`public, max-age=0, must-revalidate` để kiểm tra bản mới ngay sau deploy) và **Static Assets có hash** (`/_astro/*` dùng `public, max-age=31536000, immutable` để giữ tốc độ tối đa), kết hợp kiểm tra `Response Headers` thực tế sau deploy.

---

## PHẦN 2: LÀM SẠCH MỤC TIÊU S.M.A.R.T & GIẢI PHÁP 5M

### 2.1. Làm sạch các mục tiêu chưa rõ ràng theo chuẩn S.M.A.R.T
| # | Mục tiêu ban đầu | Điểm chưa rõ / Lệch pha thực tế | Mục tiêu chuẩn hóa S.M.A.R.T |
| :--- | :--- | :--- | :--- |
| **1** | Tìm phòng tập & sân bãi thay thế | Mới có 2 JSON mẫu trong CMS trong khi trang chủ đọc file tĩnh `/data.js` (nhiều SĐT/địa chỉ giả định); 2 cơ sở Yoga Mỹ Đình/Hà Đông chưa vào danh sách. | **S:** Đưa 100% danh bạ từ NotebookLM vào CMS và đọc trực tiếp trên trang chủ.<br>**M:** Hoàn thành **15 cơ sở** chuẩn hóa (13 từ Sheet + 2 Yoga).<br>**A:** Đã có đủ dữ liệu nguồn trên NotebookLM.<br>**R:** Đảm bảo người dùng nhận SĐT & địa chỉ thật.<br>**T:** Hoàn thành **02/12/2026** *(ĐÃ XONG mã nguồn, chờ đẩy GitHub)*. |
| **2** | Kết nối thông tin minh bạch & Zalo/FB | Link Zalo/FB/Hotline/Disclaimer bị gắn cứng trong code; 6 sân thiếu SĐT cần phương án hiển thị rõ ràng. | **S:** Đưa toàn bộ biến thương hiệu & disclaimer vào `brandSettings` CMS; các sân thiếu SĐT hiện nút **`Chi tiết xem tại nhóm tập`**.<br>**M:** **100%** nội dung hiển thị chỉnh sửa được trên CMS.<br>**A:** Dùng Keystatic Singleton `brandSettings`.<br>**R:** PO/PM & Biên tập viên tự cập nhật khi đổi link.<br>**T:** Hoàn thành **04/12/2026** (thay link Zalo/FB thật trên CMS). |
| **3** | Đảm bảo hiển thị nhanh bài mới & UX/UI | Trang chủ thiếu hàm lọc JS, thiếu `coverImage` ở `[slug].astro`, và chưa có hướng dẫn xử lý Cache/Build-time cho PO/PM. | **S:** Kích hoạt bộ lọc thật, hiển thị ảnh bìa, cấu hình `vercel.json` & viết quy trình kiểm tra Header/Cache trong File Skills.<br>**M:** **100%** bộ lọc hoạt động, **0** lỗi 500/404.<br>**A:** Thực hiện trong Astro 5 + Vercel.<br>**R:** So sánh bản cập nhật UX/UI & bài air chính xác.<br>**T:** Hoàn thành **02/12/2026**. |
| **4** | Xuất bản kho 60 bài SEO & Group X | Mới xuất bản 2 bài trên CMS; cần lịch biên tập rõ ràng kèm bảng điểm review. | **S:** Biên tập và xuất bản bài viết từ kho `30_Bai_Viet_SEO` & `30_Bai_Viet_Group_X` + dinh dưỡng TUNGA.<br>**M:** Đạt **15 bài Published** đợt 1 và **30+ bài** cuối tháng 12.<br>**A:** Nội dung gốc đã có sẵn trên NotebookLM.<br>**R:** Tăng trưởng SEO và giữ chân thành viên.<br>**T:** Đợt 1: **15/12/2026**; Đợt 2: **31/12/2026**. |

### 2.2. Giải pháp vận hành 5M
- **Man:** Phân vai rạch ròi 4 nhân sự chuyên trách (**Anh Trô**, **Anh Giang**, **Em Phong**, **Chị Đông**) dưới sự kiểm duyệt của **PO/PM**.
- **Machine:** Hệ sinh thái chi phí 0đ gồm **Astro 5 + Keystatic Cloud + GitHub + Vercel Edge Network + NotebookLM**.
- **Material:** 15 nguồn tri thức chuẩn hóa trên NotebookLM (danh bạ phòng tập, 60 bài viết SEO/Group X, bài dinh dưỡng, ảnh thực tế CLB).
- **Method:** Quy trình 2C trong `SKILL.md` (biên tập chuẩn hóa ➔ `Draft` ➔ `Published` ➔ Build Vercel ➔ Kiểm tra Header & Hard Reload).
- **Measurement:** Số lượng cơ sở xác thực (`15+` đợt 1 ➔ `33+` đợt 2), số bài `Published` (`15` ➔ `30+`), thời gian build Vercel (`< 60s`), `Cache-Control` đúng chuẩn theo từng loại tài nguyên.

---

## PHẦN 3: KIỂM TOÁN DỮ LIỆU & BẢNG MỤC TIÊU ƯU TIÊN

### 3.1. Kết quả làm sạch 15 địa điểm từ NotebookLM (Thực hiện bởi Anh Trô - CMS)
1. **Khôi phục số `0` đầu SĐT & chuẩn hóa địa chỉ thật:**
   - **Nova Fitness Lê Văn Lương:** `54 Lê Văn Lương, Thanh Xuân` — `0967254655` (Hotline 2: `0328370085`, ghi chú 6 cơ sở).
   - **Nova Fitness Ngô Thì Nhậm:** `20 Ngô Thì Nhậm, Hai Bà Trưng` — `0967254655` (đã sửa phân khu về `hai-ba-trung`).
   - **MVP Fitness Cầu Giấy & Nguyễn Văn Huyên:** `0367127708` (gắn trạng thái `Chờ xác minh T12` do chương trình miễn phí 30/11/2026 vừa hết hạn).
   - **VinaFit Sunshine Riverside:** `Tầng 3 tòa R2, Sunshine Riverside, Phú Thượng, Tây Hồ` — `0968515195` / `0367168888` (miễn phí đến `31/12/2026`).
   - **Golden Fitness Mễ Trì:** `Tầng 4 tháp AB, Golden Palace 99 Mễ Trì` — `0987862015` (Golden Pass đến `31/12/2026`, lưu ý hạn đăng ký gốc `30/11`).
   - **Royal Fitness Yoga & Pool:** `Tầng 4 tòa Le Capitole, 27 Thái Thịnh, Đống Đa` — `0835160555` (hỗ trợ đến 80% cả Member & PT).
2. **Bổ sung 2 cơ sở Yoga mới từ NotebookLM:**
   - **Yoga 82 Mỹ Đình (Lĩnh Hoàng):** `Tầng 2, số 82 Đường Mỹ Đình` — `0989913039` (`50.000đ/buổi`, max 12 người/lớp).
   - **Master Get Focus Yoga Nguyễn Văn Lộc (Lĩnh Hoàng):** `37 LK6A, Làng Việt Kiều Châu Âu, Hà Đông` — `0989913039` (`50.000đ/buổi`).
3. **6 địa điểm chưa có SĐT (`Group X Paul Kent`, `8Fit Phú Mỹ Hưng`, `Sân cầu lông 115 Quán Thánh`, `Sân Pickleball Long Biên`, `Bể bơi bốn mùa Times City`, `Sân Tennis Cầu Giấy`):**
   - Giao diện tự động hiển thị nút **`Chi tiết xem tại nhóm tập`** theo đúng phê duyệt của PO/PM.

### 3.2. Bảng mục tiêu ưu tiên kiểm duyệt tiếp theo
| Ưu tiên | Hạng mục công việc | Phụ trách | Trạng thái | Hạn chót |
| :--- | :--- | :--- | :--- | :--- |
| **P0** | Pull code trên GitHub Desktop (nếu có bài `29/11` trên remote) & Push bản cập nhật `02/12/2026` lên GitHub | PO/PM | ⏳ Chờ PO/PM bấm Push | **02/12/2026** |
| **P0** | Kiểm tra `Response Headers` thực tế trên Vercel sau deploy (`Cache-Control` HTML vs `/_astro/*`) | Em Phong - DEV / PO | ⏳ Sau khi deploy | **02/12/2026** |
| **P0** | Cập nhật link Zalo Group, Facebook Group, Hotline & Disclaimer thật ngay trong `/keystatic` (`Cấu Hình Chung Thương Hiệu`) | Anh Giang / PO | ⏳ Chờ nhập link thật | **04/12/2026** |
| **P1** | Xác nhận gia hạn ưu đãi T12 cho MVP & Golden Fitness; bổ sung SĐT cho 6 sân trống & upload ảnh thật từng CLB trên CMS | Anh Trô - CMS | ⏳ Đang theo dõi | **10/12/2026** |
| **P1** | Xuất bản 15 bài viết đầu tiên (SEO + Group X + Review 5 sao + Dinh dưỡng TUNGA) trên CMS | Ban Biên Tập / Anh Trô | ⏳ Sẵn sàng nguồn | **15/12/2026** |
| **P2** | Upload bản PDF/Word của `File_master_Nhat_ky_Toan_bo_Trao_doi_Du_an_Kli` lên NotebookLM sau khi PO/PM kiểm tra | Chị Đông / PO | ✅ Đã đổi tên nguồn cũ; cập nhật bổ sung `03/12/2026` | **03/12/2026** |

---

## PHẦN 4: BỔ SUNG TRÍCH DẪN ĐỐI SOÁT NGÀY 03/12/2026 (ĐỐI TÁC GROUP X NGUYỄN THỊ ĐỊNH & WEB THỰC TẾ)

### 4.1. Trích dẫn trang (URL) từ website đối tác `https://groupxstudio.vercel.app/`
1. **Trang chủ & Mục bị nhảy số khi điều hướng (`01, 02, 04, 05, 07`):**
   - Thân trang (`https://groupxstudio.vercel.app/`) có đủ 7 mục `01–07`, nhưng chỉ 5 mục gắn neo `id`: `01 Bộ môn` (`/#bo-mon`), `02 Lịch tập` (`/#lich-tap`), `04 Gói tập` (`/#goi-tap`), `05 Huấn luyện viên` (`/#hlv`), `07 Liên hệ` (`/#lien-he`). Hai mục `03 Luật chơi` và `06 Cảm nhận hội viên` không gắn `id`. Menu Drawer (`Mở menu`) đánh số `01–05` và đảo `03 HLV` lên trước `04 Gói tập`.
2. **Trang con gắn nhầm nhãn `LesMills`:**
   - Trên `https://groupxstudio.vercel.app/#bo-mon`, `Belly Dance` và `Dance Sport` thuộc nhóm `Dance & Fitness` (`Thẻ Normal · LesMills · Unlimited`, `0/tuần`), nhưng trang chi tiết tại `https://groupxstudio.vercel.app/bo-mon/belly-dance` hiển thị `LESMILLS · 14/15` và `https://groupxstudio.vercel.app/bo-mon/dance-sport` hiển thị `LESMILLS · 15/15`.
3. **Số liệu tổng hợp tuần đầu tháng 12/2026 (`30/11 – 06/12/2026`):**
   - **Top 3 gói LesMills tiết kiệm nhất:** Gói Kèm Cặp LesMills 50 lớp (`1.850.000đ` ≈ `37.000đ/lớp`), Gói Kèm Cặp LesMills 30 lớp (`1.190.000đ` ≈ `39.667đ/lớp`), Gói Linh Hoạt LesMills+ 10 lớp (`450.000đ` ≈ `45.000đ/lớp`). Gói Kèm Cặp được chia sẻ 2 người, trừ buổi theo check-in QR thực tế tại quầy.
   - **Top 5 HLV lấp đầy cao nhất:** `Kiss` (`100%` — `25/25`), `Ken` (`93.7%` — `89/95`), `Tunny` (`92.5%` — `37/40`), `K'Do` (`90.0%` — `72/80`), `Matt` (`88.0%` — `66/75`).
   - **Top bộ môn/tuần:** LesMills dẫn đầu bởi `Body Combat` (`305 lượt`) và `Body Pump` (`107 lượt`); Normal dẫn đầu bởi `Bum & Tums` (`32 lượt`), `Zumba` (`27 lượt`), `Dance Fit` (`25 lượt`).
   - **Quy tắc vận hành xác nhận bởi PO/PM:** Địa chỉ chuẩn **`Số 22, Ngõ 01, Nguyễn Thị Định`**; công bố lịch mới vào **`16:00 Thứ Bảy`** và mở web app đăng ký slot lúc **`22:00 Chủ Nhật`** hàng tuần; chưa phạt hủy cứng do trừ buổi theo check-in thực tế.

### 4.2. Trích dẫn kiểm tra thực tế `https://congdongthethaokli.vercel.app/` (03/12/2026)
- **Đã đạt:** Hiển thị đủ `15` cơ sở phòng tập từ CMS; 5 cơ sở thiếu SĐT hiển thị chuẩn nút **`Chi tiết xem tại nhóm tập`** dẫn về `https://zalo.me/g/d8pceymx51f7n3tz8gyf`; nút Facebook giữ nguyên trỏ về Zalo theo chiến lược tăng traffic đến khi đạt `100` thành viên.
- **Đã khắc phục trong bản cập nhật 03/12/2026:**
  1. Cài đặt `@astrojs/markdoc` + `markdoc.config.mjs` (sửa lỗi `/bai-viet` & trang chủ hiện `0` bài viết `.mdoc`).
  2. Chuẩn hóa `Group X Studio Nguyễn Thị Định`: bỏ `@` ở SĐT thành `0908866393`, cập nhật địa chỉ `Số 22, Ngõ 01, Nguyễn Thị Định` và tạo bài viết nháp `review-group-x-nguyen-thi-dinh-goi-lesmills-tiet-kiem.mdoc` (`status: draft`) chờ PO/PM kiểm duyệt xuất bản.

---

## PHẦN 5: CẬP NHẬT SPRINT NGÀY 05/12/2026 — CHUYÊN ĐỀ BODY COMBAT & TÌM KIẾM - CHUYỂN NHƯỢNG

### 5.1. Nội dung chuyên đề Body Combat (Anh Trô - CMS)
Dựa trên nguồn mới trên NotebookLM (`Content Writting - Giáo viên và Bộ môn GX.md` — tổng **17 nguồn**) kết hợp trích dẫn từ chuyên trang/báo chí Fitness uy tín Việt Nam (*VnExpress, ELLE Man, Báo Tiền Phong, Elite Fitness, CITIGYM, Les Mills Asia Pacific, KingSport, Okachi*), đã hoàn thiện **3 bài viết** tại `src/content/posts/`:
1. **`huan-luyen-vien-body-combat-viet-nam-vi-sao-lop-luon-chay-slot.mdoc`** *(Chủ đề Huấn luyện viên: Max, Ken, Top, Aka, K'Do, Matt, KenT & tiêu chuẩn Les Mills Asia Pacific)*.
2. **`cong-dong-one-movement-va-su-kien-body-combat-ngoai-troi-times-city.mdoc`** *(Chủ đề Hoạt động cộng đồng: sự kiện 9h30 sáng CN 29/11 miễn phí 100% tại sân khấu gỗ P7–P8 Times City với >80 hội viên)*.
3. **`body-combat-les-mills-tai-sao-la-bo-mon-dot-calo-va-giu-nhiet-so-1.mdoc`** *(Chủ đề Bộ môn: 7 môn võ, không đối kháng, đốt ~740 kcal/buổi, 305 lượt đăng ký/8 buổi tại Yên Hòa, danh sách phòng tập Hà Nội & TP.HCM)*.

### 5.2. Nâng cấp Tính năng Tương tác & Không gian Tìm kiếm - Chuyển nhượng (Em Phong - DEV)
1. **Tương tác trong bài viết (`VotePoll.astro` & `[slug].astro`):**
   - Khối **Vote bình chọn HLV / Bộ môn yêu thích** đặt trực tiếp trong thân bài (hỗ trợ chèn linh hoạt từ Keystatic Block Editor qua thẻ `votePoll`, lưu trạng thái trên `localStorage` người dùng).
   - Khối **Like / Dislike** cuối bài viết + nút **CTA dẫn sang `/tim-kiem-chuyen-nhuong`**.
2. **Chuyên mục mới `/tim-kiem-chuyen-nhuong` (`src/pages/tim-kiem-chuyen-nhuong.astro` & Collection `exchangePosts`):**
   - Cho phép người dùng tìm kiếm, lọc theo loại nhu cầu (*Ghép thẻ Kèm Cặp*, *Chuyển nhượng thẻ*, *Ghép lịch/sân*), và bấm **"➕ Đăng Tin Mới"** để sinh mẫu tin chuẩn 5W1H (1-click copy & mở nhóm Zalo BQT duyệt đăng).
   - Quản trị hoàn toàn bằng CMS Keystatic (`src/content/exchange/*.json`) với 3 tin mẫu minh bạch khởi tạo sẵn.

---

## PHẦN 6: KIỂM TOÁN HỆ THỐNG & SỬA LỖI BUILD NGÀY 06/12/2026

1. **Nguyên nhân vì sao 7 commit (`47ff41f` ➔ `62799e6`) lỗi & web chưa cập nhật sửa đổi của Biên tập viên:**
   - Bản build xanh cuối cùng trên web thực tế (`https://congdongthethaokli.vercel.app/bai-viet`) đang dừng ở `a5e057a` (`02:48 sáng 05/12`, có 6 bài viết).
   - Tại commit `47ff41f` (`03:03 sáng 05/12`), Biên tập viên chèn ảnh `Communications Sport thumbnail SEO (2).jpg` vào **giữa thân bài** số 1 (`huan-luyen-vien-body-combat-va-nhung-lop-day-luon-chay-slot-sau-ngay-california-dong-cua.mdoc`). Vì `keystatic.config.ts` thiếu cấu hình `images` cho `fields.document`, đường dẫn ảnh tương đối bị lỗi (`![](Communications%20Sport%20thumbnail%20SEO%20\(2\).jpg)`).
   - Dù buổi chiều `05/12` Biên tập viên có 4 lần lưu mới (`6add36e`–`62799e6`), các lần sửa đó nằm ở bài `cong-dong-one-movement-and...` nên **dòng ảnh lỗi trong bài số 1 trên `main` vẫn còn nguyên**, khiến mọi build đều sập (`0/4`) và Vercel tự động giữ nguyên bản cũ `a5e057a`.
2. **Khắc phục triệt để từ Em Phong - DEV:**
   - Đã bổ sung `images: { directory: 'public/images/posts/content', publicPath: '/images/posts/content/' }` vào `fields.document` trong `keystatic.config.ts` để Biên tập viên kéo thả ảnh vào giữa thân bài thoải mái mà không gặp lỗi build.
3. **Kiểm toán minh bạch từ Chị Đông (Các điểm cần PO/PM chốt):**
   - Mọi bài viết do AI/Anh Trô soạn thảo mới từ nay bắt buộc để **`status: draft`** chờ PO/PM duyệt, **không tự ý `published`**, không tự điền `venueReview` giả định khi không phải bài review CLB, và **rà soát 3 tin mẫu `src/content/exchange/*.json`** (ẩn/chuyển `closed` hoặc thay bằng tin thật) để giữ cam kết minh bạch tuyệt đối.

---

## PHẦN 7: SỔ LƯU VẾT LỖI & SỐ LẦN LẶP LẠI (CHỊ ĐÔNG — INCIDENT & RECURRENCE LOG)

> **Nguyên tắc quản trị chất lượng của PO/PM (14/12/2026):** Mọi lỗi cùng bản chất/cơ chế cốt lõi phải được **gắn mã họ lỗi và đếm rõ số lần lặp lại**, phân tích nguyên nhân vì sao tài liệu cũ chưa chặn được và khóa cứng bằng tiêu chí kiểm toán tự động để không tái diễn.

### 7.1. Bảng theo dõi số lần lặp lại theo Họ Lỗi

| Mã họ lỗi | Bản chất cốt lõi | Số lần lặp lại | Lịch sử các lần xảy ra | Tầng gãy kỹ thuật | Trạng thái khóa lỗi |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **`ERR-IMG-PATH`** | **Sai lệch chuẩn đường dẫn ảnh do Keystatic quản lý** *(đường dẫn ảnh trong file `.mdoc`/`.json` không khớp cấu trúc thư mục `directory` + `publicPath` + `<slug>` mà Keystatic/Astro yêu cầu)* | **`02 lần`** | • **Lần 1 (`05–06/12/2026`):** Ảnh chèn giữa thân bài (`fields.document`) dùng tên có khoảng trắng & ngoặc đơn `Communications Sport thumbnail SEO (2).jpg`, thiếu cấu hình `images` cho `fields.document`.<br>• **Lần 2 (`12/12 ➔ phát hiện 14/12/2026`):** Ảnh đại diện (`fields.image` — `coverImage` của 10 bài lên lịch & `avatarImage` của 3 tin Ghép thẻ) bị **gán chéo đường dẫn ảnh của bài khác** thay vì nằm trong thư mục riêng `public/images/<collection>/<slug>/<fieldName>.jpg`. | • **Lần 1:** Lưu được trên Keystatic nhưng **sập Vercel Build** (`npm run build exited with 1`, ảnh hưởng 7 commit liên tiếp).<br>• **Lần 2:** Vercel Build vẫn xanh, nhưng khi bấm **Save trên Keystatic Cloud** bị **GitHub GraphQL từ chối** (`A path was requested for deletion which does not exist`). | **Đã khóa cứng cả 2 nhánh (`fields.document` + `fields.image`) ngày `14/12/2026`** |
| **`ERR-MDOC-LOOSE-LIST`** | **Danh sách rời (Loose List) chứa `paragraph` bên trong mục danh sách** *(khi có dòng trắng ngăn giữa các mục `1.` / `-` trong `.mdoc`, Markdoc parse `item ➔ paragraph ➔ inline`, vượt quá phạm vi hỗ trợ của bộ parser `fields.document` trong `@keystatic/core@0.5.43`)* | **`01 lần`** | • **Lần 1 (`21/12/2026`):** Bài `chan-dung-maika-hang-phan-founder-8fit-studio-va-hanh-trinh-les-mills.mdoc` sau khi biên tập và lưu trên Keystatic Cloud (commit `310de3f`) phát sinh dòng trắng giữa 3 mục đánh số `1.` / dòng trắng / `1.` / dòng trắng / `1.` (dòng 44–48). | Mở lại bài trên Keystatic Cloud bị lỗi chặn hiển thị & lưu: `Error: Field validation failed: content: Unexpected error: Error: Unknown inline node type: paragraph` (phát sinh trực tiếp tại `Thinkmill/keystatic` ➔ `packages/keystatic/src/form/fields/document/markdoc/from-markdoc.ts`, dòng 91 & 165–174). | **Đã vá file, bổ sung script `scripts/validate-cms-content.mjs` & quy tắc biên tập ngày `21/12/2026`** |
| **`ERR-SCHEMA-ENUM`** | **Giá trị trường `fields.select` trong file `.mdoc`/`.json` nằm ngoài danh sách `options` khai báo trong `keystatic.config.ts`** | **`01 lần`** | • **Lần 1 (`21/12/2026`):** 10 bài viết mới tạo trực tiếp bằng file (BlueGym, 8Fit, MIPEC) ghi `venueReview.overallRating: '4.9' / '4.8' / '4.7'` trong khi `keystatic.config.ts` chỉ cho phép 5 mức `'5.0'`, `'4.5'`, `'4.0'`, `'3.5'`, `'3.0'`. | Mở bài trên Keystatic Cloud báo `Error: Field validation failed: venueReview.overallRating: Must be a valid option` và chặn bấm Save. | **Đã chuẩn hóa toàn bộ 10 bài về `'5.0'` & khóa tự động mọi `fields.select` trong `scripts/validate-cms-content.mjs` ngày `21/12/2026`** |
| **`ERR-BODY-IMG-COLLISION`** | **Đụng tên file ảnh mặc định (`image.png`) khi dán ảnh trực tiếp (`Ctrl+V`) vào thân bài Keystatic** *(trình duyệt đặt tên ảnh clipboard giống nhau, ghi đè byte ảnh cũ và bị trình duyệt giữ cache ảnh cũ)* | **`01 lần`** | • **Lần 1 (`22/12/2026`):** Ban Biên Tập nhiều lần cố đổi ảnh thân bài `chan-dung-maika...mdoc` bằng dán ảnh trực tiếp nhưng giao diện vẫn hiện ảnh cũ. | Ảnh cũ không đổi dù đã bấm Save hoặc vô tình đè lên ảnh khác trong cùng thư mục bài. | **Đã khóa quy trình trong `/content-duyet` & `kli-pm-cms-ops`: luôn lưu ảnh bằng tên file mới không dấu (vd: `maika-02.jpg`) trước khi chọn chèn, cấm dán trực tiếp `Ctrl+V`** |
| **`ERR-BASE64-MD`** | **Phình dung lượng file `.md` gấp ~100 lần do xuất trực tiếp từ Google Docs có nhúng ảnh** *(Google Docs chuyển ảnh thành chuỗi ký tự Base64 `700 KB – 1,5 MB`/file khi tải dạng Markdown)* | **`01 lần`** | • **Lần 1 (`26/12/2026`):** Rà soát kho nguồn Google Drive phát hiện hàng loạt file `.md` (`bluegym hanoi.md` 1,5 MB, `_MIPEC...md` 1,3 MB, `GOLDEN FITNESS.md` 747 KB...) chứa ảnh Base64 gây đốt token AI và làm nặng NotebookLM. | Tràn quota token khi AI đọc nguồn, tăng thời gian phân tích và nhiễu tri thức sạch trong NotebookLM. | **Đã ban hành Pipeline "Dữ liệu Sạch 3 Tầng" (`ke_hoach_toi_uu_nguon_noi_dung_va_luu_tru_thang_01_2027.md`): tách ảnh khỏi chữ, file `.md` chuẩn chỉ `5–15 KB`** |
| **`ERR-DEPLOY-STORAGE-10GB`** | **Tràn 100% hạn mức `Vercel Deployment Storage (10 GB)` do ảnh chưa nén lặp lại qua ~85–100 bản build** *(mỗi bản deploy lưu trọn bộ ảnh `public/images/` nặng `44,92 MB`)* | **`01 lần`** | • **Lần 1 (`28/12/2026`):** Vercel gửi email cảnh báo đạt 100% `10 GB Deployment Storage`, tự động xóa các bản deploy cũ (website vẫn chạy bình thường, không gián đoạn). | Không mất dịch vụ ngay nhưng mất lịch sử Rollback cũ và chạm ngưỡng gói miễn phí quá sớm. | **Đã nén toàn bộ 28 ảnh `> 500 KB` ngày `28/12/2026` (`39,01 MB ➔ 4,54 MB`, giảm `-88,3%`; tổng `public/images/` còn `10,23 MB`) + gắn Thanh `🩺 Sức khỏe Hệ thống` trên `/quan-tri-bai-viet` (`29/12/2026`)** |

### 7.2. Phân tích thẳng thắn: Vì sao Lần 2 vẫn xảy ra dù đã có File Master & Skills?
1. **Khoảng trống phạm vi của tài liệu cũ (trước `14/12/2026`):**
   - Phần 6 (`06/12/2026`) và `SKILL.md` mục `2.2` trước đây **chỉ mới khóa nhánh lỗi #1 (ảnh chèn giữa thân bài — `fields.document`)**, chưa ghi rõ quy tắc thư mục riêng theo `<slug>` cho **nhánh lỗi #2 (ảnh đại diện ở frontmatter/JSON — `fields.image`)**.
2. **Thao tác tạo bài hàng loạt trực tiếp bằng file (bypass giao diện Keystatic):**
   - Khi tạo 10 bài lên lịch (`12/12/2026`) và 3 tin Ghép thẻ (`09/12/2026`) trực tiếp trong code, DEV/Content đã tái sử dụng đường dẫn ảnh của bài cũ để tránh trùng file vật lý mà bỏ qua cơ chế quản lý xóa-ghi theo `<slug>` của Keystatic Cloud.
3. **Thiếu tiêu chí kiểm toán trong script trước khi bàn giao:**
   - Script kiểm toán ngày `12/12/2026` mới chỉ kiểm tra *file ảnh có tồn tại trên ổ đĩa hay không* (`Test-Path`), **chưa kiểm tra điều kiện bắt buộc `coverImage` phải bắt đầu bằng `/images/posts/<chính-slug-bài-đó>/`** (và `avatarImage` bằng `/images/exchange/<chính-slug-tin-đó>/`).

### 7.3. Cam kết khóa cứng (Không cho phép lặp Lần 3) & Ghi nhận xác minh `14/12/2026`
- **Xác minh thực tế trên `main` (`14/12/2026`):**
  - Sau khi push commit `3b9bb07` (`14:59:55`), nếu tab trình duyệt Keystatic vẫn mở sẵn từ commit cũ `07e9b84`, state `initialFiles` bị lưu cache trong trình duyệt (lỗi upstream của `@keystatic/core` ghi nhận tại `Thinkmill/keystatic#1627` & `PR #1686`: `parseEntry` ghi đường dẫn ảnh lỗi vào `usedFiles` trước khi kiểm tra tồn tại) khiến thao tác bấm **Save** lúc `15:06` tiếp tục báo `[GraphQL] A path was requested for deletion which does not exist as of commit oid '3b9bb07...'`.
  - Sau khi tải lại trang Keystatic mới từ `main`, commit `66f7b99` (`15:14:16`, đổi tên bài sang `group-x-nguyen-thi-dinh-tung-goi-tap-150k-tap-luyen-khong-gioi-han-trong-ngay` & thay ảnh bìa mới) đã **lưu thành công 100%** qua `keystatic-cloud[bot]`.
  - Đã chủ động đồng bộ thêm đường dẫn ảnh chèn thân bài của `huan-luyen-vien-body-combat-va-nhung-lop-day-luon-chay-slot-sau-ngay-california-dong-cua.mdoc` vào đúng thư mục `<full-slug>` dưới `public/images/posts/content/` để phòng lỗi khi sửa bài cũ này.
- **Quy tắc khóa cứng bắt buộc:**
  1. Bổ sung quy tắc bắt buộc cho **cả 2 loại trường ảnh (`fields.image` & `fields.document`)** và **Checklist kiểm toán đường dẫn ảnh theo `<slug>`** vào `.agents/skills/kli-pm-cms-ops/SKILL.md` (Mục 2.2 & Mục 4).
  2. Từ `14/12/2026`, mọi đợt tạo/sửa file `.mdoc`/`.json` trực tiếp ngoài giao diện Keystatic **BẮT BUỘC** chạy kiểm tra `url.StartsWith("/images/<collection>/<own-slug>/")` + `Test-Path` đạt 100% trước khi bàn giao PO/PM push lên GitHub.
  3. **Quy tắc thao tác trình duyệt cho Biên tập viên:** Sau mỗi lần push code từ GitHub Desktop, **BẮT BUỘC bấm `Ctrl + Shift + R` (Hard Reload) hoặc mở lại tab `/keystatic` mới** trước khi chỉnh sửa và bấm **Save** để xóa hoàn toàn `initialFiles` cũ trong bộ nhớ trình duyệt.

### 7.4. Ghi nhận & Đánh giá lỗi mới `ERR-MDOC-LOOSE-LIST` (`21/12/2026`)
- **Hiện tượng:** Sau khi Ban Biên Tập chỉnh sửa bài `chan-dung-maika-hang-phan-founder-8fit-studio-va-hanh-trinh-les-mills.mdoc` trên Keystatic Cloud (commit `310de3f`), lần mở/lưu tiếp theo báo `Error: Field validation failed: content: Unexpected error: Error: Unknown inline node type: paragraph`.
- **Nguyên nhân gốc đã xác minh từ mã nguồn `Thinkmill/keystatic`:**
  - Trong `packages/keystatic/src/form/fields/document/markdoc/from-markdoc.ts` (dòng 165–174), trường `fields.document` (trình soạn thảo Slate đời cũ của `@keystatic/core@0.5.43`) giả định cứng rằng mọi mục danh sách (`item`) là **tight list** (không có dòng trắng ngăn cách) với con đầu tiên `node.children[0].type === 'inline'`, rồi truyền thẳng vào `inlineFromMarkdoc` ➔ `inlineNodeFromMarkdoc` (dòng 91).
  - Khi danh sách đánh số ở dòng 44–48 của bài Maika có **dòng trắng ngăn giữa các mục** (`1. ...\n\n1. ...\n\n1. ...`), Markdoc phân tích theo chuẩn CommonMark **loose list** thành `item ➔ paragraph ➔ inline` ➔ `node.children[0].type === 'paragraph'` khiến dòng 91 ném lỗi `Unknown inline node type: paragraph`.
- **Đánh giá mức độ & Khắc phục:**
  - **Mức độ:** Trung bình (chỉ chặn mở/sửa bài đó trong `/keystatic`, không làm sập Vercel Build và chỉ xảy ra duy nhất ở `1/32` bài viết).
  - **Khắc phục ngay (`21/12/2026`):** Xóa 2 dòng trắng ngăn giữa mục `1.`–`2.`–`3.` trong `chan-dung-maika...mdoc`, chuẩn hóa lại thành tight list liền dòng, rà toàn bộ `32/32` bài đạt `0` lỗi và tạo script kiểm toán `scripts/validate-cms-content.mjs`.
  - **Khuyến nghị dài hạn (Đợt nâng cấp Tháng 01/2027):** Cân nhắc nâng cấp trường `content` từ `fields.document` (Slate cũ) sang `fields.markdoc` (ProseMirror mới của Keystatic) trên nhánh preview riêng để triệt tiêu tận gốc giới hạn parser danh sách lỏng của Slate.

### 7.5. Ghi nhận 3 mã lỗi mới & biện pháp khóa cứng (`22–29/12/2026`)
1. **`ERR-BODY-IMG-COLLISION` (`22/12/2026`):** Khi BBT dán ảnh từ clipboard (`Ctrl+V`) vào thân bài Keystatic, ảnh bị ghi tên mặc định trùng lặp `image.png`, dẫn đến đè ảnh cũ và trình duyệt giữ cache ảnh cũ. Khắc phục bằng quy ước đặt tên file duy nhất có hậu tố (`ten-bai-01.jpg`, `ten-bai-02.jpg`) và kiểm tra bắt buộc qua `/content-duyet`.
2. **`ERR-BASE64-MD` (`26/12/2026`):** Các file `.md` xuất trực tiếp từ Google Docs chứa chuỗi ảnh Base64 đẩy dung lượng từ `5–15 KB` lên `700 KB – 1,5 MB`, làm phình token và chậm NotebookLM. Khóa quy trình bằng kiến trúc **Dữ liệu Sạch 3 Tầng** (chữ riêng, ảnh riêng) mà **không cần cấp quyền Google Drive cá nhân cho AI**.
3. **`ERR-DEPLOY-STORAGE-10GB` (`28/12/2026`):** Vercel cảnh báo chạm trần `10 GB Deployment Storage` (gói Hobby) do `public/images/` nặng `44,92 MB` nhân lên qua gần 100 lần deploy (không phải đầy 100 GB GitHub). Ngày `28/12/2026`, toàn bộ 28 ảnh `> 500 KB` đã được nén chuẩn web giảm `-88,3%` (tổng thư mục ảnh còn `10,23 MB`), đồng thời ngày `29/12/2026` triển khai **Thanh Sức khỏe Hệ thống PA-A** trực tiếp trên `/quan-tri-bai-viet`.

---

## PHẦN 8: TỔNG KẾT TIẾN HÓA WEBSITE V1.0 ➔ V23.1 & LỊCH SỬ PHIÊN BẢN MASTER / SKILLS (`30/12/2026`)

### 8.1. Hiện trạng tài sản số của dự án tại mốc `30/12/2026` (`V23.1`)
- **Kho nội dung (`src/content/`):** `38` bài viết `.mdoc` (`posts`), `21` hồ sơ phòng tập/CLB `.json` (`locations`), `6` tin Ghép thẻ - Chuyển nhượng (`exchange`), `1` danh sách công việc & nợ kỹ thuật `ops/pm-tech-debt.json` (`11` đầu việc thuộc `7` kế hoạch).
- **Hệ sinh thái trang & công cụ (`src/pages/`):** `10` tuyến trang & API (`/`, `/tim-phong-tap`, `/tim-phong-tap/[slug]`, `/bai-viet`, `/bai-viet/[slug]`, `/bai-viet/su-kien-giang-sinh`, `/tim-kiem-chuyen-nhuong`, `/moi-luc-moi-noi`, `/quan-tri-bai-viet`, `/api/calendar.ics`).
- **Hạ tầng & Dung lượng:** Chi phí vận hành **`0 VNĐ/tháng`** (Astro 5.4.2 SSG + Vercel Hobby + Keystatic Cloud + GitHub Actions + Google Apps Script); `public/images/` đạt mức xanh an toàn **`10,23 MB / 30 MB`**.

### 8.2. Tóm tắt 5 chặng nâng cấp chính từ `V1.0` đến `V23.1` (`24/11 – 30/12/2026`)
| Chặng | Phiên bản | Mốc thời gian | Nâng cấp đột phá |
| :--- | :--- | :--- | :--- |
| **Chặng 1: Nền móng CMS** | `V1.0 ➔ V4.0` | `24/11 – 03/12/2026` | Từ HTML tĩnh sang Astro 5 + Keystatic Cloud + Vercel; chuẩn hóa 15 CLB đầu tiên, tách `brandSettings`, cấu hình `vercel.json` phân tầng Cache. |
| **Chặng 2: Tương tác & Ghép thẻ 2C** | `V5.0 ➔ V9.0` | `05/12 – 10/12/2026` | Ra mắt `VotePoll`, Like/Dislike, chuyên mục `/tim-kiem-chuyen-nhuong` chuẩn 2C (Slide 05, ẩn SĐT, quy tắc 20 ngày, Google Sheet CSKH), thanh Mobile Bottom Bar & tối ưu kết quả tìm kiếm ngay dưới ô tìm. |
| **Chặng 3: Tự động hóa & Editorial OS** | `V10.0 ➔ V18.0` | `12/12 – 18/12/2026` | Tính năng hẹn giờ `status: scheduled` + GitHub Actions tự động chuyển `published`; nâng cấp `/quan-tri-bai-viet` thành **Kli Editorial OS** chuẩn Notion + Google Calendar; đại tu Trang chủ tông sáng phân cấp Cấp 1–4 chuẩn Les Mills & sửa lỗi lắc ngang Mobile. |
| **Chặng 4: Hệ sinh thái Skills & Lookbook** | `V19.0 ➔ V21.5` | `21/12 – 24/12/2026` | Ra mắt bộ 4 lệnh Content (`/content-bai-viet`, `/content-clb`, `/content-duyet`, `/content-lich-tuan`) & `validate-cms-content.mjs`; ra mắt **Christmas Lookbook '26** (`/bai-viet/su-kien-giang-sinh`) với giao diện kép PC (`88events`) / Mobile (Google Photos), Keystatic Live Preview và gửi nhiều ảnh trên iPhone **không cần đăng nhập Google**. |
| **Chặng 5: App 4 giây & Khóa hạ tầng 0đ** | `V22.0 ➔ V23.1` | `25/12 – 29/12/2026` | Ra mắt tiện ích **Mọi lúc Mọi nơi** (`/moi-luc-moi-noi`, tông Đỏ+Trắng MISA, tạo `.ics` trên máy chống DDoS, sửa note, lưu trữ 7 ngày, phân vùng 4 kịch bản người dùng); nén 28 ảnh nặng giảm `-88,3%`; nâng cấp Kli Editorial OS PA-A thêm Thanh Sức khỏe Hệ thống & Tab `PM/PO & Nợ Tech`. |

### 8.3. Lịch sử cập nhật File Master & Bộ 7 Skills Antigravity tính đến `30/12/2026`
- **File Master chính (`docs/File_master_Nhat_ky_Toan_bo_Trao_doi_Du_an_Kli.md`):** `v1.0` (`02/12`) ➔ `v1.5` (`14/12` — mở Sổ lưu vết lỗi Phần 7) ➔ `v2.0` (`21/12` — khóa `ERR-MDOC-LOOSE-LIST` & `ERR-SCHEMA-ENUM`) ➔ **`v3.0` (`30/12/2026` — khóa đủ 6 mã lỗi & tổng kết toàn trình V1.0–V23.1)**.
- **File Master chuyên đề (`docs/Master_Mini_Project_Chuyen_Nhuong_Kli.md`):** `v1.0` (`09/12/2026`) — đặc tả vận hành Mini-project Chuyển nhượng 2C.
- **Bộ 7 Skills đang kích hoạt trong `.agents/skills/`:**
  1. `kli-pm-cms-ops` (`v1.0` `02/12` ➔ `v2.0` `14/12` ➔ `v2.5` `21/12` ➔ **`v3.0` `30/12/2026`**) — Quy chuẩn vận hành CMS, Cache & Sổ khóa 6 mã lỗi.
  2. `kli-exchange-ops` (`v1.0` `09/12/2026`) — Vận hành Ghép thẻ - Chuyển nhượng chuẩn 2C.
  3. `tao-anh-kli` (`v1.0` `16/12/2026`) — Xuất ảnh Canva-ready linh hoạt tỉ lệ, tông sáng/tối & chuẩn Alt SEO.
  4. `content-bai-viet` (`v1.0` `21/12/2026`) — Xuất bài SEO `.mdoc` chuẩn schema, mặc định `draft`, trống ảnh bìa.
  5. `content-clb` (`v1.0` `21/12/2026`) — Chuẩn hóa hồ sơ phòng tập `.json` lọc Cấp 2–3.
  6. `content-duyet` (`v1.0` `21/12/2026`) — Cổng kiểm toán Pre-Air Audit cho cả 3 collection CMS.
  7. `content-lich-tuan` (`v1.0` `21/12/2026`) — Phân bổ bài vào khung giờ vàng & đồng bộ `Kli Editorial OS`.
