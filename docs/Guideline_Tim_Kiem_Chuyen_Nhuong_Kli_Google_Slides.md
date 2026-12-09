<!--
HƯỚNG DẪN CHUYỂN NHANH SANG GOOGLE TRÌNH BÀY (GOOGLE SLIDES):
1. Mỗi slide được ngăn cách rõ bằng dấu `---` và tiêu đề `# SLIDE X: ...` (tổng 12 Slides chuẩn tỷ lệ 16:9).
2. Có 3 ảnh minh họa chuẩn 1600x900 đi kèm trong thư mục `docs/images/`:
   - `./images/kli-guideline-flow.png`
   - `./images/kli-homepage-popup-mockup.png`
   - `./images/kli-mobile-exchange-form-mockup.png`
3. Cách đưa vào Google Slides nhanh nhất:
   - Cách A (Tiện ích mở rộng / Markdown): Dùng add-on "SlidesAI" / "Docs to Slides" hoặc paste từng block giữa 2 dấu `---` vào từng slide 16:9 (khung Tiêu đề + 2 cột Nội dung / Bảng), rồi kéo-thả 3 ảnh PNG từ `docs/images/` vào Slide 4, Slide 8, Slide 10.
   - Cách B (Tự động 100%): Import các bảng Markdown vào Google Docs -> Dùng menu File / Extensions tạo Slides, giữ nguyên bảng biểu & ghi chú diễn giả (`Speaker Notes`).
-->

# SLIDE 1: TRANG BÌA — GUIDELINE VẬN HÀNH HẠNG MỤC "TÌM KIẾM & CHUYỂN NHƯỢNG"

**CỘNG ĐỒNG THỂ THAO KLI (KLI SPORTS)**  
**Chuyên đề:** Chuẩn hóa Cơ chế Khớp Lệnh Bán · Rà Soát Hợp Đồng Đối Tác · Thiết Kế Pop-up Trang Chủ & Form CSKH Mobile-First  

- **Ngày lập báo cáo:** `07/12/2026`
- **Phạm vi đối chiếu:** Tiêu chuẩn `Cộng đồng thể thao Kli - Hạng mục Tìm kiếm & Chuyển nhượng` + 3 tài liệu đối tác trong NotebookLM:
  1. `CALIFORNIA - MBS-MSCT-2508-000583 (1).pdf` (6 trang — Hợp đồng `PREMIER 2025`)
  2. `ELITE FITNESS - HĐ MẪU 24 THANG.pdf` (5 trang — Hợp đồng `Passport 24`)
  3. `SO SÁNH HỢP ĐỒNG.md` (13 tiêu chí đối chiếu cập nhật `07/12/2026`)
- **Nhóm phối hợp thực hiện:**
  - **Anh Giang (Brand Governance & Ops):** Cơ chế vận hành song phương, tối ưu điều khoản ngắn hạn/lần đầu, lá chắn pháp lý & lưu vết giao dịch.
  - **Anh Trô (Content & CMS Control):** Rà soát nguồn tin quá hạn, đề xuất bổ sung danh bạ & chuẩn hóa biên tập theo Guideline.
  - **Em Phong DEV (Fullstack UX/UI):** Pop-up trang chủ cấu hình từ Keystatic CMS, tối ưu Mobile-First (Non-Tech) & Form thu thập Data CSKH.

> **Speaker Notes:** Slide mở đầu trình bày mục tiêu dự án: biến trang `/tim-kiem-chuyen-nhuong` từ một bảng tin thủ công copy-paste Zalo thành một quy trình kết nối minh bạch, tôn trọng quy định các CLB đối tác, bảo vệ pháp lý cho Kli và lưu vết 100% dữ liệu Bên Bán – Bên Mua.

---

# SLIDE 2: BỨC TRANH PHÁP LÝ — ĐỐI CHIẾU 3 NGUỒN HỢP ĐỒNG MẪU (NOTEBOOKLM)

