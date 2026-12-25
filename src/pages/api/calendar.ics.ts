import type { APIRoute } from 'astro';
import { buildIcsContent } from '../../utils/icsBuilder';

export const prerender = false;

const LOCAL_DEV_HOSTS = new Set(['localhost', '127.0.0.1']);

function isAllowedHost(hostname: string, currentHost: string): boolean {
  const h = hostname.toLowerCase();
  return h === currentHost.toLowerCase() || LOCAL_DEV_HOSTS.has(h);
}

function isLegitimateOriginRequest(request: Request, currentUrl: URL): boolean {
  const ua = (request.headers.get('user-agent') || '').trim();
  // Chặn bot rỗng User-Agent hoặc tool CLI tự động phổ biến
  if (!ua || ua.length < 12 || /^(curl|wget|python-requests|go-http-client|scrapy|axios|node-fetch)/i.test(ua)) {
    return false;
  }

  // Chốt chặn Sec-Fetch-Site từ trình duyệt hiện đại
  const secFetchSite = (request.headers.get('sec-fetch-site') || '').toLowerCase();
  if (secFetchSite && secFetchSite !== 'same-origin' && secFetchSite !== 'same-site') {
    return false;
  }

  // Kiểm tra Origin / Referer phải xuất phát từ đúng tên miền website Kli
  const originHeader = request.headers.get('origin') || request.headers.get('referer') || '';
  if (!originHeader) {
    // Chỉ cho phép không có Referer nếu trình duyệt xác nhận same-origin
    return secFetchSite === 'same-origin';
  }

  try {
    const refUrl = new URL(originHeader);
    return isAllowedHost(refUrl.hostname, currentUrl.hostname);
  } catch {
    return false;
  }
}

export const GET: APIRoute = ({ request, url }) => {
  // 1. Chặn sớm request quá dài hoặc bất thường (giảm tải CPU & ngăn lạm dụng query)
  if (url.search.length > 1500) {
    return new Response('Query too long', {
      status: 400,
      headers: {
        'Cache-Control': 'public, max-age=60, s-maxage=300',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  // 2. Chỉ chấp nhận yêu cầu từ chính website Kli (chặn spam trực tiếp từ script ngoài)
  if (!isLegitimateOriginRequest(request, url)) {
    return new Response('Forbidden', {
      status: 403,
      headers: {
        'Cache-Control': 'public, max-age=60, s-maxage=300',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  const icsBody = buildIcsContent({
    title: url.searchParams.get('title') || undefined,
    date: url.searchParams.get('date') || undefined,
    time: url.searchParams.get('time') || undefined,
    duration: Number(url.searchParams.get('duration') || '60') || 60,
    location: url.searchParams.get('location') || undefined,
    desc: url.searchParams.get('desc') || undefined,
  });

  // 3. Bật Edge Cache (s-maxage=3600): nếu bị spam lặp lại cùng URL sẽ trả từ CDN (0 lượt chạy Function)
  return new Response(icsBody, {
    status: 200,
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="moi-luc-moi-noi-kli.ics"',
      'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
};
