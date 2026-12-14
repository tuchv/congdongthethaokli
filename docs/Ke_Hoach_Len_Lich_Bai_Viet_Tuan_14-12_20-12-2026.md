# KẾ HOẠCH LÊN LỊCH ĐĂNG BÀI TUẦN 14/12 – 20/12/2026 & HƯỚNG DẪN VẬN HÀNH "LÊN LỊCH ĐĂNG BÀI" KEYSTATIC

- **Dự án:** Cộng Đồng Thể Thao Kli (`congdongthethaokli.vercel.app`)
- **Phụ trách triển khai:** Em Phong DEV (Tính năng Lên lịch Keystatic + Auto-Publish) & Anh Trô CMS (Lịch bài tuần 14/12–20/12 + Khung CSV 57 HLV HN & HCM)
- **Ngày hoàn thiện:** `12/12/2026`

---

## 1. Giải pháp kỹ thuật "Lên lịch đăng bài" trên Keystatic (Em Phong DEV)

### 1.1. Trải nghiệm thao tác cho Ban Biên Tập trên `/keystatic` (Tương tự Facebook)
Trong mục **Bài Viết & Tin Tức (`posts`)** trên Keystatic CMS:
1. Trường **Trạng thái bài viết (`status`)** đã bổ sung thêm lựa chọn thứ 3:
   - `🟢 Xuất bản ngay (Published)`
   - **`🕒 Lên lịch đăng bài (Scheduled)`** *(Mới)*
   - `🟡 Bản nháp (Draft)`
2. Bổ sung 2 trường chọn thời gian chuẩn giờ Việt Nam (`UTC+7` — tránh hoàn toàn lỗi lệch múi giờ 7 tiếng của trường datetime mặc định):
   - **`📅 Ngày lên lịch đăng bài (scheduledDate)`**: Chọn ngày từ lịch.
   - **`⏰ Khung giờ lên lịch đăng bài (scheduledTime)`**: Chọn nhanh các khung giờ vàng từ `06:00` đến `22:00` (`08:00`, `12:00`, `16:30`, `19:00`, `19:30`, `20:00`, `22:00`...).
3. **Cơ chế ẩn/hiện bảo mật & đồng nhất (`src/utils/postVisibility.ts`):**
   - Trước giờ hẹn (`now < scheduledDate + scheduledTime` theo `UTC+7`), bài viết **ẩn hoàn toàn** trên cả 3 nơi: Trang chủ (`/`), Danh sách bài viết (`/bai-viet`) và Đường dẫn chi tiết (`/bai-viet/<slug>` trả về `404`).
   - Đúng giờ hẹn, bài tự động hiển thị lên website và lấy ngày lên lịch làm ngày xuất bản chuẩn Việt Nam.

### 1.2. Cơ chế Tự Động Xuất Bản (0đ, 0 build thừa trên Vercel Hobby)
Vì website chạy **Astro SSG thuần (`prerender = true`)**, Em Phong đã tạo sẵn bộ tự động hóa cực gọn:
- **Script kiểm tra thông minh:** `scripts/check-scheduled-posts.mjs`
- **GitHub Actions Cron:** `.github/workflows/scheduled-publish.yml` (chạy mỗi **30 phút** miễn phí trên GitHub)
- **Cách hoạt động tiết kiệm 100% tài nguyên:**
  1. Quét các file trong `src/content/posts/*.mdoc` có `status: scheduled` đã qua mốc giờ hẹn `UTC+7`.
  2. Gửi yêu cầu `HEAD` nhẹ tới `https://congdongthethaokli.vercel.app/bai-viet/<slug>`.
  3. **Nếu bài đã live (`200 OK`) hoặc chưa tới giờ bài nào** ➔ Dừng ngay trong ~3 giây (**0 lần build thừa trên Vercel**).
  4. **Chỉ khi phát hiện bài vừa tới giờ mà vẫn trả `404`** ➔ Tự động gọi `VERCEL_DEPLOY_HOOK_URL` để Vercel build lại nhánh `main` và xuất bản bài lên web!

