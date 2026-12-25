export interface IcsEventInput {
  title?: string;
  date?: string;
  time?: string;
  duration?: number;
  location?: string;
  desc?: string;
}

export function escapeIcsText(value: string): string {
  return (value || '')
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function stableHash(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

export function formatIcsLocalDate(ymd: string, hhmm: string, addMinutes = 0): string {
  const mDate = (ymd || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const mTime = (hhmm || '').match(/^(\d{2}):(\d{2})$/);

  const now = new Date();
  const y = mDate ? Number(mDate[1]) : now.getFullYear();
  const mo = mDate ? Number(mDate[2]) - 1 : now.getMonth();
  const d = mDate ? Number(mDate[3]) : now.getDate();
  const hh = mTime ? Number(mTime[1]) : 19;
  const mm = mTime ? Number(mTime[2]) : 0;

  const dt = new Date(Date.UTC(y, mo, d, hh, mm + addMinutes, 0));
  const Y = dt.getUTCFullYear();
  const M = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const D = String(dt.getUTCDate()).padStart(2, '0');
  const H = String(dt.getUTCHours()).padStart(2, '0');
  const Min = String(dt.getUTCMinutes()).padStart(2, '0');
  return `${Y}${M}${D}T${H}${Min}00`;
}

export function buildIcsContent(input: IcsEventInput): string {
  const title = (input.title || 'Kế hoạch tập luyện — Mọi lúc Mọi nơi').trim().slice(0, 140);
  const date = (input.date || '').trim();
  const time = (input.time || '19:00').trim();
  const duration = Math.min(240, Math.max(15, Number(input.duration || 60) || 60));
  const location = (input.location || 'Cộng Đồng Thể Thao Kli').trim().slice(0, 200);
  const desc = (
    input.desc ||
    'Ghi chú từ công cụ Mọi lúc Mọi nơi — https://congdongthethaokli.vercel.app/moi-luc-moi-noi'
  )
    .trim()
    .slice(0, 600);

  const dtStart = formatIcsLocalDate(date, time, 0);
  const dtEnd = formatIcsLocalDate(date, time, duration);
  // Deterministic UID & DTSTAMP so identical events do not duplicate in Calendar and allow Edge CDN caching
  const fingerprint = stableHash(`${title}|${dtStart}|${dtEnd}|${location}`);
  const uid = `kli-mlmn-${fingerprint}@congdongthethaokli.vercel.app`;
  const dtStamp = `${dtStart}Z`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Cong Dong The Thao Kli//Moi luc Moi noi//VI',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-TIMEZONE:Asia/Ho_Chi_Minh',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Ho_Chi_Minh',
    'BEGIN:STANDARD',
    'TZOFFSETFROM:+0700',
    'TZOFFSETTO:+0700',
    'TZNAME:ICT',
    'DTSTART:19700101T000000',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART;TZID=Asia/Ho_Chi_Minh:${dtStart}`,
    `DTEND;TZID=Asia/Ho_Chi_Minh:${dtEnd}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(desc)}`,
    'BEGIN:VALARM',
    'TRIGGER:-PT30M',
    'ACTION:DISPLAY',
    `DESCRIPTION:Nhắc trước 30 phút: ${escapeIcsText(title)}`,
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-PT15M',
    'ACTION:DISPLAY',
    `DESCRIPTION:Sắp đến giờ (15 phút nữa): ${escapeIcsText(title)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return lines.join('\r\n');
}
