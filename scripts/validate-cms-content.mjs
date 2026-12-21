import fs from 'node:fs';
import path from 'node:path';

/**
 * Script kiểm toán an toàn CMS Kli (Khóa cứng ERR-IMG-PATH & ERR-MDOC-LOOSE-LIST).
 * Chạy trước khi push hoặc trong CI để đảm bảo 100% bài viết mở & lưu mượt trên Keystatic Cloud.
 */
const postsDir = path.join(process.cwd(), 'src', 'content', 'posts');
const errors = [];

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

    // 1. Kiểm tra ERR-IMG-PATH (không gán chéo ảnh slug khác)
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

    // 2. Kiểm tra ERR-MDOC-LOOSE-LIST (danh sách có dòng trắng ngăn giữa các mục -> gây Unknown inline node type: paragraph trên Keystatic fields.document)
    if (/^\d+\.\s+[^\r\n]+\r?\n\r?\n\d+\.\s+/m.test(body)) {
      errors.push(`[ERR-MDOC-LOOSE-LIST] ${file}: Phát hiện danh sách đánh số (1., 2., 3.) có dòng trắng ngăn cách giữa các mục.`);
    }
    if (/^[-*]\s+[^\r\n]+\r?\n\r?\n[-*]\s+/m.test(body)) {
      errors.push(`[ERR-MDOC-LOOSE-LIST] ${file}: Phát hiện danh sách gạch đầu dòng (- / *) có dòng trắng ngăn cách giữa các mục.`);
    }
    if (/^(\d+\.|[-*])\s+[^\r\n]+\r?\n\r?\n[ \t]{2,}[^\r\n]/m.test(body)) {
      errors.push(`[ERR-MDOC-LOOSE-LIST] ${file}: Phát hiện mục danh sách chứa nhiều đoạn văn (paragraph) lồng bên trong.`);
    }
  }
}

if (errors.length > 0) {
  console.error(`❌ Phát hiện ${errors.length} lỗi CMS cần xử lý trước khi lưu/push:`);
  for (const err of errors) console.error('  -', err);
  process.exit(1);
}

console.log('✅ Kiểm toán CMS Kli đạt 100% (0 lỗi ERR-IMG-PATH, 0 lỗi ERR-MDOC-LOOSE-LIST).');
