<!--
HƯỚNG DẪN CHUYỂN NHANH SANG GOOGLE TRÌNH BÀY (GOOGLE SLIDES):
- Tài liệu gồm đúng 7 Slides (chuẩn tỷ lệ 16:9), ngăn cách bằng dấu `---` và tiêu đề `# SLIDE X: ...`.
- Mỗi slide đều có mục `Speaker Notes` để PO/PM trình bày nhanh trong 10–15 phút.
-->

# SLIDE 1: TRANG BÌA — BẬT PHÂN TÍCH VERCEL ANALYTICS & KẾ HOẠCH TĂNG TRƯỞNG 3 THÁNG

**CỘNG ĐỒNG THỂ THAO KLI (KLI SPORTS)**  
**Chuyên đề:** Mở tính năng Phân tích Dữ liệu Người Dùng trên Vercel & Lộ trình 90 ngày đạt **300 Lượt Truy Cập Tự Nhiên** + **50 Tương Tác Thật**

- **Ngày lập đề xuất:** `10/12/2026`
- **Phối hợp thực hiện:** **Anh Giang** (Brand Governance & Growth Ops) · **Em Phong DEV** (Fullstack & Tracking)
- **Hệ thống áp dụng:** `https://congdongthethaokli.vercel.app` (Astro `5.4.2` + `@astrojs/vercel` `8.0.7` trên gói **Vercel Hobby**)
- **Trang đích Analytics:** `https://vercel.com/congdongthethaokli/congdongthethaokli/analytics?environment=all`
- **Mục tiêu cốt lõi 3 tháng (Không chạy quảng cáo — 100% từ mối quan hệ PO/PM):**
  - 🎯 **300 lượt truy cập tự nhiên** (trung bình `~100` lượt/tháng · `~25` lượt/tuần)
  - 🎯 **50 lượt tương tác thực tế** (tỷ lệ chuyển đổi tương tác `~16,7%`: Vote bài viết, Like/Dislike, Đăng tin Hoàn thành, Bấm Mua/Kết nối, hoặc vào Nhóm Zalo)

> **Speaker Notes:** Mục tiêu 300 lượt truy cập và 50 tương tác trong 3 tháng là mục tiêu rất thực tế khi bắt đầu từ mạng lưới quan hệ trực tiếp của PO/PM. Điều kiện tiên quyết là phải mở "đồng hồ đo" Vercel Analytics ngay từ Tuần 1 để mọi hành động chia sẻ đều nhìn thấy con số cụ thể.

---

# SLIDE 2: (EM PHONG DEV) KIẾN TRÚC ĐO LƯỜNG 3 ĐƯỜNG ỐNG CHI PHÍ 0Đ

Để giải quyết triệt để **3 bài toán kiến trúc** *(không phân mảnh Funnel, không nghẽn sự kiện offline 30 người, không làm loãng dữ liệu CSKH)* mà vẫn giữ chi phí **0đ** trên gói **Vercel Hobby**, hệ thống tách bạch rõ **3 đường ống dữ liệu**:

| Đường ống | Công cụ sử dụng (Chi phí 0đ) | Vai trò & Loại dữ liệu | Khả năng chịu tải & Giới hạn cần biết |
| :--- | :--- | :--- | :--- |
| **1. Traffic chuẩn (Chống AdBlock)** | **Vercel Web Analytics** *(Gói Hobby)* | Đo chính xác **300+ lượt truy cập**, Top trang, thiết bị (Mobile/Desktop), nguồn dẫn Zalo/FB. | Miễn phí `50.000` events/tháng; chạy cùng domain nên ít bị AdBlock chặn. *(Custom Events thuộc gói Pro \$20/tháng nên không dùng ở đây).* |
| **2. Funnel & Tương tác nhanh (Ẩn danh)** | **GA4 miễn phí** *(qua lớp bọc `window.kliTrack`)* | Vẽ **1 Funnel tự động duy nhất** (*Vào trang ➔ Tìm phòng ➔ Vote/Like ➔ Sang Ghép thẻ ➔ Mở Form ➔ Gửi thành công*). **100% ẩn danh, cấm gửi PII.** | **Không bao giờ nghẽn** kể cả 30–3.000 người quét QR bấm Vote cùng một giây ở sự kiện offline. *(Lưu ý: có thể hụt `15–30%` do AdBlock/Safari so với Vercel).* |
| **3. Hồ sơ Lead định danh (CRM)** | **Google Sheet Webhook** *(bổ sung `LockService`)* | **CHỈ ghi nhận 3 hành động tạo hồ sơ thật:** Đăng tin `Hoàn thành`, gửi lệnh `Mua / Kết nối`, Đăng ký tài khoản. **0 dòng rác Vote/Like.** | Chống đụng trần `30` lượt chạy đồng thời của Gmail cá nhân & giữ bảng CSKH 20 cột luôn sạch để gọi chăm sóc khách hàng. |

