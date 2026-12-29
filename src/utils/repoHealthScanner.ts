import fs from 'node:fs';
import path from 'node:path';

export interface TopImageItem {
  relPath: string;
  sizeKB: number;
  area: 'public' | 'docs';
}

export interface RepoHealthReport {
  scannedAtISO: string;
  publicImages: {
    count: number;
    totalBytes: number;
    totalMB: number;
    over500KB: number;
    jfifCount: number;
  };
  docsImages: {
    count: number;
    totalBytes: number;
    totalMB: number;
  };
  combinedMedia: {
    count: number;
    totalMB: number;
    limitMB: number;
    pct: number;
    level: 'ok' | 'warn' | 'danger';
  };
  webMediaHealth: {
    limitMB: number;
    pct: number;
    level: 'ok' | 'warn' | 'danger';
  };
  topLargestImages: TopImageItem[];
  actionsCron: {
    rawCron: string;
    runsPerMonth: number;
    level: 'ok' | 'warn';
  };
}

const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif', '.jfif', '.svg']);

function walkDirFiles(dirPath: string): Array<{ fullPath: string; size: number; ext: string }> {
  const out: Array<{ fullPath: string; size: number; ext: string }> = [];
  if (!fs.existsSync(dirPath)) return out;

  const stack = [dirPath];
  while (stack.length > 0) {
    const current = stack.pop()!;
    let entries: fs.Dirent[] = [];
    try {
      entries = fs.readdirSync(current, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(fullPath);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (!IMAGE_EXTS.has(ext)) continue;
        try {
          const stat = fs.statSync(fullPath);
          out.push({ fullPath, size: stat.size, ext });
        } catch {
          // ignore unreadable file
        }
      }
    }
  }
  return out;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function detectScheduledCron(cwd: string): { rawCron: string; runsPerMonth: number; level: 'ok' | 'warn' } {
  const wfPath = path.join(cwd, '.github', 'workflows', 'scheduled-publish.yml');
  try {
    if (!fs.existsSync(wfPath)) {
      return { rawCron: 'Chưa cấu hình', runsPerMonth: 0, level: 'ok' };
    }
    const content = fs.readFileSync(wfPath, 'utf8');
    const m = content.match(/cron:\s*['"]([^'"]+)['"]/);
    const rawCron = m ? m[1].trim() : 'Không rõ';
    if (rawCron.startsWith('*/30')) {
      return { rawCron, runsPerMonth: 1440, level: 'warn' };
    }
    if (rawCron.startsWith('*/15')) {
      return { rawCron, runsPerMonth: 2880, level: 'warn' };
    }
    const parts = rawCron.split(/\s+/);
    const hoursPart = parts[1] || '*';
    if (hoursPart === '*') {
      return { rawCron, runsPerMonth: 720, level: 'warn' };
    }
    const hourSlots = hoursPart.split(',').filter(Boolean).length || 1;
    const runsPerMonth = hourSlots * 30;
    return { rawCron, runsPerMonth, level: runsPerMonth > 600 ? 'warn' : 'ok' };
  } catch {
    return { rawCron: 'Không đọc được', runsPerMonth: 0, level: 'ok' };
  }
}

export function scanRepoHealth(cwd = process.cwd()): RepoHealthReport {
  const pubImgDir = path.join(cwd, 'public', 'images');
  const docsImgDir = path.join(cwd, 'docs', 'images');

  const pubFiles = walkDirFiles(pubImgDir);
  const docsFiles = walkDirFiles(docsImgDir);

  let pubBytes = 0;
  let pubOver500 = 0;
  let pubJfif = 0;
  const allForTop: TopImageItem[] = [];

  for (const f of pubFiles) {
    pubBytes += f.size;
    if (f.size > 500 * 1024) pubOver500++;
    if (f.ext === '.jfif') pubJfif++;
    const relPath = path.relative(cwd, f.fullPath).replace(/\\/g, '/');
    allForTop.push({ relPath, sizeKB: round1(f.size / 1024), area: 'public' });
  }

  let docsBytes = 0;
  for (const f of docsFiles) {
    docsBytes += f.size;
    const relPath = path.relative(cwd, f.fullPath).replace(/\\/g, '/');
    allForTop.push({ relPath, sizeKB: round1(f.size / 1024), area: 'docs' });
  }

  const pubMB = round2(pubBytes / (1024 * 1024));
  const docsMB = round2(docsBytes / (1024 * 1024));
  const combinedMB = round2((pubBytes + docsBytes) / (1024 * 1024));

  const webLimitMB = 30;
  const webPct = Math.min(100, Math.round((pubMB / webLimitMB) * 100));
  const webLevel: 'ok' | 'warn' | 'danger' =
    pubMB >= 30 || pubOver500 > 0 ? (pubMB >= 40 ? 'danger' : 'warn') : pubMB >= 20 ? 'warn' : 'ok';

  const repoLimitMB = 500;
  const repoPct = Math.min(100, Math.max(1, Math.round((combinedMB / repoLimitMB) * 100)));
  const repoLevel: 'ok' | 'warn' | 'danger' =
    combinedMB >= 350 ? 'danger' : combinedMB >= 150 ? 'warn' : 'ok';

  const topLargestImages = allForTop
    .sort((a, b) => b.sizeKB - a.sizeKB)
    .slice(0, 5);

  return {
    scannedAtISO: new Date().toISOString(),
    publicImages: {
      count: pubFiles.length,
      totalBytes: pubBytes,
      totalMB: pubMB,
      over500KB: pubOver500,
      jfifCount: pubJfif,
    },
    docsImages: {
      count: docsFiles.length,
      totalBytes: docsBytes,
      totalMB: docsMB,
    },
    combinedMedia: {
      count: pubFiles.length + docsFiles.length,
      totalMB: combinedMB,
      limitMB: repoLimitMB,
      pct: repoPct,
      level: repoLevel,
    },
    webMediaHealth: {
      limitMB: webLimitMB,
      pct: webPct,
      level: webLevel,
    },
    topLargestImages,
    actionsCron: detectScheduledCron(cwd),
  };
}
