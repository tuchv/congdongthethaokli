# FILE MASTER MINI-PROJECT: "CHUYỂN NHƯỢNG KLI" (KLI EXCHANGE)

- **Mã tài liệu:** `KLI-EXCHANGE-MASTER-2026-12-09`
- **Ngày ban hành:** `09/12/2026`
- **Điều phối Mini-project:** **Anh Giang** (Brand Governance & Operations)
- **Đóng gói quy trình & Chuẩn hóa Skill:** **Chị Đông** (Knowledge & Project Packaging)
- **Kỹ thuật UX/UI & Lưu vết Data:** **Em Phong DEV** (Fullstack Developer)
- **Biên tập nguồn & Kiểm duyệt CMS:** **Anh Trô** (Content Research & CMS Control)
- **Nguồn đối chiếu bắt buộc:**
  1. NotebookLM (`https://notebook.google.com/notebook/f8a68e63-58f0-41a5-8482-2d501da25c23`) — Nguồn **`Guideline_Tim_Kiem_Chuyen_Nhuong_Kli_Google_Slides - 09-12-2026.md`**, đặc biệt **Slide 05 – Mục số 02: Với Cộng đồng thể thao Kli (Trung gian) - Bổ sung ngày 09/12/2026**.
  2. Tham chiếu xác thực đơn giản bằng Số điện thoại: `https://groupxstudio.vercel.app/login`.
  3. Tham chiếu giao diện thẻ tin và hiển thị kết quả: `https://jobquanhta.vn/viec-lam/`.
  4. Tệp dữ liệu CSKH mẫu (10 Bên Mua + 10 Bên Bán): [CSKH_Data_Mau_10_Mua_10_Ban_Chuyen_Nhuong_Kli.csv](./CSKH_Data_Mau_10_Mua_10_Ban_Chuyen_Nhuong_Kli.csv).
  5. File Skill vận hành chuyên biệt (chuẩn 2C): [SKILL.md](../.agents/skills/kli-exchange-ops/SKILL.md).

---

## 1. CĂN CỨ VẬN HÀNH TỪ SLIDE 05 – MỤC SỐ 02 (BỔ SUNG NGÀY 09/12/2026)

Trích nguyên văn nội dung bổ sung của PO/PM tại **Slide 05 – Mục 02** trong nguồn NotebookLM `Guideline_Tim_Kiem_Chuyen_Nhuong_Kli_Google_Slides - 09-12-2026.md`:

> **Với Cộng đồng thể thao Kli (Trung gian) - Bổ sung ngày 09/12/2026:** Hiển thị tại bước đăng nhập của bên bán và bên mua thông tin **“Cam kết và Tiếp tục”**:
> - *Tôi cho phép Cộng đồng thể thao Kli xử lý dữ liệu cá nhân mà tôi đã cung cấp khi đăng ký/đăng nhập tài khoản, cụ thể:*
> - *Các loại dữ liệu cá nhân được phép xử lý bao gồm: Email; Tên; và số điện thoại (nếu tôi cung cấp).*
> - *Mục đích của việc xử lý dữ liệu cá nhân:*
>   - *Để cá nhân hóa trải nghiệm người dùng;*
>   - *Để gửi email xác thực tài khoản.*
> - *Tôi cũng đồng ý với Điều khoản minh bạch và Chính sách người dùng của Cộng đồng thể thao Kli.*

> **⚠️ Cảnh báo kiểm soát thương hiệu (Anh Giang phát hiện ngày 09/12/2026):** Trong bản nguồn NotebookLM hiện tại, cụm chữ *"Điều khoản"* và *"Chính sách"* ở dòng cuối vẫn còn dính siêu liên kết mẫu bên ngoài (`coccoc.com/termsofuse` và `coccoc.com/policy`). Khi triển khai lên website Kli, **tuyệt đối gỡ liên kết ngoài** và trỏ trực tiếp về **Điều khoản minh bạch & Chính sách người dùng nội bộ của Cộng đồng Thể thao Kli**.