| Tiêu chí đối chiếu | California Fitness (`PREMIER 2025` - HĐ `MBS-MSCT-2508-000583`) | Elite Fitness (`Passport 24` - HĐ `C/PNT/2026/OCT/172`) | Ý nghĩa với Guideline Kli |
| :--- | :--- | :--- | :--- |
| **Pháp nhân & Thời hạn** | Công ty TNHH TT TDTH & Yoga California - CN HN · **36 tháng** (`11/09/2025`), phí `14.400.000đ` (VAT). | Công ty CP Lifestyle Việt Nam · **24 tháng** (`27/10/2026 – 26/10/2028`), phí `21.600.000đ` (VAT). | Phân loại rõ gói dài hạn cần chuyển nhượng/chuyển đổi vs gói ngắn hạn. |
| **Cấu trúc giá & Hoàn phí** | Tách 2 khoản: **Gói Ban Đầu `3.750.000đ`** (hạn 1 tháng `11/09–08/10/2025`) + **Phí Luyện Tập `10.650.000đ`**. | Gói gộp `21.600.000đ`; cam kết **hoàn 100% phí chưa dùng trong 30 ngày** nếu CLB đóng cửa / dời `> 10 km` / bệnh lý nặng. | Khi định giá chuyển nhượng California, phải trừ phần Gói Ban Đầu đã hết hạn 1 tháng. |
| **Chuyển nhượng & Đóng băng** | Có ô `Khoản chuyển nhượng (VND) / từ hợp đồng số` & phần **Chuyển đổi hạng thẻ** (làm mất ưu đãi gia hạn `4.900.000đ/năm`). | Ghi rõ: **`1 lần chuyển nhượng thẻ miễn phí cho người thân trong gia đình`** + **`6 tháng đóng băng miễn phí (3 tháng/năm)`**. | Elite ưu tiên đóng băng 6 tháng hoặc chuyển người thân miễn phí; California dùng cơ chế chuyển đổi/sang tên. |
| **Tài liệu quy định chi tiết** | Dẫn chiếu **Phụ Lục 1 (`Cẩm Nang Hội Viên`)** — *không đính kèm trong PDF 6 trang*. | Dẫn chiếu **`Nội quy Câu lạc bộ`** — *không đính kèm trong PDF 5 trang*. | **Khoảng trống cần kiểm chứng tại quầy CLB** trước khi chốt giao dịch. |

> **Speaker Notes:** Điểm mấu chốt từ `SO SÁNH HỢP ĐỒNG.md`: California tập trung chia tách tài chính để giảm nghĩa vụ hoàn tiền; Elite tập trung kiểm soát vận hành (CCTV 24/24, CCCD khách tập thử Privilege/SPM, bảo vệ người tiêu dùng dễ bị tổn thương). Cả 2 hợp đồng mẫu đều dẫn chiếu phụ lục ngoài khi nói tới phí sang tên thương mại.

---

# SLIDE 3: PHÁT HIỆN QUAN TRỌNG VỀ ĐIỀU KHOẢN "LẦN ĐẦU" & "CHƯA TỪNG TẬP"

Để **không đưa ra giả định chưa kiểm chứng** (tuân thủ nguyên tắc minh bạch của PO/PM), Guideline Kli tách bạch rõ 2 lớp thông tin:

### 1. Điều khoản ĐÃ XÁC THỰC trực tiếp trên 2 Hợp đồng mẫu
- **Elite Fitness (`Passport 24`):**
  - Hợp đồng chỉ xác nhận miễn phí **`01 lần`** chuyển nhượng **trong phạm vi người thân gia đình** (`Only transfer between family members`).
  - Đối với khách đi kèm (`Privilege`: tối đa **02 lần tập thử trong 03 tháng**; `SPM`: 01 người thân cố định/ngày), điều kiện bắt buộc trên hợp đồng là **`≥ 15 tuổi` và `chưa phải là hội viên`**, xuất trình CCCD tại lễ tân.
- **California Fitness (`PREMIER 2025`):**
  - Hợp đồng có cơ chế **Chuyển đổi hạng thẻ** (chấm dứt hợp đồng cũ từ Ngày hiệu lực, không áp dụng giá gia hạn thường niên `4.900.000đ/năm`) và dòng ghi nhận `Khoản chuyển nhượng (VND) từ hợp đồng số`.