### 1.3. Thao tác kích hoạt 1 lần duy nhất cho PO/PM (2 phút)
1. Mở **Vercel Dashboard** (`congdongthethaokli`) ➔ **Settings** ➔ **Git** ➔ **Deploy Hooks**.
2. Tạo Hook mới: Name = `Kli Scheduled Publish`, Git Branch = `main` ➔ bấm **Create Hook** và **Copy URL**.
3. Mở **GitHub Repo** (`https://github.com/tuchv/congdongthethaokli`) ➔ **Settings** ➔ **Secrets and variables** ➔ **Actions** ➔ **New repository secret**:
   - Name: `VERCEL_DEPLOY_HOOK_URL`
   - Secret: dán URL vừa copy ở bước 2 ➔ **Add secret**.
4. *(Tùy chọn test ngay)* Vào tab **Actions** trên GitHub ➔ chọn `Auto-Publish Scheduled Posts (Kli CMS)` ➔ bấm **Run workflow**.

---

## 2. Lịch Xuất Bản Tuần Tiếp Theo: 14/12 – 20/12/2026 (10 bài | 1–2 bài/ngày)

Toàn bộ **10 bài viết** dưới đây đã được Anh Trô tạo sẵn trong `src/content/posts/*.mdoc` ở trạng thái **`status: scheduled`** (chưa lộ ra website ngày `12/12`, Ban Biên Tập có thể mở `/keystatic` để xem, chỉnh ảnh hoặc điều chỉnh khung giờ trước khi air):

