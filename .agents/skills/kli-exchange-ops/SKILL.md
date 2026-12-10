---
name: kli-exchange-ops
description: >-
  Quy chuẩn vận hành Mini-project "Chuyển nhượng Kli" (chuẩn 2C) cho Ban Biên Tập, CSKH, Admin (PO/PM) và DEV: áp dụng điều khoản "Cam kết và Tiếp tục" (Slide 05 - 09/12/2026), xác thực Bên Mua (Google) & Bên Bán (Google / Admin cấp quyền SĐT), bảo mật ẩn SĐT mặc định, quy tắc hiển thị 20 ngày, luồng bấm "Hoàn thành" lưu Data Google Sheet trước khi đăng nhóm cộng đồng và bấm "Mua" mở thẻ SĐT.
---

# KLI EXCHANGE OPS — QUY TRÌNH PHỐI HỢP MINI-PROJECT "CHUYỂN NHƯỢNG KLI" (CHUẨN 2C)

Tài liệu kỹ năng chuyên biệt do **Anh Giang** (điều phối) và **Chị Đông** (đóng gói) ban hành ngày **09/12/2026**, giúp **Ban Biên Tập (Anh Trô)**, **CSKH**, **Admin (PO/PM)** và **Em Phong DEV** phối hợp đồng bộ, minh bạch và giảm tối đa rủi ro pháp lý.

---

## 1. NGUYÊN TẮC CỐT LÕI (BẮT BUỘC TUÂN THỦ)

1. **Điều khoản “Cam kết và Tiếp tục” (Slide 05 – Mục 02, bổ sung 09/12/2026):**
   - Mọi luồng đăng nhập / đăng ký của **Bên Bán** và **Bên Mua** bắt buộc hiển thị nguyên văn đồng ý cho phép Cộng đồng thể thao Kli xử lý dữ liệu cá nhân (`Email`, `Tên`, `Số điện thoại` nếu cung cấp) nhằm cá nhân hóa trải nghiệm và gửi email xác thực tài khoản, cùng đồng ý Điều khoản minh bạch & Chính sách người dùng của Kli.
   - Tuyệt đối không gắn nhầm link bên thứ ba (gỡ bỏ hoàn toàn link mẫu `coccoc.com` nếu sao chép từ bản nháp).
2. **Bảo mật hiển thị trên Website (`/tim-kiem-chuyen-nhuong`):**
   - Thẻ tin công khai **chỉ hiển thị**: thông tin gói tập / nhu cầu ghép / tìm, Họ tên (hoặc tên viết tắt) và hình ảnh đại diện (phòng tập/cá nhân) **khi người dùng cho phép hiển thị**.
   - **Ẩn hoàn toàn SĐT & Email** trên thẻ tin mặc định. SĐT Bên Bán chỉ mở khi Bên Mua chủ động bấm nút **`Mua / Mở SĐT kết nối`** và hoàn tất xác thực lưu vết CSKH.
3. **Quy tắc hiển thị 20 ngày:**
   - Mọi Bên Bán khi hoàn tất đăng tin đều nhận thông báo: *"Thông tin hiển thị trong 20 ngày, nếu bạn không đóng lệnh bán thì tin sẽ tiếp tục tồn tại"*.
4. **Luồng lưu Data trước — Chia sẻ cộng đồng sau:**
   - Trong Modal tạo tin, người dùng bắt buộc bấm **`✅ Hoàn thành & Lưu thông tin`** để đẩy dữ liệu về nguồn CSKH (`Google Apps Script -> Google Sheets`), **sau đó mới mở khóa nút `📢 Đăng ngay tin vào nhóm cộng đồng`**.
5. **Nguyên tắc "3 Không" của Kli:**
   - Không đứng tên hợp đồng hộ · Không thu tiền/giữ cọc · Không bảo lãnh cam kết miệng ngoài văn bản chính thức tại quầy CLB.

---

## 2. QUY TRÌNH PHỐI HỢP THEO VAI TRÒ

### 2.1. Admin / Brand Governance (PO/PM & Anh Giang)
- Quản lý danh sách **Bên Bán xác thực trực tiếp bằng SĐT** (cấp mật khẩu/mã truy cập tương tự cơ chế `groupxstudio.vercel.app/login` khi Bên Bán không dùng Google Login).
- Kiểm soát link Google Apps Script Webhook kết nối giữa website và file **Google Sheets CSKH**.