### 2. Điều khoản CHƯA CÓ TRONG PDF (Bắt buộc xác minh tại Quầy Lễ tân CLB)
- Trong 6 trang PDF California và 5 trang PDF Elite hiện có trong NotebookLM **chưa thể hiện mức phí sang tên ngoài gia đình**, **quy định "chuyển nhượng lần đầu" đối với thẻ sang tên thương mại**, hay điều kiện người mua thẻ chuyển nhượng phải "chưa từng là hội viên/tập thử" (các quy định này nằm trong `Cẩm Nang Hội Viên` / `Nội quy CLB`).
- **Quy tắc Kli:** Website **không tự khẳng định thay CLB**, mà gắn nhãn `"Cần đối chiếu quầy CLB"` ngay trên thẻ tin để bảo vệ cả Bên Bán, Bên Mua và Kli.

> **Speaker Notes:** Đây là phát hiện kiểm toán dữ liệu rất quan trọng: rà soát nguyên văn 6 trang PDF California và 5 trang PDF Elite cho thấy cụm từ "chưa từng tập" mới xuất hiện ở chương trình khách mời Privilege/SPM của Elite ("chưa phải là hội viên"), còn quy định chuyển nhượng thương mại nằm trong Phụ lục/Nội quy chưa tải lên NotebookLM.

---

# SLIDE 4: (ANH GIANG) CƠ CHẾ VẬN HÀNH "KHỚP LỆNH BÁN" & LƯU VẾT 2 CHIỀU

![Cơ chế Khớp lệnh bán và Lưu vết giao dịch 2 chiều Kli](./images/kli-guideline-flow.png)

> **Speaker Notes:** Sơ đồ 4 bước vận hành chuẩn do Anh Giang thiết kế: (1) Đầu vào Bên Bán rà soát thẻ gốc/chuyển nhượng lần đầu & gói ngắn hạn -> (2) Lưu vết Data 5W1H & cấp mã `#KLI-EX-...` cho CSKH -> (3) Hai bên đối chiếu trực tiếp tại quầy lễ tân Đối tác -> (4) Khớp lệnh an toàn tại quầy, không thu tiền hộ qua Kli và đóng trạng thái `closed`.

---

# SLIDE 5: (ANH GIANG) 3 TRỤ CỘT GUIDELINE — ĐỐI TÁC · KHÁCH HÀNG · PHÁP LÝ

### 1. Tôn trọng Đối tác & Lợi ích Song phương (Win-Win)
- **Không phá giá / Không lách luật:** Kli chỉ cho phép đăng tin chuyển nhượng/ghép thẻ đúng với **chính sách công khai của CLB** (như gói Kèm Cặp 2 người của GX Nguyễn Thị Định, chuyển đổi 80% tại Royal/Nova, hoặc chuyển nhượng hợp lệ tại quầy California/Elite).
- **Dẫn lưu lượng thật về quầy CLB:** Với những thẻ không đủ điều kiện sang tên trực tiếp, Kli điều hướng khách sang **lựa chọn hợp tác song phương** (tập miễn phí không ràng buộc tại VinaFit đến `31/12/2026`, gói chuyển đổi 80% tại Royal/Nova, hoặc nhắc hội viên Elite dùng quyền **đóng băng 6 tháng miễn phí** thay vì bỏ thẻ lãng phí).

### 2. Lấy Khách hàng làm trung tâm — Tối ưu "Khớp lệnh bán"
- **Với Bên Bán (tối ưu thẻ chuyển nhượng lần đầu):** Hướng dẫn tách bạch giá trị còn lại (ví dụ với California `PREMIER 2025`, làm rõ thời gian `Phí Luyện Tập` còn lại vì `Gói Ban Đầu` chỉ có hạn 1 tháng), đánh dấu thẻ **"Chính chủ / Chuyển nhượng lần đầu"** và ghi sẵn phạm vi CLB áp dụng để Bên Mua yên tâm chốt nhanh.
- **Với Bên Mua (tối ưu điều khoản ngắn hạn):** Làm nổi bật các gói linh hoạt ít rủi ro cam kết dài hạn: vé lẻ/gói `60 ngày - 50 lớp` (~37k/buổi chia 2 người), lớp Yoga 50k/buổi không ràng buộc hợp đồng dài, hoặc nhóm ghép tập cộng đồng miễn phí.

