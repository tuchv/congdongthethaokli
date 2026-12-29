/**
 * KLI EDITORIAL OS — ĐỒNG BỘ 2 CHIỀU TAB "PM/PO & NỢ TECH" VỚI GOOGLE SHEET (0Đ)
 *
 * Hướng dẫn cài đặt (2 phút — PO/PM tự làm trên tài khoản của mình, KHÔNG cần cấp quyền Drive cho AI):
 * 1. Tạo 1 Google Sheet mới (VD: "Kli_PM_TechDebt_Sync_2027").
 * 2. Vào menu: Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Xóa code mẫu, dán toàn bộ file này vào và bấm Lưu (Ctrl + S).
 * 4. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment) -> Loại: Ứng dụng web (Web app):
 *    - Thực thi dưới dạng (Execute as): Tôi (Me)
 *    - Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 5. Copy URL Web App (dạng https://script.google.com/macros/s/.../exec) và dán vào nút
 *    "⚙️ Gắn Google Sheet Sync" ngay trong tab "🛠️ PM/PO & Nợ Tech" trên /quan-tri-bai-viet.
 */

const SHEET_NAME = 'PM_TechDebt';
const HEADERS = ['id', 'group', 'title', 'planRef', 'owner', 'priority', 'status', 'dueDate', 'note', 'updatedAt'];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  try {
    const sheet = getOrCreateSheet_();
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) {
      return jsonOut_({ ok: true, items: [] });
    }
    const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    const items = rows
      .filter((r) => String(r[0] || '').trim() !== '')
      .map((r) => ({
        id: String(r[0] || ''),
        group: String(r[1] || 'pm_checklist'),
        title: String(r[2] || ''),
        planRef: String(r[3] || ''),
        owner: String(r[4] || 'PO/PM'),
        priority: String(r[5] || 'P1'),
        status: String(r[6] || 'todo'),
        dueDate: String(r[7] || ''),
        note: String(r[8] || ''),
        updatedAt: String(r[9] || ''),
      }));
    return jsonOut_({ ok: true, items });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const items = Array.isArray(body.items) ? body.items : [];
    const sheet = getOrCreateSheet_();
    const lastRow = sheet.getLastRow();
    if (lastRow >= 2) {
      sheet.getRange(2, 1, lastRow - 1, HEADERS.length).clearContent();
    }
    if (items.length > 0) {
      const nowIso = new Date().toISOString();
      const matrix = items.map((it) => [
        String(it.id || ''),
        String(it.group || 'pm_checklist'),
        String(it.title || ''),
        String(it.planRef || ''),
        String(it.owner || 'PO/PM'),
        String(it.priority || 'P1'),
        String(it.status || 'todo'),
        String(it.dueDate || ''),
        String(it.note || ''),
        String(it.updatedAt || nowIso),
      ]);
      sheet.getRange(2, 1, matrix.length, HEADERS.length).setValues(matrix);
    }
    return jsonOut_({ ok: true, count: items.length, syncedAt: new Date().toISOString() });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}
