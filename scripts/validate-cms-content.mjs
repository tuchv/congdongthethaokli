import fs from 'node:fs';
import path from 'node:path';

/**
 * Script kiểm toán an toàn CMS Kli (Khóa cứng 3 họ lỗi: ERR-IMG-PATH, ERR-MDOC-LOOSE-LIST, ERR-SCHEMA-ENUM).
 * Đối chiếu đồng bộ với các lựa chọn fields.select trong keystatic.config.ts.
 */
const VALID_POST_STATUS = new Set(['published', 'scheduled', 'draft']);
const VALID_POST_TIMES = new Set([
  '06:00', '07:00', '08:00', '09:00', '10:00', '11:30', '12:00',
  '14:00', '15:00', '16:30', '17:30', '18:00', '19:00', '19:30',
  '20:00', '20:30', '21:00', '21:30', '22:00',
]);
const VALID_POST_CATS = new Set(['gym', 'group-x', 'yoga', 'indoor', 'swimming', 'outdoor', 'nutrition', 'community']);
const VALID_FEAT_POS = new Set(['1', '2', '3']);
const VALID_OVERALL_RATING = new Set(['5.0', '4.5', '4.0', '3.5', '3.0']);

const VALID_REGIONS = new Set(['ha-noi', 'hcm', 'da-nang', 'bien-hoa']);
const VALID_AREAS = new Set([
  'le-van-luong', 'cau-giay', 'dong-da', 'hai-ba-trung', 'tay-ho',
  'long-bien', 'nam-tu-liem', 'ha-dong', 'nguyen-khuyen', 'ba-dinh', 'quan-7', 'other',
]);
const VALID_LOC_SPORTS = new Set(['gym', 'group-x', 'yoga', 'indoor', 'swimming', 'outdoor']);

const VALID_EX_NEEDS = new Set(['ghep-the', 'chuyen-nhuong', 'ghep-lich']);
const VALID_EX_SPORTS = new Set(['group-x', 'gym', 'yoga', 'indoor', 'outdoor']);
const VALID_EX_ROLES = new Set(['seller', 'buyer']);
const VALID_EX_RESP = new Set(['none', 'seen', 'waiting', 'replied']);
const VALID_EX_STATUS = new Set(['open', 'pending', 'closed']);

const errors = [];

