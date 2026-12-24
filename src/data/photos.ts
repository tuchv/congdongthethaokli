/**
 * ============================================================================
 * DỮ LIỆU & CẤU HÌNH TẬP TRUNG: ALBUM ẢNH SỰ KIỆN GIÁNG SINH (EVENT LOOKBOOK)
 * Thuộc mục "Tin tức & Sự kiện" — Cộng Đồng Thể Thao Kli
 * ============================================================================
 *
 * HƯỚNG DẪN NHANH CHO ADMIN / BAN BIÊN TẬP (KHÔNG CẦN BIẾT CODE):
 * 1. Đổi link Google Form nhận ảnh  ➔ Sửa dòng `GOOGLE_FORM_URL` bên dưới.
 * 2. Đổi tiêu đề / ngày / lời chúc ➔ Sửa các dòng trong khối `EVENT_CONFIG`.
 * 3. Thêm / duyệt ảnh mới          ➔ Thêm 1 khối vào danh sách `EVENT_PHOTOS`
 *    và đặt `status: 'approved'` (ảnh để `'pending'` sẽ TỰ ĐỘNG ẨN trên web).
 *
 * CÁCH DÁN ĐƯỜNG DẪN ẢNH (`imageUrl`):
 * - Cách A (Ảnh lưu trong dự án): Chép ảnh vào `public/images/events/giang-sinh-2026/`
 *   rồi điền: `'/images/events/giang-sinh-2026/ten-anh.jpg'`
 * - Cách B (Ảnh từ Google Drive đã mở quyền "Bất kỳ ai có liên kết đều xem được"):
 *   Lấy mã `FILE_ID` trong link Drive `.../file/d/FILE_ID/view` rồi điền:
 *   `'https://drive.google.com/thumbnail?id=FILE_ID&sz=w1600'`
 *   (hoặc `'https://lh3.googleusercontent.com/d/FILE_ID'`)
 */

export type PhotoStatus = 'approved' | 'pending';

export interface ThemeCategory {
  id: string;
  chapter: string;
  name: string;
  tagline: string;
  description: string;
  accent: 'burgundy' | 'pine';
}

export interface EventPhoto {
  id: string;
  category: string;
  imageUrl: string;
  caption: string;
  author?: string;
  status: PhotoStatus;
  /** Tùy chọn gợi ý bố cục (chỉ để tham khảo; ảnh tự giữ nguyên tỷ lệ gốc) */
  aspectHint?: 'portrait' | 'landscape' | 'square';
}

// ============================================================================
// 1. THÔNG TIN SỰ KIỆN & LINK GOOGLE FORM (CHỈNH TẠI ĐÂY)
// ============================================================================
export const UPLOAD_WEBHOOK_URL = '';

export const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/THAY_LINK_GOOGLE_FORM_CUA_BAN_TAI_DAY/viewform';

export const EVENT_CONFIG = {
  eyebrow: 'Cộng Đồng Thể Thao Kli · Digital Event Lookbook',
  title: "Christmas Lookbook '26",
  subtitle: 'Mùa Giáng Sinh Rực Lửa — Nối Đam Mê, Vững Nhịp Tập',
  dateLabel: '20 – 25 Tháng 12, 2026',
  locationLabel: 'Hệ thống Studio & CLB Đối Tác Cộng Đồng Kli',
  greeting:
    'Như một tấm thiệp mời lưu giữ ký ức cuối năm, cuốn tạp chí ảnh này ghi lại từng nụ cười, giọt mồ hôi và cái đập tay ấm áp của anh chị em hội viên cùng các Huấn luyện viên trong tuần lễ Giáng sinh 2026.',
  heroImage: '/images/events/giang-sinh-2026/hero-christmas-celebration-2026.jpg',
  heroImageAlt: 'Tập thể hội viên và huấn luyện viên Group X trong buổi tập đặc biệt mùa Giáng sinh 2026',
  heroCaption: 'Khoảnh khắc đại gia đình Group X rạng rỡ bên ông già Noel & người tuyết sau giờ tập đặc biệt.',
  googleFormUrl: GOOGLE_FORM_URL,
  zaloCommunityUrl: 'https://zalo.me/g/d8pceymx51f7n3tz8gyf',
  contributeHeading: 'Góp thêm khoảnh khắc Giáng sinh của bạn',
  contributeLead:
    'Bạn có bức ảnh tập thể rạng rỡ, góc chụp cực cháy trên sàn tập hay khoảnh khắc đáng nhớ cùng HLV và đồng đội? Hãy gửi về để Ban Tổ Chức đưa vào đúng chương của cuốn Lookbook này.',
};

