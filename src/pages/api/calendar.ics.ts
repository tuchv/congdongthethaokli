import type { APIRoute } from 'astro';

export const prerender = false;

function escapeIcsText(value: string): string {
  return (value || '')
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function formatIcsLocalDate(ymd: string, hhmm: string, addMinutes = 0): string {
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

export const GET: APIRoute = ({ url }) => {
  const title = (url.searchParams.get('title') || 'Kế hoạch tập luyện — Mọi lúc Mọi nơi').slice(0, 140);
  const date = url.searchParams.get('date') || '';
  const time = url.searchParams.get('time') || '19:00';
  const duration = Math.min(240, Math.max(15, Number(url.searchParams.get('duration') || '60') || 60));
  const location = (url.searchParams.get('location') || 'Cộng Đồng Thể Thao Kli').slice(0, 200);
  const desc = (
    url.searchParams.get('desc') ||
    'Ghi chú từ công cụ Mọi lúc Mọi nơi — https://congdongthethaokli.vercel.app/moi-luc-moi-noi'
  ).slice(0, 600);

  const dtStart = formatIcsLocalDate(date, time, 0);
  const dtEnd = formatIcsLocalDate(date, time, duration);
  const nowUtc = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const uid = `kli-mlmn-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@congdongthethaokli.vercel.app`;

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
    `DTSTAMP:${nowUtc}`,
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

  return new Response(lines.join('\r\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="moi-luc-moi-noi-kli.ics"',
      'Cache-Control': 'no-store',
    },
  });
};
