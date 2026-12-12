import fs from 'node:fs';
import path from 'node:path';

const postsDir = path.join(process.cwd(), 'src', 'content', 'posts');
const siteUrl = (process.env.SITE_URL || 'https://congdongthethaokli.vercel.app').replace(/\/$/, '');
const deployHook = (process.env.VERCEL_DEPLOY_HOOK_URL || '').trim();
const now = Date.now();

function extractField(frontmatter, key) {
  const re = new RegExp(`^${key}:\\s*(.+)$`, 'm');
  const m = frontmatter.match(re);
  if (!m) return null;
  return m[1].trim().replace(/^['"]|['"]$/g, '');
}

async function main() {
  if (!fs.existsSync(postsDir)) {
    console.log('Posts directory not found:', postsDir);
    return;
  }

  const files = fs.readdirSync(postsDir).filter((f) => /\.(md|mdoc|mdx)$/.test(f));
  const dueNotLive = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(postsDir, file), 'utf8');
    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fmMatch) continue;
    const fm = fmMatch[1];

    const status = extractField(fm, 'status');
    if (status !== 'scheduled') continue;

    const dateRaw = extractField(fm, 'scheduledDate') || extractField(fm, 'publishedDate');
    const timeRaw = extractField(fm, 'scheduledTime') || '08:00';
    const dateMatch = dateRaw && dateRaw.match(/^(\d{4}-\d{2}-\d{2})/);
    const timeMatch = timeRaw.match(/^(\d{2}:\d{2})/);
    if (!dateMatch) continue;

    const isoICT = `${dateMatch[1]}T${timeMatch ? timeMatch[1] : '08:00'}:00+07:00`;
    const scheduledTs = Date.parse(isoICT);
    if (Number.isNaN(scheduledTs) || now < scheduledTs) {
      console.log(`[PENDING] ${file} -> ${isoICT}`);
      continue;
    }

    const slug = file.replace(/\.(md|mdoc|mdx)$/, '');
    const targetUrl = `${siteUrl}/bai-viet/${slug}`;
    try {
      const res = await fetch(targetUrl, { method: 'HEAD', redirect: 'follow' });
      if (res.status === 404) {
        console.log(`[DUE & NOT LIVE] ${slug} (${isoICT}) -> HTTP 404`);
        dueNotLive.push({ slug, isoICT });
      } else {
        console.log(`[ALREADY LIVE] ${slug} (${isoICT}) -> HTTP ${res.status}`);
      }
    } catch (err) {
      console.log(`[CHECK ERROR] ${slug}: ${err.message} -> marking for deploy`);
      dueNotLive.push({ slug, isoICT });
    }
  }

  if (dueNotLive.length === 0) {
    console.log('No newly due scheduled posts. Skipping Vercel rebuild (0 builds used).');
    return;
  }

  if (!deployHook) {
    console.log('⚠️ Found due posts awaiting publish:', dueNotLive.map((p) => p.slug).join(', '));
    console.log('Please add GitHub Repository Secret VERCEL_DEPLOY_HOOK_URL to enable automatic Vercel rebuilds.');
    return;
  }

  console.log('🚀 Triggering Vercel Deploy Hook for:', dueNotLive.map((p) => p.slug).join(', '));
  const hookRes = await fetch(deployHook, { method: 'POST' });
  const body = await hookRes.text();
  console.log('Vercel Deploy Hook response:', hookRes.status, body);
  if (!hookRes.ok) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