### 2.2. Bộ phận Chăm sóc Khách hàng (CSKH)
- Mở file Google Sheets nhận data từ website (cấu trúc cột theo `docs/CSKH_Data_Mau_10_Mua_10_Ban_Chuyen_Nhuong_Kli.csv`).
- **Bước 1 (Tiếp nhận):** Kiểm tra dòng mới có `Vai_Tro` (`Bên Bán` / `Bên Mua`), xác nhận `Da_Dong_Y_Cam_Ket_09_12 = Đã đồng ý`.
- **Bước 2 (Chuyển giao Biên tập):** Với tin `Bên Bán` hợp lệ, gửi mã hồ sơ + cờ `Cho_Phep_Hien_Thi_Anh` sang Anh Trô để đưa lên Keystatic CMS.
- **Bước 3 (Theo dõi ghép nối):** Khi có dòng `Bên Mua` bấm mở khóa SĐT (ghi mã tin ở cột `Ma_Doi_Ung_Khop_Lenh`), chủ động nhắn Zalo sau 24–48h kiểm tra tiến độ đối chiếu tại quầy CLB.
- **Bước 4 (Đóng lệnh & Nhắc hạn 20 ngày):** Khi 2 bên chốt xong, đổi `Trang_Thai_Lenh` thành `Đã hoàn tất` và báo Anh Trô chuyển tin trên Keystatic sang `closed`. Với tin đến mốc `Han_Hien_Thi_20_Ngay`, hỏi Bên Bán xác nhận đóng hay giữ tin tiếp tục tồn tại.

### 2.3. Ban Biên Tập / CMS (Anh Trô)
- Quản trị tin trong Keystatic CMS ➔ **`Tìm Kiếm & Chuyển Nhượng`** (`src/content/exchange/*.json`).
- Bắt buộc kiểm tra 5 mục trước khi lưu:
  1. Không ghi lộ SĐT vào `title` hoặc `scheduleNote` (SĐT chỉ điền riêng vào trường `contactPhone` để hệ thống tự động ẩn/mở theo nút "Mua").
  2. Điền đúng `role` (`seller` / `buyer`), `displayDays` (`20`), `consentAccepted` (`true`).
  3. Chỉ bật `allowDisplayAvatar = true` khi người dùng đồng ý trên bảng CSKH.
  4. Ghi đúng đơn giá chia sẻ & thời hạn/số buổi còn lại (chuẩn 5W1H).
  5. Chuyển `status` sang `closed` ngay khi CSKH báo đã hoàn tất giao dịch.

### 2.4. Kỹ thuật UX/UI & Hệ thống (Em Phong DEV)
- Duy trì schema đồng bộ giữa `keystatic.config.ts`, `src/content.config.ts` và trang `src/pages/tim-kiem-chuyen-nhuong.astro`.
- Giao diện thẻ tin tham chiếu sự gọn gàng, dễ quét của `jobquanhta.vn/viec-lam/`: Avatar vuông bo góc (hoặc chữ cái viết tắt nếu ẩn ảnh), giá chia sẻ nổi bật, thông số tách dấu chấm, ẩn SĐT công khai, nút `Mua / Mở SĐT kết nối` rõ ràng ở đáy thẻ.
- Đảm bảo sau khi push code hoặc cập nhật Keystatic, Vercel build thành công (`Ready`) và trang `/tim-kiem-chuyen-nhuong` không lộ SĐT trong HTML hiển thị công khai.

---

## 3. KIỂM SOÁT QUY MÔ & 5 CHỈ SỐ "ĐÈN ĐỎ" NÂNG CẤP HẠ TẦNG

Để tránh đụng trần **Vercel Hobby (100 deploy/ngày)** và **Google Apps Script (30 lượt chạy đồng thời)** trong GĐ 1–2 (`< 15.000` lượt truy cập/tháng):
- **Ban Biên Tập (Anh Trô):** Gom duyệt/nhập tin chuyển nhượng theo **2 khung giờ cố định/ngày** (giữ `< 30` lần Save/ngày).
- **CSKH:** Khi Google Sheet chạm `1.000 – 2.000` dòng thì tách tab/file theo từng tháng (`T12-2026`, `T01-2027`).
- **5 mốc "Đèn đỏ" (cuối tuần chạm 1 mốc ➔ báo PO/PM & DEV chuyển sang GĐ 3: Supabase DB + Google OAuth thật + API bảo mật SĐT phía Server):**
  1. Keystatic Save **> 35 lần/ngày** kéo dài quá 3 ngày liên tiếp.
  2. Google Sheet vượt **2.000 dòng/tháng** hoặc chậm/sửa đè dữ liệu.
  3. Xuất hiện **spam/cò mồi gọi Bên Bán** mà không có log Bên Mua bấm `"Mua"` trên Sheet.
  4. Tỉ lệ tin quá hạn **20 ngày chưa đóng > 30%**.
  5. Chuẩn bị chiến dịch viral dự kiến **> 1.000 người truy cập cùng khung giờ** vào `/tim-kiem-chuyen-nhuong`.