- **Kiểm soát 4 rủi ro khi dùng GA4:** (1) Đối chiếu traffic gốc với Vercel để bù chênh lệch AdBlock; (2) Tải script `async` không làm nặng trang Astro; (3) Tuyệt đối không gửi SĐT/Email/Họ tên vào GA4; (4) Dựng sẵn 1 màn hình báo cáo rút gọn cho PO/PM & Anh Giang.
- **Dự phòng tương lai (Nếu chưa bật GA4 ngay):** Mọi nút tương tác gọi qua hàm chuẩn `window.kliTrack(eventName, payload)` — sau này muốn cắm **GA4**, **PostHog** (miễn phí 1 triệu events/tháng), **Umami** hay **Vercel Pro**, chỉ cần sửa đúng **1 điểm** trong `Layout.astro`.

> **Speaker Notes:** Kiến trúc 3 đường ống phân tách rạch ròi giữa hành vi ẩn danh (Vercel + GA4) và dữ liệu cá nhân định danh (Google Sheet CRM). Đặc biệt trong sự kiện offline 30 người bấm Vote trong 5–15 giây, toàn bộ traffic Vote đi qua GA4 nên không bao giờ làm nghẽn Apps Script hay làm loãng bảng dữ liệu của CSKH.

---

# SLIDE 3: (EM PHONG DEV) QUY TRÌNH 3 BƯỚC KÍCH HOẠT KIẾN TRÚC 3 ĐƯỜNG ỐNG

Hiện tại dự án (`package.json`, `astro.config.mjs`, `Layout.astro`) **chưa tích hợp `@vercel/analytics` và lớp `window.kliTrack`**. Sau khi PO/PM duyệt tài liệu, quy trình kích hoạt gồm 3 bước gọn nhẹ:

### Bước 1 — Bật công tắc phía tài khoản (PO/PM thao tác · 3 phút)
1. **Đường ống 1 (Vercel):** Truy cập `https://vercel.com/congdongthethaokli/congdongthethaokli/analytics?environment=all` và bấm **`Enable`**.
2. **Đường ống 2 (GA4 — khuyến nghị bật ngay):** Tạo Property GA4 miễn phí và lấy mã **`G-XXXXXXX`** *(nếu chưa muốn bật ngay có thể bỏ trống, hệ thống vẫn cài sẵn lớp dự phòng `window.kliTrack`)*.