function matchFmField(fm, regex) {
  const m = fm.match(regex);
  return m ? m[1].trim().replace(/^['"]|['"]$/g, '') : null;
}

// 1. Audit POSTS (.mdoc)
const postsDir = path.join(process.cwd(), 'src', 'content', 'posts');
if (fs.existsSync(postsDir)) {
  const files = fs.readdirSync(postsDir).filter((f) => /\.(md|mdoc|mdx)$/.test(f));

  for (const file of files) {
    const slug = file.replace(/\.(md|mdoc|mdx)$/, '');
    const raw = fs.readFileSync(path.join(postsDir, file), 'utf8');
    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!fmMatch) {
      errors.push(`[FRONTMATTER] ${file}: Thiếu khối frontmatter ---`);
      continue;
    }

    const fm = fmMatch[1];
    const body = fmMatch[2];

    // ERR-IMG-PATH
    const covMatch = fm.match(/^coverImage:\s*(?:>-\r?\n\s+)?(\/images\/[^\r\n]+)/m);
    if (covMatch) {
      const imgPath = covMatch[1].trim().replace(/^['"]|['"]$/g, '');
      if (!imgPath.startsWith(`/images/posts/${slug}/`)) {
        errors.push(`[ERR-IMG-PATH] ${file}: coverImage (${imgPath}) không nằm trong /images/posts/${slug}/`);
      }
      const diskPath = path.join(process.cwd(), 'public', imgPath.replace(/^\//, ''));
      if (!fs.existsSync(diskPath)) {
        errors.push(`[ERR-IMG-PATH] ${file}: Không tìm thấy file ảnh vật lý tại public${imgPath}`);
      }
    }

    // ERR-SCHEMA-ENUM (posts)
    const status = matchFmField(fm, /^status:\s*(.+)$/m);
    if (status && !VALID_POST_STATUS.has(status)) errors.push(`[ERR-SCHEMA-ENUM] ${file}: status="${status}" không hợp lệ`);

    const schedTime = matchFmField(fm, /^scheduledTime:\s*(.+)$/m);
    if (schedTime && !VALID_POST_TIMES.has(schedTime)) errors.push(`[ERR-SCHEMA-ENUM] ${file}: scheduledTime="${schedTime}" không hợp lệ`);

    const cat = matchFmField(fm, /^category:\s*(.+)$/m);
    if (cat && !VALID_POST_CATS.has(cat)) errors.push(`[ERR-SCHEMA-ENUM] ${file}: category="${cat}" không hợp lệ`);

    const featPos = matchFmField(fm, /^featuredPosition:\s*(.+)$/m);
    if (featPos && !VALID_FEAT_POS.has(featPos)) errors.push(`[ERR-SCHEMA-ENUM] ${file}: featuredPosition="${featPos}" không hợp lệ`);

    const rating = matchFmField(fm, /^\s+overallRating:\s*(.+)$/m);
    if (rating && !VALID_OVERALL_RATING.has(rating)) {
      errors.push(`[ERR-SCHEMA-ENUM] ${file}: venueReview.overallRating="${rating}" phải thuộc [5.0, 4.5, 4.0, 3.5, 3.0]`);
    }

    // ERR-MDOC-LOOSE-LIST
    if (/^\d+\.\s+[^\r\n]+\r?\n\r?\n\d+\.\s+/m.test(body)) {
      errors.push(`[ERR-MDOC-LOOSE-LIST] ${file}: Danh sách đánh số có dòng trắng ngăn cách giữa các mục.`);
    }
    if (/^[-*]\s+[^\r\n]+\r?\n\r?\n[-*]\s+/m.test(body)) {
      errors.push(`[ERR-MDOC-LOOSE-LIST] ${file}: Danh sách gạch đầu dòng có dòng trắng ngăn cách giữa các mục.`);
    }
    if (/^(\d+\.|[-*])\s+[^\r\n]+\r?\n\r?\n[ \t]{2,}[^\r\n]/m.test(body)) {
      errors.push(`[ERR-MDOC-LOOSE-LIST] ${file}: Mục danh sách chứa nhiều đoạn văn (paragraph) lồng bên trong.`);
    }
  }
}

// 2. Audit LOCATIONS (.json)
const locsDir = path.join(process.cwd(), 'src', 'content', 'locations');
if (fs.existsSync(locsDir)) {
  for (const file of fs.readdirSync(locsDir).filter((f) => f.endsWith('.json'))) {
    const obj = JSON.parse(fs.readFileSync(path.join(locsDir, file), 'utf8'));
    if (obj.region && !VALID_REGIONS.has(obj.region)) errors.push(`[ERR-SCHEMA-ENUM] locations/${file}: region="${obj.region}" không hợp lệ`);
    if (obj.area && !VALID_AREAS.has(obj.area)) errors.push(`[ERR-SCHEMA-ENUM] locations/${file}: area="${obj.area}" không hợp lệ`);
    if (obj.sport && !VALID_LOC_SPORTS.has(obj.sport)) errors.push(`[ERR-SCHEMA-ENUM] locations/${file}: sport="${obj.sport}" không hợp lệ`);
    if (typeof obj.phone === 'string' && obj.phone.includes('@')) errors.push(`[ERR-PHONE] locations/${file}: phone chứa ký tự '@'`);
  }
}

// 3. Audit EXCHANGE (.json)
const exDir = path.join(process.cwd(), 'src', 'content', 'exchange');
if (fs.existsSync(exDir)) {
  for (const file of fs.readdirSync(exDir).filter((f) => f.endsWith('.json'))) {
    const obj = JSON.parse(fs.readFileSync(path.join(exDir, file), 'utf8'));
    if (obj.needType && !VALID_EX_NEEDS.has(obj.needType)) errors.push(`[ERR-SCHEMA-ENUM] exchange/${file}: needType="${obj.needType}" không hợp lệ`);
    if (obj.sport && !VALID_EX_SPORTS.has(obj.sport)) errors.push(`[ERR-SCHEMA-ENUM] exchange/${file}: sport="${obj.sport}" không hợp lệ`);
    if (obj.role && !VALID_EX_ROLES.has(obj.role)) errors.push(`[ERR-SCHEMA-ENUM] exchange/${file}: role="${obj.role}" không hợp lệ`);
    if (obj.sellerResponseStatus && !VALID_EX_RESP.has(obj.sellerResponseStatus)) {
      errors.push(`[ERR-SCHEMA-ENUM] exchange/${file}: sellerResponseStatus="${obj.sellerResponseStatus}" không hợp lệ`);
    }
    if (obj.status && !VALID_EX_STATUS.has(obj.status)) errors.push(`[ERR-SCHEMA-ENUM] exchange/${file}: status="${obj.status}" không hợp lệ`);
  }
}

if (errors.length > 0) {
  console.error(`❌ Phát hiện ${errors.length} lỗi CMS cần xử lý trước khi lưu/push:`);
  for (const err of errors) console.error('  -', err);
  process.exit(1);
}

console.log('✅ Kiểm toán CMS Kli đạt 100% (0 ERR-IMG-PATH, 0 ERR-MDOC-LOOSE-LIST, 0 ERR-SCHEMA-ENUM).');