| STT | Ngày & Giờ đăng (UTC+7) | File `.mdoc` & Tiêu đề bài viết | Chuyên mục | Nội dung & CTA trọng tâm |
| :---: | :--- | :--- | :---: | :--- |
| **1** | **Thứ 2, 14/12 · 08:00** | `cap-nhat-group-x-nguyen-thi-dinh-tuan-07-12-goi-unlimited-day-pass.mdoc` — **Cập Nhật Group X Nguyễn Thị Định (07/12–13/12): Gói Unlimited Day Pass 150k, Tăng Lên 46 Lớp & Bí Kíp Chọn Gói Cho 4 Nhóm Hội Viên** | `group-x` | **Bài Đinh Track 1:** Biến động 41➔46 lớp, 4 đêm Launching, Unlimited Day Pass 150k, bảng chọn gói cho 4 nhóm đối tượng + CTA `/tim-kiem-chuyen-nhuong` |
| **2** | **Thứ 2, 14/12 · 19:00** | `review-goi-unlimited-day-pass-150k-tap-2-3-lop-lien-tiep-gx-nguyen-thi-dinh.mdoc` — **Đánh Giá Chi Tiết Gói Unlimited Day Pass 150k Tại GX Nguyễn Thị Định: Combo 2–3 Lớp Liên Tiếp Có Thực Sự Lời?** | `group-x` | Tính bài toán chi phí 1–4 lớp/ngày, 3 combo nối lớp thực tế (Tối T2, Sáng T7, Chiều-Tối CN) + so sánh với Ghép thẻ |
| **3** | **Thứ 3, 15/12 · 08:00** | `diem-danh-27-hlv-group-x-studio-nguyen-thi-dinh-hai-tuan-dau-thang-12.mdoc` — **Điểm Danh 27 HLV Group X Studio Nguyễn Thị Định (30/11–13/12): Ai Dạy Nhiều Lớp Nhất & 3 Gương Mặt Mới Gây Sốt** | `group-x` | **Bài Đinh Track 2 (Hà Nội):** Số liệu 2 tuần từ CSV (Paul 15 lớp, Hiro 8 lớp + 1 Ft, 3 HLV mới Kala/Đào Hà/Emmy) + Vote HLV |
| **4** | **Thứ 4, 16/12 · 08:00** | `body-pump-but-pha-tai-gx-nguyen-thi-dinh-vi-sao-3-lop-kin-cho-25-25.mdoc` — **Body Pump Bứt Phá 79,5% Lấp Đầy Tại GX Nguyễn Thị Định: Vì Sao 3 Ca Tối Của Lavine, Matt & Kala Đều Kín 25/25?** | `group-x` | Phân tích Body Pump tăng 6➔8 lớp (`159/200`, `79,5%`), 3 ca tối full `25/25`, kiến thức LesMills & mẹo săn ca sáng/tối |
| **5** | **Thứ 4, 16/12 · 19:30** | `chon-goi-tap-group-x-cho-4-nhom-hoi-vien-va-cach-ghep-the-minh-bach.mdoc` — **Cẩm Nang Chọn Gói Group X Cho 4 Nhóm Hội Viên Điển Hình & Cách Dùng "Ghép Thẻ - Chuyển Nhượng" Chỉ Từ 35k/Buổi** | `community` | Chuyên đề CTA sâu: So sánh 4 đối tượng đi tập & hướng dẫn 3 bước đăng tin / bấm `Mua / Kết nối` bảo mật SĐT |
| **6** | **Thứ 5, 17/12 · 08:00** | `toan-canh-30-hlv-gx-viet-tphcm-don-ngay-mo-lai-studio-moi-21-12.mdoc` — **Toàn Cảnh 30 HLV GX Việt TP.HCM & Lịch 61 Lớp/Tuần: Chuẩn Bị Gì Trước Ngày Tái Xuất Studio Mới 21/12?** | `group-x` | **Bài Đinh Track 2 (TP.HCM):** 30 HLV, 2 phòng GX & Cycling, 4 gói tập & thông báo chuyển studio 28/11–20/12 mở lại 21/12 + Vote HLV HCM |
| **7** | **Thứ 6, 18/12 · 08:00** | `nhom-lop-normal-va-workshop-moi-tai-gx-nguyen-thi-dinh-bum-tums-tunny-dance.mdoc` — **Lớp Normal & Workshop Mới Tại GX Nguyễn Thị Định: Bum & Tums Chạm Đỉnh 25/25, Ra Mắt TUNNY DANCE, Dance Sport & Belly Dance** | `group-x` | Khai thác lớp Normal tăng mạnh (Bum & Tums 62 lượt), lớp mới TUNNY DANCE/Dance Sport/Belly Dance + Gói Normal từ 31,8k/buổi |
| **8** | **Thứ 6, 18/12 · 19:00** | `so-sanh-hai-mo-hinh-studio-lesmills-chuyen-biet-ha-noi-va-tphcm.mdoc` — **So Sánh Hai Studio Group X Bản Quyền Les Mills Tiêu Biểu: GX Nguyễn Thị Định (Hà Nội) & GX Việt (TP.HCM)** | `group-x` | Bảng đối chiếu khách quan 2 đầu cầu (46 vs 61 lớp, 27 vs 30 HLV, Cycling vs Dance/Workshop, gói tập & chính sách) |
| **9** | **Thứ 7, 19/12 · 16:30** | `checklist-san-slot-22h-chu-nhat-va-chuan-bi-lich-tap-tuan-moi-gx-studio.mdoc` — **Checklist Trước Giờ Vàng Công Bố Lịch (16h Thứ 7) & Săn Slot 22h Chủ Nhật Tại Group X Studio Nguyễn Thị Định** | `community` | Bắn đúng 16:30 Thứ Bảy ngay sau khi studio công bố lịch tuần mới — kéo traffic sang bảng tin ghép thẻ trước 22h CN |
| **10** | **Chủ Nhật, 20/12 · 09:00** | `tong-ket-xu-huong-hlv-va-binh-chon-top-hlv-group-x-yeu-thich-thang-12.mdoc` — **Tổng Kết Xu Hướng Group X Giữa Tháng 12 & Mở Cổng Bình Chọn HLV Được Hội Viên Kli Yêu Thích Nhất (Hà Nội & TP.HCM)** | `community` | Bài chốt tuần mở 2 cổng bình chọn HLV Hà Nội & TP.HCM phục vụ Ban Biên Tập cập nhật liên tục file CSV HLV |

---

### 2.1. Bổ sung 5 bài Dinh Dưỡng lên lịch chờ tuần này (`15/12 – 19/12 · 12:00`, để trống ảnh thumbnail cho BTC edit sau)

