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
 * Trả về mốc thời gian hiển thị & sắp xếp bài viết chính xác theo giờ Việt Nam (UTC+7).
 * Giữ khung giờ scheduledTime ngay cả sau khi bài tự động chuyển từ scheduled -> published để sắp xếp chuẩn trong cùng ngày.
 */
export function getEffectivePublishDate(data: SchedulablePostData): Date {
  if (data.status === 'scheduled') {
    const scheduledAt = getScheduledDateICT(data);
    if (scheduledAt) return scheduledAt;
  }
  const datePart = normalizeDateOnly(data.publishedDate) || normalizeDateOnly(data.scheduledDate);
  const timePart = data.scheduledTime ? normalizeTimeOnly(data.scheduledTime) : '00:00';
  if (datePart) {
    const parsed = new Date(`${datePart}T${timePart}:00${ICT_OFFSET}`);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return new Date(data.publishedDate);
}

/**
 * Phân tách danh sách bài viết đã live thành:
 * 1. pinnedPosts: tối đa maxPinned (mặc định 3) bài được ghim (isFeatured = true), xếp theo featuredPosition tăng dần -> mới nhất.
 * 2. recentPosts: toàn bộ các bài còn lại (bao gồm mọi bài không nằm trong Top 3 ghim), tự động xếp theo thời gian đăng giảm dần về quá khứ.
 */
export function partitionFeaturedAndRecentPosts<T extends { id: string; data: SchedulablePostData }>(
  posts: T[],
  maxPinned = 3
): {
  pinnedPosts: T[];
  recentPosts: T[];
  orderedPosts: T[];
  overflowFeaturedPosts: T[];
} {
  const featuredCandidates = posts
    .filter((p) => Boolean(p.data.isFeatured))
    .sort((a, b) => {
      const posDiff = Number(a.data.featuredPosition || '9') - Number(b.data.featuredPosition || '9');
      if (posDiff !== 0) return posDiff;
      return getEffectivePublishDate(b.data).getTime() - getEffectivePublishDate(a.data).getTime();
    });

  const pinnedPosts = featuredCandidates.slice(0, maxPinned);
  const overflowFeaturedPosts = featuredCandidates.slice(maxPinned);
  const pinnedIds = new Set(pinnedPosts.map((p) => p.id));

  const recentPosts = posts
    .filter((p) => !pinnedIds.has(p.id))
    .sort((a, b) => getEffectivePublishDate(b.data).getTime() - getEffectivePublishDate(a.data).getTime());

  return {
    pinnedPosts,
    recentPosts,
    orderedPosts: [...pinnedPosts, ...recentPosts],
    overflowFeaturedPosts,
  };
}

/**
 * Format ngày hiển thị chuẩn Việt Nam (dd/mm/yyyy theo múi giờ Asia/Ho_Chi_Minh).
 */
export function formatDateVN(date: Date): string {
  return date.toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
}