---

## 2. QUY TRÌNH VẬN HÀNH MINI-PROJECT "CHUYỂN NHƯỢNG KLI" (5 GIAI ĐOẠN)

### Giai đoạn 1: Đăng ký & Xác thực tài khoản (Bên Mua & Bên Bán)
Mọi người dùng trước khi đăng tin bán hoặc bấm **"Mua"** mở số điện thoại đều phải xác nhận hộp **“Cam kết và Tiếp tục”** (Slide 05 – 09/12/2026).

| Vai trò | Phương thức đăng nhập / Xác thực | Mục đích & Quản trị quyền |
| :--- | :--- | :--- |
| **🛒 Bên Mua** | **Đăng nhập bằng Tài khoản Google** (Google OAuth / Identity) + tick **“Cam kết và Tiếp tục”** (có thể bổ sung SĐT Zalo để CSKH liên hệ nhanh). | Thao tác 1 chạm cho người non-tech, lưu vết chính xác `Email + Tên + SĐT` khi Bên Mua bấm mở khóa SĐT người bán. |
| **🏷️ Bên Bán** | **Cách 1:** Đăng nhập bằng **Tài khoản Google** + tick **“Cam kết và Tiếp tục”**.<br>**Cách 2 (Ưu tiên cho Admin kiểm soát trực tiếp):** Xác thực bằng **Số điện thoại + Mật khẩu/Mã cấp quyền** do Admin website (PO/PM) cấp trực tiếp sau khi kiểm tra thẻ tập/Zalo — tương tự mô hình tối giản của `https://groupxstudio.vercel.app/login` (chỉ 2 ô `Số điện thoại` + `Mật khẩu`, không tốn phí OTP SMS, quên mật khẩu liên hệ trực tiếp Admin đặt lại). | Giúp Admin kiểm soát chặt chẽ nguồn thẻ thật, chống môi giới/tin ảo và hỗ trợ nhanh các hội viên lớn tuổi hoặc không quen dùng Google OAuth. |

### Giai đoạn 2: Tạo tin & Luồng "Hoàn thành" lưu Data (Cải tiến từ mẫu UX/UI)
Thay vì chỉ tạo mẫu chữ copy-paste ngay lập tức (làm thất thoát toàn bộ data), quy trình trên trang `/tim-kiem-chuyen-nhuong` hoạt động theo **2 bước bắt buộc**:
1. **Bước 1 — Nhập thông tin & Bấm `✅ Hoàn thành & Lưu Tin`:**
   - Người dùng điền thông tin gói tập/nhu cầu (`Nhu cầu`, `CLB/Sân tập`, `Khu vực`, `Thời hạn/Số buổi`, `Chi phí chia sẻ`, `Khung giờ`, `Tên hiển thị & SĐT/Zalo`), chọn quyền **Cho phép hiển thị hình ảnh đại diện (Phòng tập / Cá nhân)** và tick **“Cam kết và Tiếp tục”**.
   - Ngay khi bấm **`Hoàn thành`**, hệ thống:
     - Đẩy toàn bộ dữ liệu sang **Google Sheet CSKH** (qua Google Apps Script Webhook) & cấp **Mã hồ sơ** (`#KLI-BAN-...` hoặc `#KLI-MUA-...`).
     - Tự động copy mẫu tin chuẩn 5W1H vào bộ nhớ tạm.
     - Hiển thị thông báo chu kỳ hiển thị bắt buộc cho Bên Bán: **"Thông tin hiển thị trong 20 ngày, nếu bạn không đóng lệnh bán thì tin sẽ tiếp tục tồn tại"**.
     - Đưa thẻ tin hiển thị ngay trên bảng tin (kiểu giao diện tinh gọn tham khảo `jobquanhta.vn/viec-lam/`).
