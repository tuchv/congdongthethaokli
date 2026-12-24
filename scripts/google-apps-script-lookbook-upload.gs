/**
 * ============================================================================
 * GOOGLE APPS SCRIPT: NHẬN ẢNH TRỰC TIẾP KHÔNG CẦN ĐĂNG NHẬP GOOGLE
 * Dành cho: Christmas Lookbook '26 — Cộng Đồng Thể Thao Kli
 * ============================================================================
 *
 * CÁCH CÀI ĐẶT 1 LẦN DUY NHẤT (MẤT ~3 PHÚT, MIỄN PHÍ 0Đ):
 * 1. Tạo 1 thư mục trên Google Drive (vd: "Christmas Lookbook 26 - Anh Hoi Vien")
 *    -> Lấy DRIVE_FOLDER_ID từ đường link thư mục:
 *       https://drive.google.com/drive/folders/>>>DAY_LA_FOLDER_ID<<<
 * 2. Tạo 1 file Google Sheet mới (vd: "Kiem Duyet Anh Christmas Lookbook 26")
 *    -> Lấy SHEET_ID từ đường link file Sheet:
 *       https://docs.google.com/spreadsheets/d/>>>DAY_LA_SHEET_ID<<</edit
 * 3. Vào https://script.google.com -> Dự án mới (New Project) -> Dán toàn bộ code này.
 * 4. Điền DRIVE_FOLDER_ID và SHEET_ID vào 2 dòng cấu hình bên dưới -> bấm Lưu (Ctrl+S).
 * 5. Bấm "Triển khai" (Deploy) -> "Tùy chọn triển khai mới" (New deployment):
 *    - Loại: "Ứng dụng web" (Web app)
 *    - Thực thi dưới dạng (Execute as): "Tôi" (Me)
 *    - Ai có quyền truy cập (Who has access): "Bất kỳ ai" (Anyone)  <-- BẮT BUỘC ĐỂ KHÔNG HỎI ĐĂNG NHẬP!
 * 6. Bấm Triển khai -> Cấp quyền Drive & Sheets -> Copy đường link Web App (https://script.google.com/macros/s/.../exec).
 * 7. Dán đường link đó vào Keystatic -> "Sự Kiện & Lookbook" -> "Cấu Hình Sự Kiện Christmas Lookbook '26"
 *    -> ô "Link nhận ảnh trực tiếp KHÔNG cần đăng nhập (uploadWebhookUrl)" -> Bấm Save!
 */

const DRIVE_FOLDER_ID = 'THAY_DRIVE_FOLDER_ID_CUA_BAN_TAI_DAY';
const SHEET_ID = 'THAY_SHEET_ID_CUA_BAN_TAI_DAY';
const SHEET_NAME = 'AnhChoDuyet';

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: "Christmas Lookbook '26 Upload Receiver" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'Khong co du lieu gui len.' });
    }

    const payload = JSON.parse(e.postData.contents);
    const category = String(payload.category || 'body-combat').trim();
    const categoryName = String(payload.categoryName || category).trim();
    const author = String(payload.author || 'Hoi vien Cong dong Kli').trim().slice(0, 120);
    const caption = String(payload.caption || '').trim().slice(0, 500);
    const files = Array.isArray(payload.files) ? payload.files.slice(0, 5) : [];

    if (files.length === 0) {
      return jsonResponse({ ok: false, error: 'Vui long chon it nhat 1 anh.' });
    }

    const folder = DriveApp.getFolderById(DRIVE_FOLDER_ID);
    const ss = SpreadsheetApp.openById(SHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        'Thoi gian gui (UTC+7)',
        'Trang thai duyet',
        'Ma chu de (category)',
        'Ten chu de',
        'Nguoi gui / HLV',
        'Chu thich',
        'Link xem anh Drive',
        'Link dan vao Keystatic (Copy cot nay)',
      ]);
      sheet.setFrozenRows(1);
    }

    const timestamp = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');
    const savedLinks = [];

    files.forEach(function (f, idx) {
      const base64Data = String(f.base64 || '').replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, '');
      if (!base64Data) return;

      const mimeType = f.mimeType || 'image/jpeg';
      const ext = mimeType.indexOf('png') !== -1 ? 'png' : 'jpg';
      const safeCat = category.replace(/[^a-z0-9-]/gi, '-').toLowerCase();
      const fileName = 'christmas26-' + safeCat + '-' + Date.now() + '-' + (idx + 1) + '.' + ext;

      const decoded = Utilities.base64Decode(base64Data);
      const blob = Utilities.newBlob(decoded, mimeType, fileName);
      const driveFile = folder.createFile(blob);

      // Mo quyen xem cong khai qua link de hien thi luon tren Lookbook khi BBT duyet
      driveFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

      const fileId = driveFile.getId();
      const viewUrl = 'https://drive.google.com/file/d/' + fileId + '/view';
      const keystaticUrl = 'https://drive.google.com/thumbnail?id=' + fileId + '&sz=w1600';

      sheet.appendRow([
        timestamp,
        'pending',
        category,
        categoryName,
        author,
        caption || ('Khoanh khac ' + categoryName + " — Christmas Lookbook '26"),
        viewUrl,
        keystaticUrl,
      ]);

      savedLinks.push(keystaticUrl);
    });

    return jsonResponse({
      ok: true,
      count: savedLinks.length,
      message: 'Da nhan ' + savedLinks.length + ' anh thanh cong. BTC se kiem duyet som!',
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : 'Loi he thong khi luu anh.',
    });
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
