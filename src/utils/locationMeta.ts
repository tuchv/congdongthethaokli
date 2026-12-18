export const sportNames: Record<string, string> = {
  gym: 'Gym & Fitness',
  'group-x': 'Group X & Dance',
  yoga: 'Yoga & Pilates',
  indoor: 'Thể thao trong nhà',
  swimming: 'Bơi lội bốn mùa',
  outdoor: 'Thể thao ngoài trời',
};

export const sportCategories = [
  { id: 'all', label: 'Tất cả bộ môn', icon: '⚡' },
  { id: 'group-x', label: 'Group X & Dance', icon: '💃' },
  { id: 'gym', label: 'Gym & Fitness', icon: '🏋️' },
  { id: 'yoga', label: 'Yoga & Pilates', icon: '🧘' },
  { id: 'indoor', label: 'Pickleball & Cầu lông', icon: '🏸' },
  { id: 'swimming', label: 'Bơi lội', icon: '🏊' },
  { id: 'outdoor', label: 'Ngoài trời', icon: '🎾' },
];

export const regionNames: Record<string, string> = {
  'ha-noi': 'Hà Nội',
  hcm: 'TP. Hồ Chí Minh',
  'da-nang': 'Đà Nẵng',
  'bien-hoa': 'Đồng Nai (Biên Hòa)',
};

export const areaOptions = [
  { id: 'le-van-luong', name: 'Lê Văn Lương / Thanh Xuân', region: 'ha-noi' },
  { id: 'cau-giay', name: 'Cầu Giấy', region: 'ha-noi' },
  { id: 'dong-da', name: 'Đống Đa', region: 'ha-noi' },
  { id: 'hai-ba-trung', name: 'Hai Bà Trưng', region: 'ha-noi' },
  { id: 'tay-ho', name: 'Tây Hồ', region: 'ha-noi' },
  { id: 'long-bien', name: 'Long Biên', region: 'ha-noi' },
  { id: 'nam-tu-liem', name: 'Mỹ Đình / Nam Từ Liêm', region: 'ha-noi' },
  { id: 'ha-dong', name: 'Hà Đông', region: 'ha-noi' },
  { id: 'nguyen-khuyen', name: 'Nguyễn Thị Định / Trung Hòa', region: 'ha-noi' },
  { id: 'ba-dinh', name: 'Ba Đình', region: 'ha-noi' },
  { id: 'quan-7', name: 'Quận 7 (Phú Mỹ Hưng)', region: 'hcm' },
];

export const fallbackImages: Record<string, string> = {
  gym: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80',
  'group-x': 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
  yoga: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=900&q=80',
  indoor: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=900&q=80',
  swimming: 'https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?auto=format&fit=crop&w=900&q=80',
  outdoor: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=900&q=80',
  nutrition: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80',
  community: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80',
};

export interface NormalizedLocation {
  id: string;
  name: string;
  region: string;
  regionName: string;
  area: string;
  areaName: string;
  sport: string;
  sportName: string;
  address: string;
  phone: string;
  priceRange: string;
  rating: string;
  reviewsCount: number;
  badge: string;
  supportCali: string;
  specialOffer: string;
  description: string;
  notes: string;
  facilities: string[];
  image: string;
  isFeatured: boolean;
}

export function normalizeLocations(rawLocations: Array<{ id: string; data: any }>): NormalizedLocation[] {
  return rawLocations
    .map((entry) => {
      const d = entry.data;
      return {
        id: entry.id.replace(/\.json$/, ''),
        name: d.name,
        region: d.region || 'ha-noi',
        regionName: regionNames[d.region] || d.region || 'Hà Nội',
        area: d.area || 'other',
        areaName: d.areaName || '',
        sport: d.sport || 'gym',
        sportName: sportNames[d.sport] || d.sport || 'Gym & Fitness',
        address: d.address || '',
        phone: (d.phone || '').trim(),
        priceRange: d.priceRange || 'Liên hệ CLB',
        rating: d.rating || '4.8',
        reviewsCount: Number(d.reviewsCount || 50),
        badge: d.badge || 'Đã xác thực',
        supportCali: d.supportCali || '',
        specialOffer: d.specialOffer || '',
        description: d.description || '',
        notes: d.notes || '',
        facilities: Array.isArray(d.facilities) ? d.facilities : [],
        image: d.image || fallbackImages[d.sport] || fallbackImages.gym,
        isFeatured: Boolean(d.isFeatured),
      };
    })
    .sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
}