// ============================================================================
// 2. DANH SÁCH CHỦ ĐỀ LỚP HỌC (CÓ THỂ THÊM / BỚT DỄ DÀNG)
// ============================================================================
export const THEME_CATEGORIES: ThemeCategory[] = [
  {
    id: 'body-combat',
    chapter: '01',
    name: 'Body Combat',
    tagline: 'Bùng nổ nội lực — Đốt cháy mùa đông',
    description:
      'Những cú đấm, cú đá sắc lẹm hòa trong giai điệu lễ hội sôi động, nơi cả phòng tập cùng bứt phá giới hạn và giải tỏa mọi áp lực cuối năm.',
    accent: 'burgundy',
  },
  {
    id: 'body-pump',
    chapter: '02',
    name: 'Body Pump',
    tagline: 'Bền bỉ từng nhịp tạ — Vững vàng sắc vóc',
    description:
      'Ánh mắt tập trung, nhịp tạ đồng đều và tinh thần cổ vũ không ngừng nghỉ qua từng track nhạc — minh chứng cho sự kiên trì suốt một năm qua.',
    accent: 'pine',
  },
  {
    id: 'dance-fit',
    chapter: '03',
    name: 'Dance Fit',
    tagline: 'Nhịp điệu trẻ trung — Năng lượng lan tỏa',
    description:
      'Sắc đỏ Giáng sinh rực rỡ trên từng bước nhảy hiện đại, nơi ai cũng được tự do thả lỏng cơ thể và tận hưởng niềm vui vận động trọn vẹn.',
    accent: 'burgundy',
  },
  {
    id: 'zumba',
    chapter: '04',
    name: 'Zumba',
    tagline: 'Tiệc âm nhạc Latin ấm áp giữa tháng 12',
    description:
      'Tiếng cười giòn tan, những cái ôm cuối giờ và nhịp điệu Latin cuồng nhiệt biến buổi tập thường ngày thành một đêm tiệc lễ hội thực thụ.',
    accent: 'pine',
  },
  {
    id: 'body-jam',
    chapter: '05',
    name: 'Body Jam',
    tagline: 'Phiêu cùng vũ đạo — Tỏa sáng chất riêng',
    description:
      'Đèn sân khấu lung linh, những tổ hợp vũ đạo cuốn hút và khoảnh khắc cả tập thể hòa chung một nhịp beat không thể quên.',
    accent: 'burgundy',
  },
];

