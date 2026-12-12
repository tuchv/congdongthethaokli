export interface SchedulablePostData {
  status?: 'published' | 'scheduled' | 'draft' | string;
  publishedDate: Date | string;
  scheduledDate?: Date | string | null;
  scheduledTime?: string | null;
  isFeatured?: boolean;
  featuredPosition?: string;
}

const ICT_OFFSET = '+07:00';

/**
 * Chuẩn hóa chuỗi hoặc Date thành YYYY-MM-DD (an toàn với YAML date của Keystatic trên server build UTC).
 */
export function normalizeDateOnly(value?: Date | string | null): string | null {
  if (!value) return null;
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) return null;
    const yyyy = value.getUTCFullYear();
    const mm = String(value.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(value.getUTCDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }
  const str = String(value).trim();
  const match = str.match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : null;
}

/**
 * Chuẩn hóa khung giờ HH:mm theo giờ Việt Nam (mặc định 08:00 nếu chưa chọn).
 */
export function normalizeTimeOnly(value?: string | null): string {
  if (!value) return '08:00';
  const match = String(value).trim().match(/^(\d{2}:\d{2})/);
  return match ? match[1] : '08:00';
}

/**
 * Chuyển thông tin lịch đăng (scheduledDate + scheduledTime) thành mốc Date chính xác theo múi giờ Việt Nam (UTC+7).
 */
export function getScheduledDateICT(data: SchedulablePostData): Date | null {
  const datePart = normalizeDateOnly(data.scheduledDate) || normalizeDateOnly(data.publishedDate);
  if (!datePart) return null;
  const timePart = normalizeTimeOnly(data.scheduledTime);
  const parsed = new Date(`${datePart}T${timePart}:00${ICT_OFFSET}`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/**
 * Kiểm tra bài viết có được phép hiển thị công khai tại thời điểm build/render hiện tại hay không.
 * - published: luôn hiển thị
 * - draft: luôn ẩn
 * - scheduled: chỉ hiển thị khi thời điểm hiện tại >= mốc scheduledDate + scheduledTime (UTC+7)
 */
export function isPostLive(data: SchedulablePostData, now: Date = new Date()): boolean {
  if (data.status === 'published') return true;
  if (data.status === 'scheduled') {
    const scheduledAt = getScheduledDateICT(data);
    if (!scheduledAt) return false;
    return now.getTime() >= scheduledAt.getTime();
  }
  return false;
}

/**
 * Trả về ngày hiển thị & sắp xếp bài viết (ưu tiên ngày lên lịch đối với bài scheduled).
 */
export function getEffectivePublishDate(data: SchedulablePostData): Date {
  if (data.status === 'scheduled') {
    const scheduledAt = getScheduledDateICT(data);
    if (scheduledAt) return scheduledAt;
  }
  const datePart = normalizeDateOnly(data.publishedDate);
  if (datePart) {
    const parsed = new Date(`${datePart}T00:00:00${ICT_OFFSET}`);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return new Date(data.publishedDate);
}

/**
 * Format ngày hiển thị chuẩn Việt Nam (dd/mm/yyyy theo múi giờ Asia/Ho_Chi_Minh).
 */
export function formatDateVN(date: Date): string {
  return date.toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
}