### Bước 2 — Tích hợp mã sạch chuẩn Astro 5 + Keystatic (Em Phong DEV · 15 phút)
1. Thêm `@vercel/analytics` vào `package.json` và nhúng `inject()` vào [Layout.astro](file:///c:/Users/Admin/Documents/GitHub/congdongthethaokli/src/layouts/Layout.astro).
2. Thêm trường **`gaMeasurementId`** vào Keystatic (`Cấu Hình Chung Thương Hiệu`) để PO/PM tự dán hoặc tắt mã GA4 bất cứ lúc nào mà không cần sửa code.
3. Gắn lớp trừu tượng **`window.kliTrack(eventName, params)`** (không chứa PII) vào các tương tác ẩn danh (`search_venue`, `article_vote`, `article_like`, `click_zalo`, `exchange_complete`, `exchange_buy_request`).
4. **Đường ống 3 (Google Sheet CSKH):** Giữ nguyên luồng chỉ ghi nhận 3 hành động tạo Lead thật và bổ sung **`LockService.getScriptLock()`** trong Google Apps Script để chống xung đột ghi dòng khi nhiều người nộp form cùng lúc.

### Bước 3 — Deploy & Nghiệm thu độc lập 3 đường ống (5 phút)
1. **Commit & Push** trên GitHub Desktop ➔ chờ Vercel build `Ready`.
2. Kiểm chứng 3 tín hiệu riêng biệt: **Vercel Dashboard** nhận `/_vercel/insights/view` (`200 OK`) · **GA4 Realtime** nhận đúng sự kiện `Vote`/`Tìm kiếm`/`Click Zalo` · **Google Sheet CSKH** chỉ tăng dòng khi có người bấm `Hoàn thành` hoặc `Mua` (không bị lẫn dòng Vote/Like).

> **Speaker Notes:** Toàn bộ thay đổi kỹ thuật tập trung gọn vào `Layout.astro`, `package.json` và 1 trường cấu hình `gaMeasurementId` trong Keystatic. Nếu tổ chức sự kiện offline 30 người cần chiếu kết quả Vote nhảy số trực tiếp lên màn hình chiếu, có thể bổ sung Supabase Free hoặc công cụ poll chuyên dụng (Slido/Mentimeter) thay vì đẩy Vote vào Google Sheet.

---

# SLIDE 4: (ANH GIANG) CHIẾN LƯỢC KHAI THÁC "3 VÒNG QUAN HỆ PO/PM"

Để đạt **300 lượt truy cập tự nhiên** và **50 tương tác** mà **không cần chạy quảng cáo**, Anh Giang phân nhóm mạng lưới quan hệ của PO/PM thành **3 vòng tròn đồng tâm** theo mức độ tin cậy:

| Vòng quan hệ | Đối tượng cụ thể từ mạng lưới PO/PM | Cách tiếp cận tự nhiên (Không spam) | Đóng góp mục tiêu (3 tháng) |
| :--- | :--- | :--- | :---: |
| **Vòng 1: Hạt nhân thân cận** *(Tin cậy cao nhất)* | 20–30 bạn tập thân, anh chị em hay đi tập cùng, HLV Group X / BodyCombat / Yoga quen biết. | Nhắn tin 1-1 nhờ **"trải nghiệm & góp ý giao diện web mới"**, mời bấm Vote HLV/bộ môn quen hoặc test thử 1 tin ghép thẻ. | **90 lượt truy cập** · **22 tương tác** *(Tỷ lệ tương tác cao ~25%)* |
| **Vòng 2: Cộng đồng phòng tập trực tiếp** | Hội viên California cũ, thành viên tập cùng tại GX Studio Nguyễn Thị Định, Nova, Royal, VinaFit, Elite, nhóm Zalo tập luyện. | Chia sẻ **giá trị thực tế ngay lúc cần**: bài lịch săn slot tuần mới, bảng so sánh gói tiết kiệm 37k/buổi, danh sách ưu đãi còn hạn & sàn ghép Gói Kèm Cặp. | **130 lượt truy cập** · **20 tương tác** *(Tỷ lệ ~15%)* |
| **Vòng 3: Mạng xã hội cá nhân & Lan tỏa** | Bạn bè trên Facebook/Zalo cá nhân của PO/PM, người chơi Pickleball/Cầu lông/Bơi lội, bạn của bạn (được HLV/bạn tập share lại). | Đăng bài chia sẻ câu chuyện tập luyện / hoạt động cộng đồng (One Movement, BodyCombat ngoài trời) kèm link web ở bình luận đầu tiên. | **80 lượt truy cập** · **8 tương tác** *(Tỷ lệ ~10%)* |

**Tổng cộng 90 ngày:** **`300` lượt truy cập tự nhiên** · **`50` tương tác thật** *(tương đương chỉ cần ~3,3 lượt truy cập/ngày và ~4 tương tác/tuần — hoàn toàn trong tầm kiểm soát!).*

> **Speaker Notes:** Chìa khóa thành công của chiến lược này là chia nhỏ mục tiêu: 300 lượt trong 90 ngày chỉ là ~25 lượt/tuần. Nếu PO/PM chia sẻ đúng tệp có nhu cầu thật (bạn tập, hội viên tìm lớp, HLV có tên trong bài) thì tỷ lệ bấm Vote/Like/Ghép thẻ rất dễ vượt mốc 16,7%.

---

# SLIDE 5: (ANH GIANG & EM PHONG) LỘ TRÌNH THỰC THI 3 THÁNG (12 TUẦN)

| Giai đoạn | Mục tiêu KPI tích lũy | Hoạt động trọng tâm của PO/PM & Anh Giang | Hành động đo lường của Em Phong DEV |
| :--- | :--- | :--- | :--- |
| **THÁNG 1** *(Tuần 1–4: Kích hoạt Vòng 1 & Cài đồng hồ đo)* | **`80` truy cập**<br>**`15` tương tác** | • Nhắn tin 1-1 mời 25–30 người thân/bạn tập & 3–5 HLV quen trải nghiệm web.<br>• Mời mỗi người thử 1 hành động cụ thể (bấm Vote HLV, tìm thử 1 phòng tập gần nhà, hoặc góp ý thanh menu mobile).<br>• Làm mới 2 bài viết hot (GX Nguyễn Thị Định, HLV BodyCombat). | • Bật **Vercel Analytics** + gắn link rút gọn/UTM riêng (`?ref=zalo_v1`, `?ref=fb_po`) để biết nguồn nào hiệu quả nhất.<br>• Nối **Google Sheet Webhook** đếm đủ lượt Đăng tin & Mua/Kết nối. |
| **THÁNG 2** *(Tuần 5–8: Mở rộng Vòng 2 & Tạo nhịp quay lại)* | **`180` truy cập** *(+100)*<br>**`33` tương tác** *(+18)* | • Duy trì nhịp **1 nội dung hữu ích/tuần** (ưu đãi T1/2027, review phòng tập mới như Elite Fitness, kèo ghép thẻ thật của người quen).<br>• Đẩy **2–3 tin ghép thẻ thật** (từ quan hệ PO/PM) lên `/tim-kiem-chuyen-nhuong` rồi share vào nhóm Zalo cộng đồng để kéo lượt bấm **"Mua / Kết nối"**. | • Đọc báo cáo **Vercel Analytics cuối Tháng 1**: xác định Top 3 trang xem nhiều nhất & tỷ lệ Mobile vs Desktop.<br>• Tối ưu nhanh UX trang nào có lượt vào cao nhưng ít tương tác (ví dụ đẩy nút Vote/CTA lên cao hơn). |
| **THÁNG 3** *(Tuần 9–12: Lan tỏa Vòng 3 & Chốt chuẩn vận hành)* | **`300+` truy cập** *(+120)*<br>**`50+` tương tác** *(+17)* | • Xuất bản 2 bài **tôn vinh HLV / nhóm tập cộng đồng** (tag hoặc gửi thẳng HLV để họ tự share cho học viên của mình — đòn bẩy traffic tự nhiên mạnh nhất).<br>• Tổ chức 1 buổi **tập ghép / giao lưu nhỏ** (BodyCombat / Pickleball / Yoga) đăng ký danh sách qua trang web Kli. | • Tổng hợp báo cáo 90 ngày từ **Vercel Analytics + Google Sheet CSKH**.<br>• Đánh giá 5 chỉ số "Đèn đỏ" (đã chốt trong Master) để lên kế hoạch Giai đoạn Tăng trưởng (300 ➔ 2.000 lượt). |

> **Speaker Notes:** Mỗi tháng đều có một đòn bẩy rõ ràng: Tháng 1 dựa vào nhờ góp ý 1-1; Tháng 2 dựa vào nhu cầu thật (ghép thẻ & tìm phòng tập đầu năm mới); Tháng 3 dựa vào đòn bẩy chia sẻ tự nhiên từ chính các HLV và buổi tập giao lưu cộng đồng.

---

# SLIDE 6: (ANH GIANG) 5 KỊCH BẢN CHẠM ĐIỂM TỰ NHIÊN TỪ QUAN HỆ PO/PM

Để tránh cảm giác "gửi link quảng cáo", PO/PM và Anh Giang áp dụng **5 mẫu chạm điểm giàu giá trị**:

1. **Kịch bản 1 — Nhờ góp ý UX/UI 1-1 (Vòng 1 · Tỷ lệ click > 60%):**
   - *"Mình mới dựng xong trang cộng đồng tra cứu phòng tập & ghép thẻ cho anh em hay tập, nhờ bạn mở thử trên điện thoại 1 phút xem tìm phòng tập gần khu bạn có dễ không và bấm thử nút Vote giúp mình nhé!"*
2. **Kịch bản 2 — Gửi bài có nhắc tên HLV / Studio quen (Vòng 1–2 · Tạo hiệu ứng share chéo):**
   - Gửi trực tiếp link bài viết [Huấn Luyện Viên Body Combat](https://congdongthethaokli.vercel.app/bai-viet/huan-luyen-vien-body-combat-va-nhung-lop-day-luon-chay-slot-sau-ngay-california-dong-cua) hoặc bài review GX Studio cho HLV/chủ studio xem góp ý ➔ HLV thường tự chia sẻ lại lên Facebook/Zalo cá nhân cho học viên.
3. **Kịch bản 3 — Kèo ghép Gói Kèm Cặp "người thật việc thật" (Vòng 2 · Kéo tương tác mạnh nhất):**
   - Bất cứ khi nào người quen cần ghép 5–25 buổi tại GX Studio hoặc nhượng thẻ tập, PO/PM hướng dẫn đăng qua mục **Ghép thẻ - Chuyển nhượng** trên web trước, sau đó dán mẫu tin kèm link vào nhóm Zalo ➔ kéo hội viên bấm vào web xem & bấm **"Mua / Kết nối"**.
4. **Kịch bản 4 — Cập nhật thông tin thiết thực cuối/đầu tháng (Vòng 2–3 · Kéo traffic lặp lại):**
   - Chia sẻ ngắn trên Facebook/Zalo cá nhân: *"Tổng hợp danh sách phòng tập miễn phí/hỗ trợ hội viên tháng này + lớp Yoga 50k/buổi mình mới cập nhật lại trên web Kli, ai cần lưu lại nhé"* (đặt link ở comment để Facebook không bóp tương tác).
5. **Kịch bản 5 — Mini-poll bình chọn cuối tuần (Vòng 1–2–3 · Chốt đủ 50 tương tác):**
   - Mở câu hỏi vui trong bài viết/nhóm Zalo: *"Cuối tuần này mọi người thích tập BodyCombat, Yoga hay đi đánh Pickleball?"* ➔ dẫn vào khối **Vote** trên web.

> **Speaker Notes:** 5 kịch bản này đều xuất phát từ hoạt động sinh hoạt thể thao hằng ngày của PO/PM, cực kỳ tự nhiên và giữ đúng tinh thần cộng đồng phi lợi nhuận của Kli.

---

# SLIDE 7: BẢNG THEO DÕI KPI 3 ĐƯỜNG ỐNG HÀNG TUẦN & CHỐT TRIỂN KHAI

### 1. Bảng kiểm soát 15 phút mỗi tối Chủ Nhật (Anh Giang + Em Phong DEV)
| Đường ống & Chỉ số theo dõi | Nguồn xem dữ liệu | Mục tiêu mỗi tuần (12 tuần) | Hành động nếu tuần đó hụt mục tiêu |
| :--- | :--- | :---: | :--- |
| **1. Traffic gốc (`Visitors` / `Page Views` / `Referrers`)** | **Vercel Analytics Dashboard** | `≥ 25` lượt/tuần | Đăng thêm 1 bài chia sẻ hữu ích hoặc gửi 5 tin nhắn 1-1 mới theo đúng kênh hiệu quả nhất. |
| **2. Funnel & Tương tác ẩn danh** *(Tìm kiếm, Vote, Like, Click Zalo, Mở Form)* | **GA4** *(báo cáo rút gọn qua `kliTrack`)* | `≥ 4–5` tương tác/tuần | Rà điểm rơi trên Funnel (trang nào xem nhiều nhưng ít bấm nút) để tối ưu UX/CTA. |
| **3. Hồ sơ Lead định danh thật** *(Đăng tin `Hoàn thành`, gửi lệnh `Mua`, Đăng ký)* | **Google Sheet CSKH** *(không dính rác Vote)* | Theo dõi 100% tỷ lệ phản hồi & khớp lệnh | CSKH nhắn Zalo chăm sóc trong 24h và cập nhật trạng thái trên Keystatic. |

### 2. Hai quyết định cần PO/PM phê duyệt sau khi đọc tài liệu
1. **Xác nhận kiến trúc 3 đường ống & Kích hoạt tài khoản:**
   - Bấm **`Enable`** trên `vercel.com/congdongthethaokli/congdongthethaokli/analytics`.
   - Cung cấp mã **GA4 (`G-XXXXXXX`)** nếu bật ngay Đường ống 2 *(hoặc để trống trước, chỉ cài sẵn lớp dự phòng `window.kliTrack` và ô nhập mã trong Keystatic)*.
2. **Bật đèn xanh cho Em Phong DEV triển khai code:**
   - Cập nhật `package.json`, `Layout.astro`, `keystatic.config.ts` (thêm `gaMeasurementId`) và bổ sung `LockService` cho đoạn mã Google Apps Script CSKH.

> **Speaker Notes:** Bản kế hoạch chưa can thiệp mã nguồn website cho tới khi PO/PM rà soát xong tài liệu và chốt phương án kích hoạt GA4 (bật ngay hay cài sẵn lớp dự phòng `kliTrack`). Ngay khi được duyệt, Em Phong sẽ triển khai trong 15 phút để bắt đầu đo dữ liệu Tuần 1.
