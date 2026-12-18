/**
 * Chuyển đổi URL YouTube (watch, youtu.be, shorts, embed), Vimeo hoặc link MP4 thành cấu trúc hiển thị an toàn.
 */
export interface ParsedVideoEmbed {
  kind: 'iframe' | 'mp4' | 'none';
  src: string;
}

export function parseVideoUrl(rawUrl?: string | null): ParsedVideoEmbed {
  const url = (rawUrl || '').trim();
  if (!url) return { kind: 'none', src: '' };

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { kind: 'mp4', src: url };
  }

  // YouTube patterns: watch?v=..., youtu.be/..., youtube.com/shorts/..., youtube.com/embed/...
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch) {
    return {
      kind: 'iframe',
      src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0&modestbranding=1`,
    };
  }

  // Vimeo pattern
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return {
      kind: 'iframe',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
    };
  }

  return { kind: 'none', src: '' };
}