### 3. Giảm rủi ro pháp lý cho Kli & Tối đa lưu vết Data Giao dịch
- **Nguyên tắc "3 Không" của Kli:** Không đứng tên hợp đồng hộ · Không thu tiền/giữ cọc giao dịch · Không bảo lãnh cam kết miệng ngoài văn bản CLB.
- **Lưu vết 100% Data 2 chiều (Traceability):** Mọi tin đăng (Bên Bán) và mọi lượt bấm liên hệ/đăng ký nhận thẻ (Bên Mua) đều phải qua **Form chuẩn CSKH** để lưu lại: `Mã giao dịch`, `Họ tên`, `SĐT/Zalo`, `CLB`, `Thời hạn thẻ`, `Thời điểm khớp lệnh` và `Trạng thái hoàn tất`.

> **Speaker Notes:** Trình bày rõ cách Anh Giang cân bằng giữa quyền lợi người dùng (dễ bán lại thẻ lần đầu, dễ mua gói ngắn hạn an toàn) và sự tôn trọng đối tác (mọi sang tên đều chốt tại quầy lễ tân của CLB, không giao dịch chui).

---

# SLIDE 6: (ANH TRÔ) RÀ SOÁT NGUỒN TIN QUÁ HẠN & THIẾU DỮ LIỆU (NGÀY 07/12/2026)

Kết quả kiểm tra toàn bộ **16 file địa điểm (`locations/*.json`)**, **3 tin sàn giao dịch (`exchange/*.json`)** và **6 bài viết (`posts/*.mdoc`)** tính đến ngày **`07/12/2026`**:

| Nhóm dữ liệu | Vấn đề phát hiện thực tế trong CMS | Mức độ | Đề xuất xử lý của Anh Trô |
| :--- | :--- | :---: | :--- |
| **`golden-fitness-me-tri.json`** | `Hạn đăng ký thẻ gốc đến 30/11/2026` (**đã quá hạn 7 ngày**); quyền lợi Golden Pass tập đến `31/12/2026`. | 🔴 Quá hạn | Gọi `0987862015` xác nhận có mở gia hạn đăng ký tháng 12 hay đóng tin ưu đãi. |
| **`mvp-fitness-cau-giay.json` & `mvp-fitness-nguyen-van-huyen.json`** | Chương trình Special Active 0đ kết thúc kỳ hạn đầu `30/11/2026` (**quá hạn 7 ngày**), đang treo badge `"Chờ xác minh T12"`. | 🔴 Quá hạn | Gọi `0367127708` cập nhật chính sách T12 hoặc chuyển sang trạng thái hết hạn ưu đãi. |
| **`vinafit-sunshine-riverside.json`** | Ưu đãi miễn phí kết thúc **`31/12/2026`** (còn 24 ngày). | 🟡 Sắp hết hạn | Gắn nhắc nhở hạn chót kích hoạt trong tháng 12 & chuẩn bị tin cập nhật 01/2027. |
| **Bài viết GX Nguyễn Thị Định (`review-group-x...mdoc`)** | Lịch slot công bố trong bài là tuần **`30/11 – 06/12/2026`** (đã kết thúc hôm qua `06/12/2026`). | 🔴 Quá hạn tuần | Cập nhật lịch tuần mới `07/12 – 13/12/2026` & nhắc săn slot `22:00` tối Chủ Nhật. |
| **05 địa điểm thiếu SĐT (`phone: ""`)** | `8fit-phu-my-hung`, `be-boi-bon-mua-times-city`, `san-cau-long-115-quan-thanh`, `san-pickleball-long-bien`, `san-tennis-cau-giay`. | 🟡 Thiếu data | Bổ sung SĐT lễ tân/quản lý sân (ưu tiên `8Fit` & `Times City`). |
| **03 tin mẫu `src/content/exchange/*.json`** | Đăng ngày `2026-12-05`, cả 3 đều để `status: "open"` và `isVerified: true` dù **2 tin thiếu `contactPhone`** (`chuyen-nhuong-ho-tro-the-cali-royal-nova`, `ghep-lich-bodycombat...`). | 🟠 Sai chuẩn Guideline | Chuẩn hóa lại theo quy tắc mới: tin chưa có SĐT chính chủ không được gắn `isVerified: true`; thay bằng tin thật có lưu vết CSKH. |
| **Thiếu danh bạ Elite Fitness** | Đã có HĐ mẫu `Passport 24` (`CLB Phạm Ngọc Thạch`) trong NotebookLM nhưng `locations/*.json` **chưa có bản ghi Elite Fitness**. | 🟢 Cần bổ sung | Bổ sung hồ sơ **Elite Fitness** & xin thêm bản scan `Cẩm Nang Hội Viên` (Cali) / `Nội quy CLB` (Elite) vào NotebookLM. |