2. **Bước 2 — Mở khóa nút chia sẻ cộng đồng:**
   - **Chỉ sau khi bấm `Hoàn thành` thành công**, nút hành động mới được mở khóa với nhãn rõ ràng: **`📢 Đăng ngay tin vào nhóm cộng đồng`** (đổi từ *"Mở Nhóm Zalo Kli & Dán Tin Ngay"*).

### Giai đoạn 3: Quy chuẩn hiển thị công khai & Bảo vệ dữ liệu cá nhân
Trên website `https://congdongthethaokli.vercel.app/tim-kiem-chuyen-nhuong`, mỗi thẻ tin công khai **CHỈ ĐƯỢC PHÉP HIỂN THỊ**:
1. **Thông tin gói tập / nhu cầu ghép / tìm:** Loại nhu cầu, Tên CLB/Studio, Khu vực, Số buổi/Thời hạn còn lại, Chi phí chia sẻ, Khung giờ/Lưu ý.
2. **Tên người đăng:** Họ tên hoặc tên viết tắt (ví dụ: `HT`, `HZ`, `JJ`).
3. **Hình ảnh đại diện:** Ảnh phòng tập hoặc ảnh cá nhân **khi và chỉ khi người dùng bật cho phép hiển thị** (nếu không cho phép, hiển thị biểu tượng chữ cái viết tắt chuẩn giao diện `jobquanhta.vn/viec-lam/`).
4. **TUYỆT ĐỐI KHÔNG HIỂN THỊ CÔNG KHAI SỐ ĐIỆN THOẠI / EMAIL** trên thẻ tin mặc định.

### Giai đoạn 4: Nguyên tắc Ghép nối 20 ngày & Mở khóa SĐT khi bấm "Mua"
- **Với Bên Bán:**
  - Khi đăng tin thành công, hệ thống hiển thị rõ thông báo: *"⏳ Thông tin hiển thị trong 20 ngày, nếu bạn không đóng lệnh bán thì tin sẽ tiếp tục tồn tại"*.
  - Sau khi khớp lệnh thành công, Bên Bán nhắn CSKH/Admin hoặc bấm báo đóng lệnh để chuyển trạng thái sang **`Đã hoàn tất` (`closed`)**, tránh bị làm phiền.
- **Với Bên Mua:**
  - Xem danh sách thẻ tin gọn gàng (lọc theo nhu cầu, CLB, khu vực, từ khóa).
  - Khi thấy tin phù hợp, Bên Mua chủ động bấm nút **`🛒 Mua / Mở SĐT kết nối`**.
  - Hệ thống yêu cầu Bên Mua xác nhận tài khoản Google (hoặc thông tin định danh + **“Cam kết và Tiếp tục”**) -> **ghi nhận 1 dòng log Bên Mua vào Google Sheet CSKH** -> **lập tức mở thẻ SĐT của Bên Bán** kèm nút `📞 Gọi điện` / `💬 Zalo` và checklist đối chiếu tại quầy CLB.

### Giai đoạn 5: Hậu kiểm, Lưu vết & Miễn trừ pháp lý
- Áp dụng **Nguyên tắc "3 Không"**: Kli không đứng tên hợp đồng hộ · Không thu hộ/giữ tiền cọc · Không bảo lãnh cam kết miệng ngoài văn bản CLB.
- Mọi giao dịch chuyển nhượng/ghép thẻ phải đối chiếu trực tiếp tại quầy lễ tân CLB (GX Studio, California, Elite, Royal, Nova...).

---

## 3. KIẾN TRÚC ĐỔ DATA TỪ WEBSITE RA GOOGLE SHEETS & HƯỚNG DẪN CSKH

### 3.1. Website đổ dữ liệu ra nguồn nào? (Giải pháp 0đ, chuẩn Astro SSG)
Vì website chạy **Astro 5 SSG trên Vercel** (tối ưu tốc độ, chi phí 0đ), dữ liệu phát sinh từ 2 hành động của người dùng (**Bấm `Hoàn thành` khi đăng tin** và **Bấm `Mua` để mở SĐT**) sẽ đổ theo luồng:

`Website (/tim-kiem-chuyen-nhuong) ──(HTTP POST JSON)──▶ Google Apps Script Web App ──▶ Google Sheets ("CSKH Chuyển Nhượng Kli")`

- **Ưu điểm:**
  - Chi phí **0đ**, không cần thuê server backend hay quản trị cơ sở dữ liệu phức tạp.
  - Dữ liệu xuất hiện theo thời gian thực (**real-time sau 1–2 giây**) trên Google Sheets.
  - Đội ngũ CSKH và Ban Biên Tập (non-tech) mở Google Sheets trên máy tính hoặc điện thoại đọc, lọc, ghi chú được ngay.
  - Có thể nâng cấp nối thêm cảnh báo tự động về nhóm Zalo/Telegram của Admin khi có dòng mới.

### 3.2. Hướng dẫn ngắn gọn cho CSKH đọc & xử lý file trên Google Sheets (4 bước)
CSKH import file mẫu [CSKH_Data_Mau_10_Mua_10_Ban_Chuyen_Nhuong_Kli.csv](./CSKH_Data_Mau_10_Mua_10_Ban_Chuyen_Nhuong_Kli.csv) vào Google Sheets (chọn *Tệp ➔ Nhập ➔ Tải lên*, giữ mã hóa UTF-8) và vận hành theo 4 bước:

1. **Bật Bộ lọc (Filter) ở dòng tiêu đề (Dòng 1):**
   - Lọc cột `Vai_Tro` để tách nhanh **`Bên Bán`** (có thẻ/buổi cần nhượng) và **`Bên Mua`** (đã bấm mở SĐT hoặc gửi nhu cầu tìm).
2. **Kiểm tra cột bảo mật & pháp lý trước khi duyệt đăng CMS:**
   - Cột `Da_Dong_Y_Cam_Ket_09_12` **bắt buộc = `Đã đồng ý`**.
   - Kiểm tra cột `Cho_Phep_Hien_Thi_Anh` (`Có` / `Không`) để báo Anh Trô có được gắn ảnh phòng tập/cá nhân lên Keystatic hay chỉ hiện chữ cái viết tắt.
3. **Theo dõi ghép cặp & nhắc hạn 20 ngày:**
   - Khi Bên Mua bấm **"Mua"** trên một tin bán, Google Sheet ghi nhận mã tin tương ứng ở cột `Ma_Doi_Ung_Khop_Lenh` (ví dụ `KLI-BAN-01`).
   - CSKH nhắn Zalo hỏi thăm sau 24–48 giờ: nếu 2 bên đã khớp xong -> đổi `Trang_Thai_Lenh` sang **`Đã hoàn tất`** và báo Anh Trô chuyển trạng thái tin trên Keystatic sang `closed`.
   - Với các tin sắp chạm cột `Han_Hien_Thi_20_Ngay` mà chưa đóng, CSKH nhắn xác nhận Bên Bán có muốn đóng lệnh hay để tin tiếp tục hiển thị theo quy tắc 20 ngày.
4. **Quy ước màu sắc khuyến nghị trên Google Sheets (Conditional Formatting):**
   - 🟢 **Đang mở** (Xanh lá): Tin đang hiển thị trên web, chờ Bên Mua.
   - 🟡 **Đã mở SĐT / Đang trao đổi** (Vàng): Đã có Bên Mua bấm nút "Mua", CSKH đang theo dõi.
   - ⚪ **Đã hoàn tất** (Xám): Đã khớp lệnh xong và đóng tin.

