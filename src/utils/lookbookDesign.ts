export type LookbookModuleId = 'hero' | 'stats' | 'gallery' | 'contribute';
export type LookbookSizeScale = 'sm' | 'md' | 'lg';
export type LookbookMobileCols = '1' | '2';

export interface LookbookModuleItem {
  id: LookbookModuleId;
  enabled: boolean;
}

export interface LookbookDesignConfig {
  bgColor: string;
  surfaceColor: string;
  titleColor: string;
  accentColor: string;
  bodyColor: string;
  goldColor: string;
  titleSize: LookbookSizeScale;
  bodySize: LookbookSizeScale;
  mobileColumns: LookbookMobileCols;
  modules: LookbookModuleItem[];
}

export const LOOKBOOK_MODULE_META: Record<
  LookbookModuleId,
  { label: string; shortLabel: string; icon: string; desc: string }
> = {
  hero: {
    label: 'Thiệp mời mở đầu & Ảnh bìa (Hero)',
    shortLabel: 'Hero Thiệp mời',
    icon: '💌',
    desc: 'Tiêu đề sự kiện, thời gian, lời chúc và ảnh bìa chính.',
  },
  stats: {
    label: 'Dải thống kê & Lối tắt gửi ảnh nhanh',
    shortLabel: 'Thống kê nhanh',
    icon: '✨',
    desc: 'Số chủ đề, số ảnh đã duyệt và nút chuyển nhanh xuống cổng gửi ảnh.',
  },
  gallery: {
    label: 'Album ảnh 5 chủ đề (Masonry Lookbook)',
    shortLabel: 'Album 5 chủ đề',
    icon: '🖼️',
    desc: 'Lưới ảnh so le nghệ thuật theo từng bộ môn + Lightbox phóng to.',
  },
  contribute: {
    label: 'Cổng gửi ảnh cá nhân & Kiểm duyệt',
    shortLabel: 'Cổng gửi ảnh',
    icon: '📸',
    desc: 'Quy trình 3 bước, nút Google Form và Modal chọn chủ đề lớp học.',
  },
};

export const LOOKBOOK_THEME_PRESETS: Array<{
  id: string;
  name: string;
  colors: Pick<
    LookbookDesignConfig,
    'bgColor' | 'surfaceColor' | 'titleColor' | 'accentColor' | 'bodyColor' | 'goldColor'
  >;
}> = [
  {
    id: 'classic-christmas',
    name: '🎄 Giáng sinh Cổ điển',
    colors: {
      bgColor: '#FAF8F5',
      surfaceColor: '#FFFFFF',
      titleColor: '#8B1E24',
      accentColor: '#1B4332',
      bodyColor: '#1E1B18',
      goldColor: '#C5A059',
    },
  },
  {
    id: 'pine-elegance',
    name: '🌲 Rừng thông Sang trọng',
    colors: {
      bgColor: '#F5F7F5',
      surfaceColor: '#FFFFFF',
      titleColor: '#1B4332',
      accentColor: '#8B1E24',
      bodyColor: '#17211C',
      goldColor: '#B8944D',
    },
  },
  {
    id: 'kli-modern-white',
    name: '⚡ Trắng Hiện đại Kli',
    colors: {
      bgColor: '#FFFFFF',
      surfaceColor: '#F8FAFC',
      titleColor: '#E11D48',
      accentColor: '#0F172A',
      bodyColor: '#1E293B',
      goldColor: '#D97706',
    },
  },
];

export const DEFAULT_LOOKBOOK_DESIGN: LookbookDesignConfig = {
  bgColor: '#FAF8F5',
  surfaceColor: '#FFFFFF',
  titleColor: '#8B1E24',
  accentColor: '#1B4332',
  bodyColor: '#1E1B18',
  goldColor: '#C5A059',
  titleSize: 'md',
  bodySize: 'md',
  mobileColumns: '2',
  modules: [
    { id: 'hero', enabled: true },
    { id: 'stats', enabled: true },
    { id: 'gallery', enabled: true },
    { id: 'contribute', enabled: true },
  ],
};

const VALID_MODULE_IDS: LookbookModuleId[] = ['hero', 'stats', 'gallery', 'contribute'];

function isHexColor(val: unknown): val is string {
  return typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val.trim());
}

export function normalizeLookbookDesign(raw: unknown): LookbookDesignConfig {
  if (!raw || typeof raw !== 'object') {
    return {
      ...DEFAULT_LOOKBOOK_DESIGN,
      modules: DEFAULT_LOOKBOOK_DESIGN.modules.map((m) => ({ ...m })),
    };
  }
  const obj = raw as Record<string, unknown>;

  const seen = new Set<LookbookModuleId>();
  const parsedModules: LookbookModuleItem[] = [];
  if (Array.isArray(obj.modules)) {
    for (const item of obj.modules) {
      if (item && typeof item === 'object') {
        const rec = item as Record<string, unknown>;
        const id = rec.id as LookbookModuleId;
        if (VALID_MODULE_IDS.includes(id) && !seen.has(id)) {
          seen.add(id);
          parsedModules.push({ id, enabled: rec.enabled !== false });
        }
      }
    }
  }
  for (const id of VALID_MODULE_IDS) {
    if (!seen.has(id)) parsedModules.push({ id, enabled: true });
  }

  return {
    bgColor: isHexColor(obj.bgColor) ? obj.bgColor : DEFAULT_LOOKBOOK_DESIGN.bgColor,
    surfaceColor: isHexColor(obj.surfaceColor) ? obj.surfaceColor : DEFAULT_LOOKBOOK_DESIGN.surfaceColor,
    titleColor: isHexColor(obj.titleColor) ? obj.titleColor : DEFAULT_LOOKBOOK_DESIGN.titleColor,
    accentColor: isHexColor(obj.accentColor) ? obj.accentColor : DEFAULT_LOOKBOOK_DESIGN.accentColor,
    bodyColor: isHexColor(obj.bodyColor) ? obj.bodyColor : DEFAULT_LOOKBOOK_DESIGN.bodyColor,
    goldColor: isHexColor(obj.goldColor) ? obj.goldColor : DEFAULT_LOOKBOOK_DESIGN.goldColor,
    titleSize: obj.titleSize === 'sm' || obj.titleSize === 'lg' ? obj.titleSize : 'md',
    bodySize: obj.bodySize === 'sm' || obj.bodySize === 'lg' ? obj.bodySize : 'md',
    mobileColumns: obj.mobileColumns === '1' ? '1' : '2',
    modules: parsedModules,
  };
}

export function parseLookbookDesignConfig(raw?: string | Record<string, unknown> | null): LookbookDesignConfig {
  if (!raw) return normalizeLookbookDesign(null);
  if (typeof raw === 'string') {
    try {
      return normalizeLookbookDesign(JSON.parse(raw));
    } catch {
      return normalizeLookbookDesign(null);
    }
  }
  return normalizeLookbookDesign(raw);
}

export function getTitleScaleValue(size: LookbookSizeScale): string {
  if (size === 'sm') return '0.88';
  if (size === 'lg') return '1.14';
  return '1';
}

export function getBodyScaleValue(size: LookbookSizeScale): string {
  if (size === 'sm') return '0.92';
  if (size === 'lg') return '1.08';
  return '1';
}