> **Speaker Notes:** Bảng rà soát toàn diện có trích dẫn chính xác tên file trong kho mã nguồn. Lưu ý mốc thời gian hôm nay là 07/12/2026 nên các chương trình chốt ngày 30/11 và tuần 30/11–06/12 đều đã quá hạn và phải ưu tiên cập nhật ngay.

---

# SLIDE 7: (ANH TRÔ) CHUẨN HÓA BIÊN TẬP NỘI DUNG THEO GUIDELINE MỚI

Mọi bài viết và tin đăng trên mục **Tìm kiếm & Chuyển nhượng** do Ban Biên Tập xuất bản phải tuân thủ **Khung Biên Tập 4 Phần**:

1. **Tiêu đề chuẩn (Rõ nhu cầu + CLB + Thời hạn):**
   - *Trước đây (mơ hồ):* `"Nhượng lại thẻ tập giá rẻ khu vực Hà Nội, inbox trao đổi"`
   - *Chuẩn Guideline Kli:* `"[Chuyển nhượng lần đầu] Thẻ Elite Passport 24 · Còn 18 tháng (Kiểm tra điều kiện người thân tại quầy CLB)"`
2. **Thông số thẻ minh bạch (Trích từ hợp đồng gốc):**
   - Tên gói & Pháp nhân (`California PREMIER 2025` / `Elite Passport 24` / `Gói Kèm Cặp GX 50 lớp`).
   - Thời hạn còn lại / Số buổi còn lại / Hạn sử dụng `Gói Ban Đầu` (nếu có).
   - **Trạng thái sang tên:** Đánh dấu rõ `Thẻ gốc chuyển nhượng lần đầu` hay `Ghép thẻ ngắn hạn`.
3. **Phân tách quyền lợi Đã Xác Thực vs. Cần Check Quầy:**
   - Ví dụ với Elite: Ghi rõ quyền lợi *1 lần chuyển miễn phí người thân + 6 tháng đóng băng*; nếu chuyển cho người ngoài gia đình, ghi rõ `"Phí & điều kiện sang tên xác nhận trực tiếp tại quầy Elite"`.
4. **Kêu gọi hành động (CTA) an toàn:**
   - Dẫn vào Form lưu vết CSKH trên website trước khi trao đổi SĐT/Zalo trực tiếp, kèm câu nhắc: *"Thanh toán & ký chuyển nhượng trực tiếp tại quầy lễ tân CLB"*.

> **Speaker Notes:** Anh Trô áp dụng checklist 4 phần này cho mọi bài viết mới và mọi tin `exchangePosts` trong Keystatic trước khi chuyển trạng thái sang `published` / `open`.

---

# SLIDE 8: (EM PHONG DEV) POP-UP TRANG CHỦ ĐỘNG TỪ KEYSTATIC CMS

![Thiết kế Pop-up trang chủ điều hướng từ Keystatic CMS](./images/kli-homepage-popup-mockup.png)

> **Speaker Notes:** Giải pháp của Em Phong DEV giải quyết đúng bài toán thực tế của Ban Biên Tập: khi có bài viết mới và ảnh minh họa, biên tập viên không cần nhờ DEV sửa code mà tự bật Pop-up ngay trong Keystatic CMS.

---

# SLIDE 9: (EM PHONG DEV) CƠ CHẾ KỸ THUẬT POP-UP — ĐƠN GIẢN, KHÔNG PHỨC TẠP HẠ TẦNG

Tuân thủ nguyên tắc **tối ưu hạ tầng Astro SSG hiện có** (không cài thêm thư viện nặng hay server riêng):

