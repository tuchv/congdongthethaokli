import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 1. Bộ sưu tập Bài viết & Review
const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdoc,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().optional(),
    publishedDate: z.coerce.date(),
    author: z.string().default('Ban Quản Trị Kli Sports'),
    status: z.enum(['published', 'scheduled', 'draft']).default('published'),
    scheduledDate: z.union([z.coerce.date(), z.string()]).optional().nullable(),
    scheduledTime: z.string().optional().nullable(),
    category: z.string().default('gym'),
    tags: z.array(z.string()).default([]),
    coverImage: z.string().optional().nullable(),
    isFeatured: z.boolean().default(false),
    featuredPosition: z.string().default('1'),
    venueReview: z.object({
      isReviewPost: z.boolean().default(false),
      venueName: z.string().optional(),
      overallRating: z.string().default('5.0'),
      rankBadge: z.string().default('Phòng Tập Hạng A - Khuyên Dùng'),
      facilityScore: z.string().default('9.5/10'),
      coachScore: z.string().default('9.0/10'),
      priceScore: z.string().default('9.8/10'),
      cleanlinessScore: z.string().default('9.2/10'),
      pros: z.string().optional(),
      cons: z.string().optional(),
      verdict: z.string().optional(),
    }).optional(),
  }),
});

// 2. Bộ sưu tập Phòng tập & Sân bãi (Đồng bộ schema Anh Trô - CMS)
const locations = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/locations' }),
  schema: z.object({
    name: z.string(),
    region: z.string().default('ha-noi'),
    area: z.string().default('other'),
    areaName: z.string().default('Hà Nội'),
    sport: z.string().default('gym'),
    address: z.string().default(''),
    phone: z.string().optional().default(''),
    priceRange: z.string().default('Liên hệ / Cập nhật tại CLB'),
    rating: z.string().default('4.8'),
    reviewsCount: z.number().default(50),
    badge: z.string().default('Hỗ trợ Cali'),
    supportCali: z.string().optional().default(''),
    specialOffer: z.string().optional().default(''),
    description: z.string().optional().default(''),
    notes: z.string().optional().default(''),
    facilities: z.array(z.string()).default([]),
    image: z.string().optional().nullable(),
    isFeatured: z.boolean().default(true),
  }),
});

// 3. Bộ sưu tập Tìm kiếm - Ghép thẻ - Chuyển nhượng
const exchange = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/exchange' }),
  schema: z.object({
    title: z.string(),
    needType: z.enum(['ghep-the', 'chuyen-nhuong', 'ghep-lich']).default('ghep-the'),
    sport: z.string().default('group-x'),
    venueName: z.string().default(''),
    area: z.string().default('Hà Nội'),
    durationOrRemaining: z.string().default(''),
    priceShare: z.string().default('Thỏa thuận'),
    scheduleNote: z.string().optional().default(''),
    contactName: z.string().default('Thành viên Kli'),
    contactPhone: z.string().optional().default(''),
    role: z.enum(['seller', 'buyer']).optional().default('seller'),
    avatarImage: z.string().optional().nullable(),
    allowDisplayAvatar: z.boolean().optional().default(true),
    displayDays: z.number().optional().default(20),
    consentAccepted: z.boolean().optional().default(true),
    sellerResponseStatus: z.enum(['none', 'seen', 'waiting', 'replied']).optional().default('none'),
    status: z.enum(['open', 'pending', 'closed']).default('open'),
    postedDate: z.coerce.date(),
    isVerified: z.boolean().default(true),
  }),
});

// 4. Bộ sưu tập Ảnh Sự Kiện Christmas Lookbook '26 (Kiểm duyệt trên Keystatic)
const christmasPhotos = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/christmas-photos' }),
  schema: z.object({
    title: z.string(),
    category: z.string().default('body-combat'),
    uploadedImage: z.string().optional().nullable(),
    externalImageUrl: z.string().optional().default(''),
    galleryItems: z
      .array(
        z.object({
          image: z.string().optional().nullable(),
          externalImageUrl: z.string().optional().default(''),
          caption: z.string().optional().default(''),
        })
      )
      .optional()
      .default([]),
    caption: z.string().default(''),
    author: z.string().optional().default('Cộng Đồng Thể Thao Kli'),
    status: z.enum(['approved', 'pending']).default('pending'),
    sortOrder: z.number().optional().default(100),
  }),
});

export const collections = { posts, locations, exchange, christmasPhotos };