| STT | Ngày & Giờ đăng (UTC+7) | File `.mdoc` & Tiêu đề bài viết | Chuyên mục | Nguồn & Trạng thái ảnh |
| :---: | :--- | :--- | :---: | :--- |
| **11** | **Thứ 3, 15/12 · 12:00** | `4-khoang-chat-vang-phong-chuot-rut-khi-tap-cuong-do-cao-theo-vinmec.mdoc` — **4 Khoáng Chất Vàng Phòng Chuột Rút Khi Tập Cường Độ Cao (Body Combat, Pump & Chạy Bộ) Theo Khuyến Nghị Vinmec** | `nutrition` | Nguồn Vinmec • *Trống `coverImage` (chờ BTC edit)* |
| **12** | **Thứ 4, 16/12 · 12:00** | `12-thuc-pham-giam-chuot-rut-co-bap-tu-nhien-de-mua-cho-nguoi-di-tap.mdoc` — **12 Thực Phẩm Giảm Chuột Rút Cơ Bắp Tự Nhiên Cho Người Đi Tập: Từ Nước Dừa, Khoai Lang Đến Sữa Chua & Cá Hồi** | `nutrition` | Nguồn Vinmec • *Trống `coverImage` (chờ BTC edit)* |
| **13** | **Thứ 5, 17/12 · 12:00** | `thuc-don-banh-men-tu-nhien-va-healthy-food-tu-hlv-mari-cho-hoi-vien-tap-luyen.mdoc` — **Góc Bếp Cộng Đồng: Thực Đơn Bánh Men Tự Nhiên & Healthy Food Rõ Calo Từ Gia Đình HLV Mari Cho Hội Viên Tập Luyện** | `nutrition` | Nguồn NotebookLM `Dinh dưỡng tập luyện.md` • *Trống `coverImage`* |
| **14** | **Thứ 6, 18/12 · 12:00** | `an-gi-truoc-va-sau-khi-tap-2-3-lop-group-x-de-du-suc-khong-chuot-rut.mdoc` — **Ăn Gì Trước & Sau Khi Tập 2–3 Lớp Group X Để Đủ Sức, Không Chuột Rút & Kiểm Soát Calo Hiệu Quả?** | `nutrition` | Kết hợp Vinmec + `Dinh dưỡng tập luyện.md` • *Trống `coverImage`* |
| **15** | **Thứ 7, 19/12 · 12:00** | `sua-chua-hy-lap-kombucha-va-thuc-pham-len-men-tro-thu-phuc-hoi-co-bap-cuoi-tuan.mdoc` — **Sữa Chua Hy Lạp, Kombucha & Thực Phẩm Lên Men: Trợ Thủ Bù Điện Giải, Tiêu Hóa & Phục Hồi Cơ Bắp Cho Dân Thể Thao** | `nutrition` | Kết hợp Vinmec + `Dinh dưỡng tập luyện.md` • *Trống `coverImage`* |

---

## 3. Bộ khung Content HLV (`docs/Khung_Content_HLV_HN_HCM_30-11_13-12-2026.csv`)

- **Tổng quy mô:** **`57` HLV** (`27` HLV Hà Nội từ `groupxstudio.vercel.app/#hlv` + `30` HLV TP.HCM từ `gxviet.com/#hlv`), định dạng **UTF-8 with BOM** (mở thẳng bằng Excel hoặc Google Sheets không lỗi font tiếng Việt).
- **Cấu trúc 18 cột:** Tách rõ `Số lớp Tuần 1 (30/11–06/12)`, `Chi tiết bộ môn Tuần 1`, `Số lớp Tuần 2 (07/12–13/12)`, `Chi tiết bộ môn Tuần 2`, `Tổng lớp chính 2 tuần`, `Tổng hợp lớp theo bộ môn 2 tuần`, `Tỷ lệ lấp đầy / Trạng thái slot`, kèm **3 cột mở cho Ban Biên Tập cập nhật liên tục**:
  1. `Qua_Trinh_Giang_Day_Va_Dau_An_BBT`
  2. `Su_Yeu_Thich_Hoi_Vien_Vote_Feedback_BBT`
  3. `Goc_Khai_Thac_Bai_Viet_De_Xuat` & `Trang_Thai_Bien_Tap`
- **Ghi chú minh bạch dữ liệu:**
  - **Hà Nội (`groupxstudio.vercel.app`):** Đầy đủ **100% số liệu thực tế cả 2 tuần** (`41` lớp Tuần 1 từ lưu trữ `03/12/2026` + `46` lớp Tuần 2 đối chiếu trực tiếp `12/12/2026`, có ghi chú rõ 3 buổi đồng dẫn `Ft` đêm Launching).
  - **TP. Hồ Chí Minh (`gxviet.com`):** Ghi nhận chính xác `30` HLV & khung lịch định kỳ `61` lớp Tuần `07/12–13/12/2026`; riêng Tuần 1 (`30/11–06/12`) ghi rõ `N/A (Tạm ngưng từ 28/11)` do CLB thông báo tạm dừng hoạt động để chuyển studio mới (dự kiến mở lại `21/12/2026`) và website không lưu lịch tuần quá khứ.