### 1. Bổ sung khối cấu hình `homePopup` trong Keystatic (`brandSettings` hoặc Singleton riêng)
| Trường dữ liệu trong Keystatic CMS | Kiểu dữ liệu | Tác dụng cho Ban Biên Tập |
| :--- | :--- | :--- |
| `popupEnabled` | Checkbox (Bật / Tắt) | Bật hoặc tắt Pop-up trang chủ chỉ với 1 cú click. |
| `popupBadge` | Text ngắn | Nhãn nổi bật (VD: `🔥 Hướng dẫn mới`, `📢 Lưu ý tháng 12`). |
| `popupTitle` & `popupSummary` | Text | Tiêu đề & mô tả ngắn gọn 2–3 dòng hiển thị trên Pop-up. |
| `popupImage` | Image upload (`16:9`) | Kéo-thả trực tiếp ảnh minh họa (giống `coverImage` bài viết). |
| `popupTargetUrl` & `popupCtaText` | Text / Slug | Dẫn thẳng tới bài viết mới (`/bai-viet/...`) hoặc Sàn chuyển nhượng. |
| `popupSecondaryUrl` | Text (Tùy chọn) | Nút phụ dẫn nhanh tới `/tim-kiem-chuyen-nhuong`. |

### 2. Trải nghiệm hiển thị thông minh & thân thiện
- **Không gây phiền người đọc:** Dùng `localStorage` ghi nhớ phiên bản Pop-up (`popupVersion` hoặc 24h) để khách bấm đóng `✕` hoặc `"Không hiện lại hôm nay"` sẽ không bị che màn hình khi quay lại.
- **Tối ưu tốc độ tải trang (SSG):** Ảnh banner và nội dung Pop-up được đóng gói tĩnh cùng `index.astro` lúc Vercel build (~30 giây sau khi bấm Save trên Keystatic), đạt **100 điểm Core Web Vitals**, không trễ API.

> **Speaker Notes:** Nhấn mạnh điểm mạnh với PO/PM: tận dụng chính luồng Build-time SSG của Vercel + Keystatic sẵn có, Ban Biên Tập làm chủ hoàn toàn ảnh & bài viết xuất hiện trên Pop-up trang chủ trong chưa đầy 1 phút.

---

# SLIDE 10: (EM PHONG DEV) UX/UI MOBILE-FIRST (NON-TECH) & FORM CHUẨN CSKH

![Giao diện Mobile-First và Form thu thập Data CSKH](./images/kli-mobile-exchange-form-mockup.png)

> **Speaker Notes:** Hiện tại modal `#exPostModal` ở `tim-kiem-chuyen-nhuong.astro` mới chỉ ghép chuỗi text để người dùng tự copy sang Zalo — điều này khiến người không rành công nghệ dễ thao tác nhầm trên điện thoại và Kli bị mất sạch data lưu vết giao dịch. Giao diện 3 màn hình mới khắc phục triệt để 2 điểm nghẽn này.

---

# SLIDE 11: (EM PHONG DEV) CẤU TRÚC FORM DATA CSKH & LƯU VẾT GIAO DỊCH

Để phục vụ trực tiếp đội ngũ CSKH đối soát và giảm rủi ro pháp lý cho Kli, Form mới thu thập **2 luồng dữ liệu chuẩn hóa** và tự động ghi log:

### 1. Bộ trường thông tin chuẩn Form CSKH (Tối giản cho người dùng gõ trên điện thoại)
| Nhóm trường | Tên trường hiển thị (Non-Tech) | Dữ liệu lưu vết cho CSKH & Pháp lý |
| :--- | :--- | :--- |
| **Định danh vai trò** | Chọn 1 nút: `🏷️ Tôi là BÊN BÁN` / `🛒 Tôi là BÊN MUA` | Phân loại luồng khớp lệnh 2 chiều ngay từ đầu. |
| **Thông tin CLB & Gói** | Chọn CLB (`California`, `Elite`, `GX Studio`, `Royal/Nova`, `Khác`) + Tên gói | Lọc nhanh danh sách đối tác có chính sách tương thích. |
| **Tối ưu khớp lệnh** | `Thời hạn / Số buổi còn lại` + `Lần chuyển nhượng` (`Lần đầu` / `Ghép ngắn hạn`) | Nhận diện thẻ chính chủ chuyển lần đầu để ưu tiên ghép Bên Mua. |
| **Định giá & Lịch** | `Chi phí chia sẻ mong muốn` + `Khu vực / Khung giờ tập` | Tránh hỏi đi hỏi lại nhiều lần qua tin nhắn. |
| **Thông tin lưu vết** | `Họ tên` + `Số điện thoại / Zalo` (**Bắt buộc**) | Căn cứ liên hệ và truy vết lịch sử giao dịch khi có khiếu nại. |
| **Cam kết minh bạch** | `[✓] Xác nhận kiểm tra điều khoản & thanh toán trực tiếp tại quầy CLB` | Lưu dấu thời gian đồng ý miễn trừ trách nhiệm của người dùng. |

