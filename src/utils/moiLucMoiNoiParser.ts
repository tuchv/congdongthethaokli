/**
 * Bộ phân tích ghi chú tiếng Việt & Khớp kho dữ liệu lịch tập Kli (Giai đoạn 1 - MVP 0đ)
 * Dành cho tính năng "Mọi lúc Mọi nơi" — Cộng Đồng Thể Thao Kli
 */

export type QuickNoteTag = 'priority' | 'reminder' | 'done';

export interface KliSuggestionVenue {
  id: string;
  name: string;
  areaName: string;
  regionName: string;
  sport: string;
  sportLabel: string;
  address: string;
  priceRange: string;
  rating: string;
  specialOffer: string;
  url: string;
  schedulePostUrl?: string;
  schedulePostTitle?: string;
  keywords: string;
}

export interface ParsedQuickNote {
  dateYMD: string;
  timeHHmm: string;
  detectedSport: string;
  detectedArea: string;
}

export function normalizeVN(input: string): string {
  return (input || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatYMD(dt: Date): string {
  const yyyy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function addDays(base: Date, days: number): Date {
  const next = new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
  return next;
}

/**
 * Tách nhanh ngày (trong 1–7 ngày tới), giờ, bộ môn và khu vực từ câu ghi chú tự nhiên tiếng Việt.
 */
export function parseQuickNoteText(text: string, now: Date = new Date()): ParsedQuickNote {
  const norm = normalizeVN(text);

  // 1. Tách ngày trong khung 0–7 ngày tới
  let dayOffset = 0;
  if (/\b(ngay kia|mot)\b/.test(norm)) {
    dayOffset = 2;
  } else if (/\b(ngay mai|mai)\b/.test(norm)) {
    dayOffset = 1;
  } else if (/\b(hom nay|toi nay|sang nay|chieu nay|trua nay)\b/.test(norm)) {
    dayOffset = 0;
  } else {
    const dayMap: Array<[RegExp, number]> = [
      [/\b(chu nhat|cn)\b/, 0],
      [/\b(thu 2|thu hai|t2)\b/, 1],
      [/\b(thu 3|thu ba|t3)\b/, 2],
      [/\b(thu 4|thu tu|t4)\b/, 3],
      [/\b(thu 5|thu nam|t5)\b/, 4],
      [/\b(thu 6|thu sau|t6)\b/, 5],
      [/\b(thu 7|thu bay|t7|cuoi tuan)\b/, 6],
    ];
    for (const [rx, targetDow] of dayMap) {
      if (rx.test(norm)) {
        const curDow = now.getDay();
        let diff = (targetDow - curDow + 7) % 7;
        if (diff === 0) diff = 7;
        dayOffset = Math.min(7, diff);
        break;
      }
    }
  }

  // 2. Tách giờ (hỗ trợ 19h, 19h30, 7h tối, 18:30, sáng/trưa/chiều/tối)
  let timeHHmm = '19:00';
  const timeMatch = norm.match(/\b(\d{1,2})\s*(?:h|:)\s*(\d{2})?\b/);
  if (timeMatch) {
    let hh = Number(timeMatch[1]);
    const mm = timeMatch[2] ? Math.min(59, Number(timeMatch[2])) : 0;
    const isEvening = /\b(toi|chieu|pm)\b/.test(norm);
    if (isEvening && hh >= 1 && hh <= 11) hh += 12;
    if (hh >= 0 && hh <= 23) {
      timeHHmm = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    }
  } else if (/\b(sang)\b/.test(norm)) {
    timeHHmm = '07:00';
  } else if (/\b(trua)\b/.test(norm)) {
    timeHHmm = '12:00';
  } else if (/\b(chieu)\b/.test(norm)) {
    timeHHmm = '17:30';
  } else if (/\b(toi)\b/.test(norm)) {
    timeHHmm = '19:00';
  }

  // 3. Tách bộ môn thể thao
  const sportRules: Array<[RegExp, string]> = [
    [/body\s*combat|combat/, 'Body Combat'],
    [/body\s*pump|pump/, 'Body Pump'],
    [/body\s*jam|jam/, 'Body Jam'],
    [/body\s*balance|balance/, 'Body Balance'],
    [/zumba/, 'Zumba'],
    [/dance|nhay/, 'Dance Fit'],
    [/kid\s*class|tre em|chu tj/, 'Kid Class'],
    [/yoga|pilates|stretching/, 'Yoga & Pilates'],
    [/pickleball/, 'Pickleball'],
    [/cau long/, 'Cầu lông'],
    [/boi|be boi/, 'Bơi lội'],
    [/group\s*x|les\s*mills|gx/, 'Group X / Les Mills'],
    [/gym|tap ta|pt/, 'Gym & Fitness'],
  ];
  let detectedSport = '';
  for (const [rx, label] of sportRules) {
    if (rx.test(norm)) {
      detectedSport = label;
      break;
    }
  }

  // 4. Tách khu vực / cơ sở quen thuộc trên Kli
  const areaRules: Array<[RegExp, string]> = [
    [/nguyen thi dinh|yen hoa|trung hoa/, 'Nguyễn Thị Định / Cầu Giấy'],
    [/cau giay/, 'Cầu Giấy'],
    [/8fit|phu my hung|quan 7|q7|hcm|sai gon|dopamine/, 'Quận 7 / TP.HCM'],
    [/long bien|mipec|riverside|ngoc lam/, 'Long Biên'],
    [/hai ba trung|vo thi sau|ngo thi nham|times city/, 'Hai Bà Trưng'],
    [/thanh xuan|le van luong|giai phong/, 'Thanh Xuân'],
    [/ha dong|ellipse/, 'Hà Đông'],
    [/my dinh|me tri|nam tu liem/, 'Mỹ Đình'],
    [/tay ho|sunshine/, 'Tây Hồ'],
  ];
  let detectedArea = '';
  for (const [rx, label] of areaRules) {
    if (rx.test(norm)) {
      detectedArea = label;
      break;
    }
  }

  return {
    dateYMD: formatYMD(addDays(now, dayOffset)),
    timeHHmm,
    detectedSport,
    detectedArea,
  };
}

/**
 * Chấm điểm & trả về Top 3 gợi ý địa điểm + lịch tập từ kho dữ liệu website Kli.
 */
export function matchKliVenues(
  noteText: string,
  venues: KliSuggestionVenue[],
  limit = 3
): KliSuggestionVenue[] {
  const norm = normalizeVN(noteText);
  if (!norm || venues.length === 0) return venues.slice(0, limit);

  const tokens = norm.split(' ').filter((w) => w.length >= 2);

  const scored = venues.map((v, idx) => {
    const hay = normalizeVN(v.keywords);
    let score = 0;

    // Ưu tiên khớp cụm từ khóa đặc trưng
    const phrases = [
      'body combat', 'body pump', 'body jam', 'zumba', 'les mills', 'group x',
      'kid class', 'yoga', 'pilates', 'pickleball', 'cau long', 'boi', 'gym',
      '8fit', 'bluegym', 'mipec', 'nova', 'nguyen thi dinh', 'quan 7', 'long bien',
      'cau giay', 'ha dong', 'thanh xuan', 'hai ba trung', 'times city', 'dopamine',
    ];
    for (const ph of phrases) {
      if (norm.includes(ph) && hay.includes(ph)) {
        score += 12;
      }
    }

    for (const tk of tokens) {
      if (hay.includes(tk)) score += 2;
    }

    // Ưu tiên nhẹ các cơ sở có sẵn bài viết lịch tập chi tiết trên website
    if (v.schedulePostUrl) score += 3;

    return { venue: v, score, idx };
  });

  scored.sort((a, b) => b.score - a.score || a.idx - b.idx);
  return scored.slice(0, limit).map((s) => s.venue);
}
