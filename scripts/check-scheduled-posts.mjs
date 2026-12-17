import fs from 'node:fs';
import path from 'node:path';

const postsDir = path.join(process.cwd(), 'src', 'content', 'posts');
const now = Date.now();

function extractField(frontmatter, key) {
  const re = new RegExp(`^${key}:\\s*(.+)$`, 'm');
  const m = frontmatter.match(re);
  if (!m) return null;
  return m[1].trim().replace(/^['"]|['"]$/g, '');
}

function appendGithubOutput(key, value) {
  const outPath = process.env.GITHUB_OUTPUT;
  if (!outPath) return;
  fs.appendFileSync(outPath, `${key}=${String(value).replace(/\r?\n/g, ' ')}\n`, 'utf8');
}

async function main() {
  if (!fs.existsSync(postsDir)) {
    console.log('Posts directory not found:', postsDir);
    appendGithubOutput('promoted_count', '0');
    return;
  }

  const files = fs.readdirSync(postsDir).filter((f) => /\.(md|mdoc|mdx)$/.test(f));
  const promoted = [];
  const pending = [];

  for (const file of files) {
    const fullPath = path.join(postsDir, file);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const fmMatch = raw.match(/^(---\r?\n)([\s\S]*?)(\r?\n---)/);
    if (!fmMatch) continue;

    const fmOpen = fmMatch[1];
    const fmBody = fmMatch[2];
    const fmClose = fmMatch[3];
    const rest = raw.slice(fmMatch[0].length);

    const status = extractField(fmBody, 'status');
    if (status !== 'scheduled') continue;

    const dateRaw = extractField(fmBody, 'scheduledDate') || extractField(fmBody, 'publishedDate');
    const timeRaw = extractField(fmBody, 'scheduledTime') || '08:00';
    const dateMatch = dateRaw && dateRaw.match(/^(\d{4}-\d{2}-\d{2})/);
    const timeMatch = timeRaw.match(/^(\d{2}:\d{2})/);
    if (!dateMatch) continue;

    const isoICT = `${dateMatch[1]}T${timeMatch ? timeMatch[1] : '08:00'}:00+07:00`;
    const scheduledTs = Date.parse(isoICT);
    if (Number.isNaN(scheduledTs) || now < scheduledTs) {
      pending.push(`${file} (${isoICT})`);
      continue;
    }

    // Tự động đổi status: scheduled -> status: published ngay trong frontmatter
    const updatedFmBody = fmBody.replace(
      /^status:\s*['"]?scheduled['"]?(\s*)$/m,
      'status: published$1'
    );

    if (updatedFmBody === fmBody) {
      console.warn(`[WARN] Could not rewrite status field in ${file}`);
      continue;
    }

    fs.writeFileSync(fullPath, `${fmOpen}${updatedFmBody}${fmClose}${rest}`, 'utf8');
    const slug = file.replace(/\.(md|mdoc|mdx)$/, '');
    promoted.push({ file, slug, isoICT });
    console.log(`[AUTO-PUBLISHED] ${slug} (${isoICT}) -> status: published`);
  }

  if (pending.length > 0) {
    console.log(`Pending future scheduled posts (${pending.length}):`);
    for (const p of pending) console.log(`  - ${p}`);
  }

  appendGithubOutput('promoted_count', String(promoted.length));
  appendGithubOutput('promoted_slugs', promoted.map((p) => p.slug).join(', '));

  if (promoted.length === 0) {
    console.log('No newly due scheduled posts. 0 file changes, 0 Vercel builds triggered.');
    return;
  }

  console.log(`✅ Updated ${promoted.length} post(s) to status: published. Git push to main will auto-sync Keystatic & trigger Vercel build.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