### 3.3. Đoạn mã Google Apps Script mẫu (Em Phong DEV cài đặt trong 3 phút)
Trong Google Sheet, vào **Tiện ích mở rộng (Extensions) ➔ Apps Script**, dán đoạn mã sau rồi chọn **Deploy ➔ Web app (Who has access: Anyone)** và dán URL vào cấu hình `webhookUrl` của website:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('CSKH_Chuyen_Nhuong') || SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.maHoSo || '',
    new Date(),
    data.vaiTro || '',
    data.phuongThucDangNhap || '',
    data.daDongYCamKet ? 'Đã đồng ý' : 'Chưa đồng ý',
    data.hoTenHienThi || '',
    "'" + (data.sdtZalo || ''),
    data.email || '',
    data.nhuCau || '',
    data.coSoCLB || '',
    data.khuVuc || '',
    data.thoiHanSoBuoi || '',
    data.chiPhiChiaSe || '',
    data.khungGio || '',
    data.choPhepHienThiAnh ? 'Có' : 'Không',
    data.hanHienThi20Ngay || '',
    data.trangThaiLenh || 'Đang mở',
    data.maDoiUngKhopLenh || '',
    '',
    data.ghiChu || ''
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
```

---

## 4. MA TRẬN PHỐI HỢP GIỮA BAN BIÊN TẬP – CSKH – DEV – ADMIN (CHỊ ĐÔNG ĐÓNG GÓI)

| Bước trong luồng | Người chủ trì | Người phối hợp | Đầu ra cần bàn giao |
| :--- | :---: | :---: | :--- |
| **1. Tiếp nhận & Xác thực tài khoản Bên Bán (SĐT)** | **Admin (PO/PM) / Anh Giang** | CSKH | Xác nhận thẻ thật qua Zalo, cấp mã/mật khẩu đăng nhập SĐT (nếu không dùng Google). |
| **2. Nhận Data từ nút `Hoàn thành` & `Mua` trên Sheet** | **CSKH** | Em Phong DEV | Kiểm tra đủ trường bắt buộc, đối chiếu `Ma_Ho_So` và `Da_Dong_Y_Cam_Ket_09_12`. |
| **3. Duyệt & Đưa tin chuẩn lên Keystatic CMS** | **Anh Trô (Ban Biên Tập)** | CSKH | Nhập tin vào `Tìm Kiếm & Chuyển Nhượng` (`/keystatic`), kiểm tra không lộ SĐT ở mô tả, bật/tắt `allowDisplayAvatar`. |
| **4. Theo dõi khớp lệnh & Đóng tin sau 20 ngày** | **CSKH** | Anh Trô | Sau khi khớp lệnh thành công, CSKH cập nhật Google Sheet -> báo Anh Trô đổi trạng thái tin trên Keystatic sang `closed`. |
| **5. Bảo trì UI/Webhook & Nâng cấp Google OAuth** | **Em Phong DEV** | Anh Giang | Đảm bảo nút `Hoàn thành` lưu data trước khi mở `Đăng ngay tin vào nhóm cộng đồng`, giữ giao diện thẻ gọn sạch theo chuẩn `jobquanhta.vn`. |

---

## 5. DANH MỤC 3 TIN GIẢ ĐỊNH CỦA ANH TRÔ ĐÃ ĐƯA VÀO KEYSTATIC CMS

1. **Tin #1 (`HT` — 08 buổi LesMills):** [ghep-goi-kem-cap-gx-nguyen-thi-dinh-08-buoi-lesmills-ht.json](../src/content/exchange/ghep-goi-kem-cap-gx-nguyen-thi-dinh-08-buoi-lesmills-ht.json) — GX Studio Nguyễn Thị Định · Yên Hòa · `45.000đ/buổi LesMills` · Linh hoạt · SĐT bảo mật `0001122334` (ẩn mặc định, mở khi bấm "Mua").
2. **Tin #2 (`HZ` — 02 buổi LesMills):** [ghep-goi-kem-cap-gx-nguyen-thi-dinh-02-buoi-lesmills-hz.json](../src/content/exchange/ghep-goi-kem-cap-gx-nguyen-thi-dinh-02-buoi-lesmills-hz.json) — GX Studio Nguyễn Thị Định · Yên Hòa · `45.000đ/buổi LesMills` · Linh hoạt · SĐT bảo mật `3216549873` *(ghi nhận nguyên văn chuỗi số giả định từ đề bài)*.
3. **Tin #3 (`JJ` — 25 buổi Normal):** [ghep-goi-kem-cap-gx-nguyen-thi-dinh-25-buoi-normal-jj.json](../src/content/exchange/ghep-goi-kem-cap-gx-nguyen-thi-dinh-25-buoi-normal-jj.json) — GX Studio Nguyễn Thị Định · Yên Hòa · `35.000đ/buổi Normal` · Linh hoạt · SĐT bảo mật `0321456987`.

---

## 6. QUY HOẠCH NĂNG LỰC HẠ TẦNG & KIỂM SOÁT QUY MÔ THEO 4 GIAI ĐOẠN (EM PHONG DEV & CHỊ ĐÔNG)

### 6.1. Định nghĩa ngưỡng quy mô "LỚN" đối với kiến trúc SSG + Google Sheet Webhook
Kiến trúc 0đ hiện tại (**Astro SSG + Keystatic Cloud + Google Apps Script Webhook ➔ Google Sheets**) bước vào **ngưỡng quy mô "LỚN" — bắt buộc nâng cấp sang Hybrid/Backend API** khi chạm bất kỳ **1 trong 4 trần giới hạn** sau:

| Điểm nghẽn | Trần kỹ thuật thực tế | Mốc cảnh báo cho Kli (Ngưỡng "LỚN") | Hệ quả nếu vượt ngưỡng |
| :--- | :--- | :--- | :--- |
| **1. Tần suất lưu Keystatic (Vercel Hobby SSG)** | Tối đa **100 Deploy/ngày** · **100 GB băng thông/tháng** · **1 triệu CDN requests/tháng** (1 lần Save = 1 lần build ~30–60s). | **> 35–40 lượt đăng / sửa / đóng tin mỗi ngày** *(hoặc > 150–200 tin mở cùng lúc)* | Dồn hàng đợi build; vượt 100 deploy/ngày bị Vercel tạm khóa xuất bản 24h. |
| **2. Tải ghi đồng thời Google Apps Script** | Gmail cá nhân giới hạn **30 lượt chạy đồng thời** và **90 phút trigger/ngày**. | **> 20–25 người bấm `Hoàn thành` hoặc `Mua` trong cùng 1–2 giây** *(bài viral / livestream)* | Các request vượt ngưỡng 30 bị từ chối, gây thất thoát dòng data CSKH. |
| **3. Sức chứa vận hành Google Sheets & CSKH** | Bảng 20 cột có lọc/công thức bắt đầu chậm trên mobile từ **3.000–5.000 dòng**. | **> 3.000 dòng tích lũy/Sheet** hoặc **> 30–50 lượt ghép mới/ngày** | CSKH dễ sửa đè dòng, sót nhắc hạn 20 ngày, chậm đóng lệnh `closed`. |
| **4. Bảo mật SĐT & Xác thực phía Server** | SSG nhúng JSON vào trang tĩnh lúc build (người thường không thấy SĐT, nhưng người rành F12 vẫn xem được mã nguồn). | **> 100–200 Bên Bán thực tế** hoặc khi cần chống cò mồi quét SĐT tự động | Nguy cơ cò mồi spam Bên Bán ngoài luồng kiểm soát của Kli. |

### 6.2. Ma trận quy hoạch 4 giai đoạn (Lượng Users · Kiến trúc · CSKH · Ban Biên Tập)

| Tiêu chí | **GĐ 1: Khởi tạo / Pilot** *(Hiện tại)* | **GĐ 2: Tăng trưởng** *(Mở rộng nhiều CLB)* | **GĐ 3: Quy mô "LỚN"** *(Tự động hóa Sàn)* | **GĐ 4: Hệ sinh thái** *(Toàn quốc)* |
| :--- | :--- | :--- | :--- | :--- |
| **Users / Tháng** | `0 – 2.000` lượt truy cập · `10 – 150` tài khoản | `2.000 – 15.000` lượt truy cập · `150 – 1.000` tài khoản | `15.000 – 50.000` lượt truy cập · `1.000 – 5.000` tài khoản | `> 50.000+` lượt truy cập · `> 5.000+` tài khoản |
| **Tải giao dịch / Ngày** | `< 10` tin & lượt bấm "Mua"/ngày (`< 300` dòng/tháng) | `10 – 35` tin & lượt bấm "Mua"/ngày (`300 – 1.000` dòng/tháng) | `35 – 150` tin & lượt bấm "Mua"/ngày (`1.000 – 4.500` dòng/tháng) | `> 150+` giao dịch/ngày, đa tỉnh thành |
| **Kiến trúc kỹ thuật** | **0đ:** Astro SSG + Keystatic + Google Sheet Webhook | **0đ tối ưu:** Tách Sheet theo tháng + cảnh báo Zalo/Telegram; chuẩn bị Supabase Free | **Hybrid (Bắt buộc):** Bài viết/Danh bạ giữ **SSG + Keystatic**; riêng `/tim-kiem-chuyen-nhuong` chuyển sang **Supabase (DB + Google OAuth thật + API trả SĐT phía Server)** | **Platform độc lập:** Vercel Pro + DB nâng cấp + API đối soát chuỗi CLB đối tác |
| **Kiểm soát của CSKH** | **1 người kiêm nhiệm:** Đọc Sheet 2 lần/ngày, ghép & nhắc hạn 20 ngày thủ công | **1–2 người:** Chia phụ trách theo cột `Nguoi_Phu_Trach_CSKH` (HN/HCM), tô màu hạn 20 ngày | **2–3 người trên Dashboard quản trị:** Tự động nhắc hạn 20 ngày & cho Bên Bán tự bấm đóng lệnh | **Đội CSKH theo SLA:** Phân bổ ticket tự động, đo tỉ lệ khớp lệnh theo CLB |
| **Kiểm soát của Ban Biên Tập** | **1 người (Anh Trô):** Gom duyệt Keystatic **2 khung giờ/ngày** (vd 11h30 & 17h30, tốn `5–10` deploy/ngày) | **1–2 người:** Gom lô duyệt tin (< 30 lần lưu/ngày), tập trung Review & Danh bạ CLB | **Giải phóng hoàn toàn khỏi nhập tay tin chuyển nhượng:** Tập trung nội dung SEO & kiểm duyệt chất lượng | Vận hành cổng nội dung & chiến dịch cộng đồng song song với sàn tự động |
| **Chi phí hạ tầng dự kiến** | **0đ / tháng** | **0đ / tháng** | **0đ – ~\$20–\$25/tháng** *(Supabase + Vercel)* | Theo lưu lượng thực tế |

### 6.3. Checklist 5 chỉ số "Đèn đỏ" rà soát cuối tuần (Kích hoạt chuyển sang GĐ 3)
CSKH và Ban Biên Tập kiểm tra 5 mốc sau vào cuối mỗi tuần — chạm **bất kỳ 1 mục nào** lập tức báo PO/PM và Em Phong DEV kích hoạt nâng cấp sang **Hybrid + Supabase API**:
1. 🔴 **Số lần Save trên Keystatic > 35 lần/ngày** kéo dài quá 3 ngày liên tiếp.
2. 🔴 **Google Sheet CSKH vượt 2.000 dòng/tháng** hoặc xuất hiện chậm/sửa đè dòng giữa các CSKH.
3. 🔴 **Phát hiện cò mồi / spam gọi Bên Bán** dù không có log Bên Mua bấm `"Mua"` trên Sheet.
4. 🔴 **Tỉ lệ tin tồn quá 20 ngày chưa đóng > 30%** do CSKH không kịp nhắn tay từng người bán.
5. 🔴 **Chuẩn bị chạy chiến dịch viral / truyền thông lớn** dự kiến kéo > 1.000 lượt truy cập vào trang `/tim-kiem-chuyen-nhuong` trong cùng khung giờ.