// ============================================================================
// 3. DANH SÁCH ẢNH SỰ KIỆN (CHỈ HIỂN THỊ ẢNH CÓ status === 'approved')
// ============================================================================
export const EVENT_PHOTOS: EventPhoto[] = [
  // --------------------------------------------------------------------------
  // 01. BODY COMBAT (5 ảnh mẫu: xen kẽ ảnh ngang & ảnh dọc chuẩn Masonry)
  // --------------------------------------------------------------------------
  {
    id: 'bc-01',
    category: 'body-combat',
    imageUrl: '/images/posts/body-combat-les-mills-tai-sao-la-bo-mon-dot-calo-va-giu-nhiet-so-1/coverImage.jpg',
    caption: 'Mở màn đêm Giáng sinh với track Muay Thai cháy hết mình — cả sàn tập đồng loạt tung đòn cuối đầy khí thế.',
    author: 'Team Body Combat · Studio Nguyễn Thị Định',
    status: 'approved',
    aspectHint: 'landscape',
  },
  {
    id: 'bc-02',
    category: 'body-combat',
    imageUrl: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=900&h=1200&q=85',
    caption: 'Góc chụp cận thần thái tập trung trước giờ khai cuộc — găng tay sẵn sàng cho 55 phút bùng nổ.',
    author: 'HLV Minh Khôi',
    status: 'approved',
    aspectHint: 'portrait',
  },
  {
    id: 'bc-03',
    category: 'body-combat',
    imageUrl: '/images/posts/cong-dong-one-movement-va-su-kien-body-combat-ngoai-troi-times-city/coverImage.jpg',
    caption: 'Khoảnh khắc hàng chục hội viên cùng giơ nắm đấm ăn mừng sau bài Power Training cuối giờ.',
    author: 'Cộng đồng One Movement',
    status: 'approved',
    aspectHint: 'landscape',
  },
  {
    id: 'bc-04',
    category: 'body-combat',
    imageUrl: 'https://images.unsplash.com/photo-1517438322307-e67111335449?auto=format&fit=crop&w=900&h=1150&q=85',
    caption: 'Ánh đèn studio ấm áp tôn lên năng lượng mạnh mẽ của đội hình tuyến đầu lớp Combat tối 24/12.',
    author: 'Lan Anh (Hội viên Kli)',
    status: 'approved',
    aspectHint: 'portrait',
  },
  {
    id: 'bc-05',
    category: 'body-combat',
    imageUrl: '/images/posts/huan-luyen-vien-body-combat-va-nhung-lop-day-luon-chay-slot-sau-ngay-california-dong-cua/coverImage.jpg',
    caption: 'Đội ngũ HLV dẫn lửa xuyên suốt mùa lễ — luôn giữ nhịp chuẩn kỹ thuật và truyền cảm hứng tới phút cuối.',
    author: 'Ban Biên Tập Kli',
    status: 'approved',
    aspectHint: 'landscape',
  },

  // --------------------------------------------------------------------------
  // 02. BODY PUMP (5 ảnh mẫu)
  // --------------------------------------------------------------------------
  {
    id: 'bp-01',
    category: 'body-pump',
    imageUrl: '/images/posts/body-pump-but-pha-tai-gx-nguyen-thi-dinh-vi-sao-3-lop-kin-cho-25-25/coverImage.png',
    caption: 'Full 25/25 bục tập trong ca Body Pump chủ đề Noel — không khí rộn ràng ngay từ phút khởi động.',
    author: 'Hội viên ca 18h30',
    status: 'approved',
    aspectHint: 'landscape',
  },
  {
    id: 'bp-02',
    category: 'body-pump',
    imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&h=1200&q=85',
    caption: 'Khoảnh khắc vượt ngưỡng ở track Squat — khi đồng đội bên cạnh chỉ cần nhìn nhau mỉm cười là có thêm sức.',
    author: 'HLV Denis · 8Fit Studio',
    status: 'approved',
    aspectHint: 'portrait',
  },
  {
    id: 'bp-03',
    category: 'body-pump',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&h=820&q=85',
    caption: 'Dàn tạ gọn gàng chờ giờ lên sàn — sự chỉn chu quen thuộc của cộng đồng yêu Body Pump.',
    author: 'Quang Huy',
    status: 'approved',
    aspectHint: 'landscape',
  },
  {
    id: 'bp-04',
    category: 'body-pump',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&h=1120&q=85',
    caption: 'Giây phút giãn cơ nhẹ nhàng cuối buổi sau khi hoàn thành trọn vẹn 10 track nhạc Giáng sinh.',
    author: 'Ms.Mia · Team Pump',
    status: 'approved',
    aspectHint: 'portrait',
  },
  {
    id: 'bp-05',
    category: 'body-pump',
    imageUrl: '/images/posts/doi-ngu-huan-luyen-vien-tai-8fit-group-x-studio-quan-7/coverImage.jpg',
    caption: 'Bộ ba HLV giữ sóng các ca Pump & Combat cuối tuần — mang trọn tinh thần lễ hội đến từng hội viên.',
    author: '8Fit Group X Studio',
    status: 'approved',
    aspectHint: 'landscape',
  },

  // --------------------------------------------------------------------------
  // 03. DANCE FIT (5 ảnh mẫu)
  // --------------------------------------------------------------------------
  {
    id: 'df-01',
    category: 'dance-fit',
    imageUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&h=800&q=85',
    caption: 'Cả phòng tập đồng bộ dresscode đỏ - trắng rực rỡ trong bản mashup Giáng sinh siêu cuốn.',
    author: 'Nhóm Dance Fit Tối Thứ 5',
    status: 'approved',
    aspectHint: 'landscape',
  },
  {
    id: 'df-02',
    category: 'dance-fit',
    imageUrl: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&w=900&h=1220&q=85',
    caption: 'Bước xoay uyển chuyển giữa ánh đèn vàng ấm — mỗi khung hình như một thước phim lễ hội.',
    author: 'Thu Hà (Hội viên Kli)',
    status: 'approved',
    aspectHint: 'portrait',
  },
  {
    id: 'df-03',
    category: 'dance-fit',
    imageUrl: '/images/posts/nhom-lop-normal-va-workshop-moi-tai-gx-nguyen-thi-dinh-bum-tums-tunny-dance/coverImage.jpg',
    caption: 'Nụ cười rạng rỡ khi cả lớp bắt trọn đoạn điệp khúc cao trào trong workshop Dance cuối năm.',
    author: 'GX Studio Nguyễn Thị Định',
    status: 'approved',
    aspectHint: 'landscape',
  },
  {
    id: 'df-04',
    category: 'dance-fit',
    imageUrl: 'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=900&h=1150&q=85',
    caption: 'Tự tin tỏa sáng theo cách riêng — Dance Fit luôn là liều vitamin tinh thần tuyệt vời nhất tháng 12.',
    author: 'HLV Bảo Ngọc',
    status: 'approved',
    aspectHint: 'portrait',
  },
  {
    id: 'df-05',
    category: 'dance-fit',
    imageUrl: '/images/events/giang-sinh-2026/hero-christmas-celebration-2026.jpg',
    caption: 'Bức ảnh kỷ niệm đại gia đình sau giờ Dance Giáng sinh — ai cũng ôm trọn niềm vui mang về nhà.',
    author: 'Cộng Đồng Thể Thao Kli',
    status: 'approved',
    aspectHint: 'landscape',
  },

  // --------------------------------------------------------------------------
  // 04. ZUMBA (5 ảnh mẫu)
  // --------------------------------------------------------------------------
  {
    id: 'zb-01',
    category: 'zumba',
    imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&h=820&q=85',
    caption: 'Điệu Salsa & Reggaeton vang lên là quên sạch cái lạnh tháng 12 — năng lượng ngập tràn khắp sàn gỗ.',
    author: 'Lớp Zumba Trưa Thứ 6',
    status: 'approved',
    aspectHint: 'landscape',
  },
  {
    id: 'zb-02',
    category: 'zumba',
    imageUrl: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=900&h=1200&q=85',
    caption: 'Khoảnh khắc bắt tay giao lưu giữa hai dãy lớp trong bài nhảy vòng tròn kết nối mùa Noel.',
    author: 'HLV Louis',
    status: 'approved',
    aspectHint: 'portrait',
  },
  {
    id: 'zb-03',
    category: 'zumba',
    imageUrl: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&h=800&q=85',
    caption: 'Không gian phòng tập ngập tràn ánh sáng ấm, âm thanh sống động cho buổi Zumba Party đặc biệt.',
    author: 'Minh Thư (Quận 7)',
    status: 'approved',
    aspectHint: 'landscape',
  },
  {
    id: 'zb-04',
    category: 'zumba',
    imageUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=900&h=1150&q=85',
    caption: 'Nụ cười mãn nguyện sau 60 phút nhảy không ngừng nghỉ — đốt năng lượng mà vẫn vui như trẩy hội.',
    author: 'Chị Phương Thảo',
    status: 'approved',
    aspectHint: 'portrait',
  },
  {
    id: 'zb-05',
    category: 'zumba',
    imageUrl: '/images/posts/review-group-x-nguyen-thi-dinh-goi-lesmills-tiet-kiem/coverImage.jpg',
    caption: 'Hội chị em Zumba & Group X rủ nhau diện sắc đỏ check-in lưu niệm trước thềm năm mới.',
    author: 'Nhóm Hội Viên Kli Hà Nội',
    status: 'approved',
    aspectHint: 'landscape',
  },

  // --------------------------------------------------------------------------
  // 05. BODY JAM (5 ảnh mẫu)
  // --------------------------------------------------------------------------
  {
    id: 'bj-01',
    category: 'body-jam',
    imageUrl: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&w=900&h=1220&q=85',
    caption: 'Khoảnh khắc phiêu hết mình theo đoạn drop cuối bài — ánh sáng và chuyển động hòa quyện hoàn hảo.',
    author: 'HLV Mr.AT · BodyJam',
    status: 'approved',
    aspectHint: 'portrait',
  },
  {
    id: 'bj-02',
    category: 'body-jam',
    imageUrl: '/images/posts/bo-mon-les-mills-tai-bluegym-ha-noi-bodycombat-bodypump-bodyjam-mien-phi-theo-the/coverImage.png',
    caption: 'Không khí sự kiện BodyJam & BodyCombat đặc biệt cuối năm — khán phòng chật kín nhiệt huyết.',
    author: 'Cộng đồng Les Mills Việt Nam',
    status: 'approved',
    aspectHint: 'landscape',
  },
  {
    id: 'bj-03',
    category: 'body-jam',
    imageUrl: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=900&h=1180&q=85',
    caption: 'Động tác đồng đều từ hàng đầu tới hàng cuối trong tổ hợp Hip-hop x House chủ đề lễ hội.',
    author: 'Ngọc Diệp (Hội viên Kli)',
    status: 'approved',
    aspectHint: 'portrait',
  },
  {
    id: 'bj-04',
    category: 'body-jam',
    imageUrl: 'https://images.unsplash.com/photo-1519925610903-381054cc2a1c?auto=format&fit=crop&w=1200&h=820&q=85',
    caption: 'Khoảnh khắc cả tập thể ngồi nghỉ trò chuyện, chia sẻ thiệp chúc mừng Giáng sinh ngay trên sàn tập.',
    author: 'Team BodyJam Thứ 7',
    status: 'approved',
    aspectHint: 'landscape',
  },
  {
    id: 'bj-05',
    category: 'body-jam',
    imageUrl: '/images/posts/toan-canh-30-hlv-gx-viet-tphcm-don-ngay-mo-lai-studio-moi-21-12/coverImage.png',
    caption: 'Khép lại tuần lễ Giáng sinh bằng bức ảnh tập thể rực rỡ — hẹn gặp nhau bùng nổ hơn nữa trong năm 2027!',
    author: 'Ban Quản Trị Kli Sports',
    status: 'approved',
    aspectHint: 'landscape',
  },

  // --------------------------------------------------------------------------
  // MẪU ẢNH CHỜ DUYỆT (status: 'pending') — SẼ KHÔNG HIỂN THỊ RA WEBSITE
  // Khi Admin kiểm tra ảnh hợp lệ, chỉ cần đổi 'pending' -> 'approved' là ảnh tự lên!
  // --------------------------------------------------------------------------
  {
    id: 'pending-demo-01',
    category: 'body-combat',
    imageUrl: 'https://drive.google.com/thumbnail?id=THAY_FILE_ID_DRIVE_TAI_DAY&sz=w1600',
    caption: '[Mẫu chờ duyệt] Ảnh hội viên mới gửi qua Google Form — chỉ hiện khi Admin đổi status thành approved.',
    author: 'Hội viên gửi qua Form',
    status: 'pending',
    aspectHint: 'landscape',
  },
  {
    id: 'pending-demo-02',
    category: 'zumba',
    imageUrl: '/images/events/giang-sinh-2026/anh-moi-cho-duyet.jpg',
    caption: '[Mẫu chờ duyệt] Khoảnh khắc lớp Zumba tối 25/12 đang đợi Ban Tổ Chức xác nhận.',
    author: 'Hội viên Kli',
    status: 'pending',
    aspectHint: 'portrait',
  },
];

/**
 * Helper lọc chặt chẽ: CHỈ trả về các ảnh đã được Admin duyệt (`status === 'approved'`).
 */
export function getApprovedPhotos(): EventPhoto[] {
  return EVENT_PHOTOS.filter((photo) => photo.status === 'approved');
}