### 2. Kiến trúc lưu trữ Data không tốn chi phí server (Serverless Webhook)
- Khi người dùng bấm **Gửi**, trình duyệt đồng thời:
  1. Gửi JSON có kèm `transactionId` (`#KLI-EX-YYYYMMDD-XXX`) và `createdAt` qua `fetch()` tới **Google Apps Script Webhook** -> **Tự động ghi 1 dòng vào Google Sheet CSKH Kli** (hoặc gửi song song thông báo Telegram/Zalo OA cho admin).
  2. Hiển thị **Phiếu xác nhận kèm nút mở Zalo nhóm** + **Checklist kiểm tra tại quầy CLB** để người dùng thao tác tiếp chỉ với 1 chạm.

> **Speaker Notes:** Google Apps Script -> Google Sheet là giải pháp 0đ, cực kỳ dễ dùng cho team CSKH/Vận hành (không cần quản trị database phức tạp), vừa lưu vết 100% Bên Bán & Bên Mua theo đúng yêu cầu của Anh Giang, vừa giữ nguyên hạ tầng tĩnh Astro trên Vercel.

---

# SLIDE 12: TỔNG HỢP LỘ TRÌNH TRIỂN KHAI & ĐỀ XUẤT PHÊ DUYỆT PO/PM

| Hạng mục đề xuất | Người phụ trách | Thời gian dự kiến | Trạng thái chờ duyệt |
| :--- | :---: | :---: | :--- |
| **1. Chốt Guideline vận hành 3 trụ cột & Checklist kiểm tra quầy CLB** (California vs. Elite vs. Đối tác) | Anh Giang | Hoàn tất khung lý thuyết | ⏳ Chờ PO/PM duyệt áp dụng |
| **2. Dọn tin quá hạn `30/11` & `06/12`, rà lại 3 tin mẫu `exchange/*.json`, bổ sung `Elite Fitness` & xin thêm `Cẩm Nang`/`Nội Quy` CLB** | Anh Trô + CSKH | 1–2 ngày | ⏳ Chờ gọi xác minh `0987862015` & `0367127708` |
| **3. Code bổ sung Pop-up Trang chủ điều khiển từ Keystatic CMS** (`keystatic.config.ts` + `index.astro`) | Em Phong DEV | ~0.5 ngày | ⏳ Chờ PO/PM bật đèn xanh triển khai code |
| **4. Nâng cấp trang `/tim-kiem-chuyen-nhuong`: Mobile-First UI + Form CSKH lưu Google Sheet** | Em Phong DEV | ~1 ngày | ⏳ Chờ PO/PM cung cấp link Google Sheet nhận Data CSKH |

### Câu hỏi cần PO/PM quyết định ngay trong phiên họp:
1. **Về dữ liệu quá hạn (`Golden Fitness` & `MVP Fitness` hạn 30/11):** Cho phép Anh Trô tạm ẩn / đổi nhãn `"Hết kỳ hạn 30/11 - Đang chờ xác minh"` ngay hôm nay hay giữ nguyên chờ gọi xác minh?
2. **Về Pop-up Trang chủ & Form CSKH:** PO/PM đồng ý triển khai ngay bản nâng cấp code lên `main` và cung cấp **Google Sheet nhận log Bên Bán – Bên Mua** cho Em Phong DEV kết nối chứ?

> **Speaker Notes:** Chốt phiên trình bày bằng 2 quyết định hành động cụ thể để chuyển ngay từ giai đoạn Guideline sang triển khai thực tế trên website.
