import { config, collection, singleton, fields, component } from '@keystatic/core';
import { lookbookDesignStudioField } from './src/components/keystatic/LookbookDesignStudioField';

// ==========================================================================
// CỘNG ĐỒNG THỂ THAO KLI - KEYSTATIC CMS CONFIGURATION
// Quản lý toàn bộ cấu trúc dữ liệu Bài Viết, Phòng Tập và Cài Đặt Chung
// Phụ trách Schema: Anh Trô - CMS & Anh Giang - Brand Governance
// ==========================================================================

export default config({
  // Chế độ lưu trữ: Keystatic Cloud trên Vercel, Local khi chạy máy cá nhân
  storage: process.env.NODE_ENV === 'production'
    ? {
        kind: 'cloud',
      }
    : {
        kind: 'local',
      },
  cloud: {
    project: 'tuchv/congdongthethaokli',
  },

  ui: {
    brand: {
      name: '⚡ KLI SPORTS CMS',
    },
    navigation: {
      'Nội Dung Bài Viết': ['posts'],
      'Sự Kiện & Lookbook': ['christmasLookbookSettings', 'christmasLookbookPhotos'],
      'Danh Bạ Địa Điểm': ['locations'],
      'Ghép Thẻ - Chuyển Nhượng': ['exchangePosts', 'exchangeSettings'],
      'Cấu Hình Thương Hiệu': ['brandSettings'],
    },
  },

  collections: {
    // ========================================================================
    // 1. QUẢN LÝ BÀI VIẾT & TIN TỨC (POSTS)
    // ========================================================================
    posts: collection({
      label: 'Bài Viết & Tin Tức',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'content' },
      columns: ['status', 'scheduledDate', 'scheduledTime', 'publishedDate', 'isFeatured'],
      schema: {
        title: fields.slug({
          name: {
            label: 'Tiêu đề bài viết',
            description: 'Tiêu đề hiển thị chính của bài viết',
          },
        }),

        summary: fields.text({
          label: 'Tóm tắt bài viết (Excerpt / Meta Description)',
          description: 'Đoạn văn ngắn tóm tắt bài viết hiển thị ở danh sách và chia sẻ mạng xã hội',
          multiline: true,
        }),

        publishedDate: fields.date({
          label: 'Ngày đăng',
          description: 'Ngày xuất bản hiển thị trên bài viết',
          defaultValue: { kind: 'today' },
        }),

        author: fields.text({
          label: 'Tác giả / Ban Biên Tập',
          defaultValue: 'Ban Quản Trị Kli Sports',
        }),

        status: fields.select({
          label: 'Trạng thái',
          description: 'Chọn Xuất bản ngay (published), Lên lịch đăng bài (scheduled) hoặc Bản nháp (draft).',
          options: [
            { label: '🟢 Xuất bản ngay (Published)', value: 'published' },
            { label: '🕒 Lên lịch đăng bài (Scheduled)', value: 'scheduled' },
            { label: '🟡 Bản nháp (Draft)', value: 'draft' },
          ],
          defaultValue: 'published',
        }),

        scheduledDate: fields.date({
          label: 'Ngày lên lịch',
          description: 'Áp dụng khi chọn "Lên lịch đăng bài" — ngày tự động hiển thị lên website theo giờ Việt Nam (UTC+7).',
        }),

        scheduledTime: fields.select({
          label: 'Giờ lên lịch',
          description: 'Khung giờ tự động air bài theo giờ Việt Nam (UTC+7), tương tự tính năng Lên lịch trên Facebook.',
          options: [
            { label: '06:00 — Đón nhịp tập sáng sớm', value: '06:00' },
            { label: '07:00 — Giờ sáng đầu ngày', value: '07:00' },
            { label: '08:00 — Giờ vàng buổi sáng (Khuyên dùng)', value: '08:00' },
            { label: '09:00 — Giờ văn phòng sáng', value: '09:00' },
            { label: '10:00 — Giữa buổi sáng', value: '10:00' },
            { label: '11:30 — Trước giờ nghỉ trưa', value: '11:30' },
            { label: '12:00 — Giờ vàng nghỉ trưa (Khuyên dùng)', value: '12:00' },
            { label: '14:00 — Đầu giờ chiều', value: '14:00' },
            { label: '15:00 — Giữa buổi chiều', value: '15:00' },
            { label: '16:30 — Trước giờ tan tầm / đi tập', value: '16:30' },
            { label: '17:30 — Giờ tan tầm chiều', value: '17:30' },
            { label: '18:00 — Giờ vàng buổi tối sớm', value: '18:00' },
            { label: '19:00 — Giờ vàng cộng đồng buổi tối (Khuyên dùng)', value: '19:00' },
            { label: '19:30 — Khung giờ sau ca tập 1', value: '19:30' },
            { label: '20:00 — Giờ vàng đọc bài buổi tối (Khuyên dùng)', value: '20:00' },
            { label: '20:30 — Khung giờ tối muộn', value: '20:30' },
            { label: '21:00 — Khung giờ trước khi đi ngủ', value: '21:00' },
            { label: '21:30 — Trước giờ săn slot 22h Chủ Nhật', value: '21:30' },
            { label: '22:00 — Đúng khung giờ mở slot hàng tuần', value: '22:00' },
          ],
          defaultValue: '08:00',
        }),

        category: fields.select({
          label: 'Chuyên mục bài viết',
          options: [
            { label: '🏋️ Gym & Thể Hình', value: 'gym' },
            { label: '💃 Group X & Dance', value: 'group-x' },
            { label: '🧘 Yoga & Pilates Trị Liệu', value: 'yoga' },
            { label: '🏸 Pickleball & Cầu Lông', value: 'indoor' },
            { label: '🏊 Bơi Lội & Thể Thao Dưới Nước', value: 'swimming' },
            { label: '🎾 Tennis & Ngoài Trời', value: 'outdoor' },
            { label: '🥗 Dinh Dưỡng & Sức Khỏe', value: 'nutrition' },
            { label: '📢 Tin Tức & Sự Kiện Kli', value: 'community' },
          ],
          defaultValue: 'gym',
        }),

        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Danh sách Thẻ (Tags)',
          itemLabel: (props) => props.value || 'Thẻ mới',
        }),

        coverImage: fields.image({
          label: 'Ảnh đại diện / Ảnh bìa (Featured Image)',
          directory: 'public/images/posts',
          publicPath: '/images/posts/',
          description: 'Ảnh ngang tỉ lệ 16:9 chất lượng cao',
        }),

        isFeatured: fields.checkbox({
          label: 'Ghim trang chủ',
          description: '⭐ Ghim bài viết này lên vị trí nổi bật Top 3 trang chủ',
          defaultValue: false,
        }),

        featuredPosition: fields.select({
          label: 'Vị trí ưu tiên trên trang chủ (Nếu được ghim)',
          options: [
            { label: 'Vị trí 1 (Nổi bật nhất)', value: '1' },
            { label: 'Vị trí 2', value: '2' },
            { label: 'Vị trí 3', value: '3' },
          ],
          defaultValue: '1',
        }),

        // --------------------------------------------------------------------
        // TRƯỜNG ĐÁNH GIÁ XẾP HẠNG PHÒNG TẬP (YÊU CẦU CỦA PO/PM)
        // --------------------------------------------------------------------
        venueReview: fields.object(
          {
            isReviewPost: fields.checkbox({
              label: '✅ Đây là bài viết Đánh giá / Review xếp hạng phòng tập, studio hoặc sân bãi',
              defaultValue: false,
            }),
            venueName: fields.text({
              label: 'Tên địa điểm được đánh giá',
              description: 'Ví dụ: Nova Fitness Lê Văn Lương, Group X Paul Kent...',
            }),
            overallRating: fields.select({
              label: 'Điểm xếp hạng tổng quan (Số sao)',
              options: [
                { label: '⭐⭐⭐⭐⭐ 5.0 (Xuất sắc - Khuyên Dùng Hàng Đầu)', value: '5.0' },
                { label: '⭐⭐⭐⭐½ 4.5 (Rất Tốt - Đáng Trải Nghiệm)', value: '4.5' },
                { label: '⭐⭐⭐⭐ 4.0 (Tốt - Đạt Chuẩn)', value: '4.0' },
                { label: '⭐⭐⭐½ 3.5 (Khá - Cần Cải Thiện Thêm)', value: '3.5' },
                { label: '⭐⭐⭐ 3.0 (Trung Bình)', value: '3.0' },
              ],
              defaultValue: '5.0',
            }),
            rankBadge: fields.text({
              label: 'Danh hiệu xếp hạng',
              defaultValue: 'Phòng Tập Hạng A - Khuyên Dùng',
              description: 'Ví dụ: Top 1 Khu Vực, Hạng A Đặc Quyền Cali, Sân Chuẩn Thi Đấu...',
            }),
            facilityScore: fields.text({
              label: 'Điểm Cơ sở vật chất & Máy móc (Thang điểm 10)',
              defaultValue: '9.5/10',
            }),
            coachScore: fields.text({
              label: 'Điểm Đội ngũ HLV & Chuyên môn (Thang điểm 10)',
              defaultValue: '9.0/10',
            }),
            priceScore: fields.text({
              label: 'Điểm Mức giá & Quyền lợi chuyển đổi Cali (Thang điểm 10)',
              defaultValue: '9.8/10',
            }),
            cleanlinessScore: fields.text({
              label: 'Điểm Vệ sinh & Tiện ích đi kèm (Thang điểm 10)',
              defaultValue: '9.2/10',
            }),
            pros: fields.text({
              label: 'Ưu điểm nổi bật (Mỗi ý xuống 1 dòng)',
              multiline: true,
              description: 'Ví dụ: Không gian rộng, dàn máy mới, phòng tắm sạch, hỗ trợ Cali nhiệt tình...',
            }),
            cons: fields.text({
              label: 'Điểm cần lưu ý / Nhược điểm',
              multiline: true,
              description: 'Ví dụ: Giờ cao điểm đông người, cần đặt lịch trước...',
            }),
            verdict: fields.text({
              label: 'Lời khuyên / Kết luận của Ban Quản Trị Kli Sports',
              multiline: true,
            }),
          },
          {
            label: '📊 Hộp Đánh Giá & Xếp Hạng Phòng Tập / Sân Bãi',
            description: 'Hiển thị thành bảng điểm đánh giá trực quan trên trang chi tiết bài viết',
          }
        ),

        // --------------------------------------------------------------------
        // NỘI DUNG CHÍNH (BLOCK EDITOR - NOTION STYLE)
        // --------------------------------------------------------------------
        content: fields.document({
          label: 'Nội dung chi tiết bài viết (Block Editor)',
          formatting: true,
          dividers: true,
          links: true,
          tables: true,
          images: {
            directory: 'public/images/posts/content',
            publicPath: '/images/posts/content/',
          },
          componentBlocks: {
            callout: component({
              label: 'Hộp Lưu Ý / Thông Báo (Callout Box)',
              schema: {
                title: fields.text({ label: 'Tiêu đề lưu ý', defaultValue: 'LƯU Ý QUAN TRỌNG CHO HỘI VIÊN' }),
                tone: fields.select({
                  label: 'Loại thông báo',
                  options: [
                    { label: '🔴 Khẩn cấp / Cảnh báo (Đỏ)', value: 'danger' },
                    { label: '🟢 Ưu đãi / Quyền lợi (Xanh lá)', value: 'success' },
                    { label: '🔵 Thông tin chung (Xanh dương)', value: 'info' },
                    { label: '🟡 Chú ý đặc biệt (Vàng cam)', value: 'warning' },
                  ],
                  defaultValue: 'success',
                }),
                message: fields.text({ label: 'Nội dung thông báo', multiline: true }),
              },
              preview: (props) => `[${props.fields.tone.value?.toUpperCase()}] ${props.fields.title.value}: ${props.fields.message.value}`,
            }),

            ctaButton: component({
              label: 'Nút Kêu Gọi Hành Động (CTA Button)',
              schema: {
                text: fields.text({ label: 'Chữ trên nút bấm', defaultValue: 'Đăng Ký Nhận Ưu Đãi Hội Viên Kli' }),
                url: fields.text({ label: 'Đường dẫn liên kết (URL)', defaultValue: 'https://zalo.me/g/d8pceymx51f7n3tz8gyf' }),
                style: fields.select({
                  label: 'Kiểu dáng nút',
                  options: [
                    { label: 'Nổi bật Thể Thao (Đỏ Neon Kli)', value: 'primary' },
                    { label: 'Nhóm Zalo (Xanh Zalo)', value: 'zalo' },
                    { label: 'Gọi Hotline (Xanh Lá)', value: 'call' },
                  ],
                  defaultValue: 'primary',
                }),
              },
              preview: (props) => `[NÚT BẤM] ${props.fields.text.value} -> ${props.fields.url.value}`,
            }),

            votePoll: component({
              label: 'Khối Bình Chọn Yêu Thích (Vote Bộ môn / HLV)',
              schema: {
                pollId: fields.text({
                  label: 'Mã bình chọn (Không dấu, viết liền)',
                  defaultValue: 'kli-poll-1',
                }),
                title: fields.text({
                  label: 'Câu hỏi bình chọn',
                  defaultValue: 'Bạn yêu thích Huấn luyện viên / Bộ môn nào nhất?',
                }),
                subtitle: fields.text({
                  label: 'Mô tả ngắn dưới câu hỏi',
                  defaultValue: 'Bấm để bình chọn sự yêu thích của bạn',
                }),
                category: fields.text({
                  label: 'Nhãn chủ đề (Ví dụ: Huấn luyện viên, Bộ môn)',
                  defaultValue: 'Bộ môn / HLV',
                }),
                options: fields.text({
                  label: 'Danh sách lựa chọn (Ngăn cách bằng dấu phẩy)',
                  defaultValue: 'BodyCombat, BodyPump, BodyJam, Zumba',
                }),
              },
              preview: (props) => `[VOTE] ${props.fields.title.value} (${props.fields.options.value})`,
            }),
          },
        }),
      },
    }),

    // ========================================================================
    // 2. QUẢN LÝ PHÒNG TẬP & SÂN BÃI (LOCATIONS - CHUẨN ANH TRÔ CMS)
    // ========================================================================
    locations: collection({
      label: 'Phòng Tập & Sân Bãi',
      slugField: 'name',
      path: 'src/content/locations/*',
      format: { data: 'json' },
      columns: ['areaName', 'sport', 'phone', 'rating', 'isFeatured'],
      schema: {
        name: fields.slug({
          name: { label: 'Tên cơ sở / Sân bãi' },
        }),
        region: fields.select({
          label: 'Tỉnh / Thành phố',
          options: [
            { label: 'Hà Nội', value: 'ha-noi' },
            { label: 'TP. Hồ Chí Minh', value: 'hcm' },
            { label: 'Đà Nẵng', value: 'da-nang' },
            { label: 'Đồng Nai (Biên Hòa)', value: 'bien-hoa' },
          ],
          defaultValue: 'ha-noi',
        }),
        area: fields.select({
          label: 'Mã Khu vực / Quận (Phục vụ bộ lọc)',
          options: [
            { label: 'Lê Văn Lương / Thanh Xuân', value: 'le-van-luong' },
            { label: 'Cầu Giấy', value: 'cau-giay' },
            { label: 'Đống Đa', value: 'dong-da' },
            { label: 'Hai Bà Trưng', value: 'hai-ba-trung' },
            { label: 'Tây Hồ', value: 'tay-ho' },
            { label: 'Long Biên', value: 'long-bien' },
            { label: 'Mỹ Đình / Nam Từ Liêm', value: 'nam-tu-liem' },
            { label: 'Hà Đông', value: 'ha-dong' },
            { label: 'Nguyễn Khuyến / Trung Hòa', value: 'nguyen-khuyen' },
            { label: 'Ba Đình', value: 'ba-dinh' },
            { label: 'Quận 7 (Phú Mỹ Hưng)', value: 'quan-7' },
            { label: 'Khu vực khác', value: 'other' },
          ],
          defaultValue: 'cau-giay',
        }),
        areaName: fields.text({
          label: 'Khu vực',
          description: 'Tên Khu vực / Quận hiển thị (Ví dụ: Thanh Xuân, Hai Bà Trưng, Quận 7)',
        }),
        sport: fields.select({
          label: 'Bộ môn',
          options: [
            { label: '🏋️ Gym & Fitness', value: 'gym' },
            { label: '💃 Group X & Dance', value: 'group-x' },
            { label: '🧘 Yoga & Pilates', value: 'yoga' },
            { label: '🏸 Thể thao trong nhà (Cầu lông, Pickleball, Bơi)', value: 'indoor' },
            { label: '🏊 Bơi Lội Bốn Mùa', value: 'swimming' },
            { label: '🎾 Thể thao ngoài trời (Tennis, Bóng đá, Chạy bộ)', value: 'outdoor' },
          ],
          defaultValue: 'gym',
        }),
        address: fields.text({ label: 'Địa chỉ cụ thể' }),
        phone: fields.text({
          label: 'SĐT liên hệ',
          description: 'Để trống nếu cần hội viên xem tại nhóm tập (website tự hiển thị nút "Chi tiết xem tại nhóm tập")',
        }),
        priceRange: fields.text({
          label: 'Khoảng giá tham khảo',
          defaultValue: 'Liên hệ / Cập nhật tại CLB',
        }),
        rating: fields.text({
          label: 'Điểm',
          description: 'Điểm đánh giá tham khảo (Ví dụ: 4.9)',
          defaultValue: '4.8',
        }),
        reviewsCount: fields.integer({ label: 'Số lượt đánh giá', defaultValue: 50 }),
        badge: fields.text({
          label: 'Huy hiệu hiển thị (Ví dụ: Hỗ trợ Cali, HLV Cali Gốc, Sân Thể Thao)',
          defaultValue: 'Hỗ trợ Cali',
        }),
        supportCali: fields.text({
          label: 'Trạng thái hỗ trợ hội viên Cali (Từ Sheet support_cali)',
          defaultValue: 'Có - Hỗ trợ chuyển đổi',
        }),
        specialOffer: fields.text({
          label: 'Mô tả chính sách ưu đãi / Đặc điểm nổi bật',
          multiline: true,
        }),
        description: fields.text({
          label: 'Mô tả chi tiết cơ sở / Lịch tập / Chi nhánh',
          multiline: true,
        }),
        notes: fields.text({
          label: 'Ghi chú bổ sung (Chi nhánh khác, điều kiện thẻ, lưu ý cần xác minh)',
          multiline: true,
        }),
        facilities: fields.array(fields.text({ label: 'Tiện ích' }), {
          label: 'Tiện ích đi kèm (InBody, Xông hơi, Tắm nóng lạnh, Bãi đỗ xe...)',
          itemLabel: (props) => props.value || 'Tiện ích mới',
        }),
        image: fields.image({
          label: 'Ảnh đại diện phòng tập (Upload ảnh thật tại đây)',
          directory: 'public/images/locations',
          publicPath: '/images/locations/',
        }),
        isFeatured: fields.checkbox({
          label: 'Nổi bật',
          description: '⭐ Hiển thị nổi bật trên trang chủ (Cột featured)',
          defaultValue: true,
        }),
      },
    }),

    // ========================================================================
    // 3. GHÉP THẺ - CHUYỂN NHƯỢNG (EXCHANGE POSTS)
    // ========================================================================
    exchangePosts: collection({
      label: 'Danh Sách Tin Ghép Thẻ - Chuyển Nhượng',
      slugField: 'title',
      path: 'src/content/exchange/*',
      format: { data: 'json' },
      columns: ['status', 'needType', 'venueName', 'sellerResponseStatus', 'postedDate'],
      schema: {
        title: fields.slug({
          name: { label: 'Tiêu đề tin ghép / chuyển nhượng' },
        }),
        needType: fields.select({
          label: 'Nhu cầu',
          description: 'Phân loại nhu cầu ghép thẻ / chuyển nhượng / ghép lịch',
          options: [
            { label: '🤝 Tìm bạn ghép thẻ / Gói Kèm Cặp', value: 'ghep-the' },
            { label: '🔄 Chuyển nhượng thẻ tập', value: 'chuyen-nhuong' },
            { label: '📅 Tìm bạn ghép lịch tập / ghép sân', value: 'ghep-lich' },
          ],
          defaultValue: 'ghep-the',
        }),
        sport: fields.select({
          label: 'Bộ môn / Mô hình tập luyện',
          options: [
            { label: '💃 Group X / LesMills', value: 'group-x' },
            { label: '🏋️ Gym & Fitness', value: 'gym' },
            { label: '🧘 Yoga & Pilates', value: 'yoga' },
            { label: '🏸 Cầu lông / Pickleball / Bơi', value: 'indoor' },
            { label: '🎾 Tennis / Chạy bộ / Ngoài trời', value: 'outdoor' },
          ],
          defaultValue: 'group-x',
        }),
        venueName: fields.text({
          label: 'Cơ sở',
          description: 'Tên phòng tập / sân bãi áp dụng',
        }),
        area: fields.text({ label: 'Khu vực / Quận (Ví dụ: Cầu Giấy, Times City, Quận 7)' }),
        durationOrRemaining: fields.text({
          label: 'Thời hạn / Số buổi còn lại (Minh bạch rõ ràng)',
          defaultValue: '60 ngày · 50 lớp (chia đôi 25 lớp/người)',
        }),
        priceShare: fields.text({
          label: 'Chi phí chia sẻ / Giá chuyển nhượng',
          defaultValue: '≈ 37.000đ / buổi',
        }),
        scheduleNote: fields.text({
          label: 'Lịch tập dự kiến & Quy định check-in / chuyển nhượng',
          multiline: true,
        }),
        contactName: fields.text({
          label: 'Tên hiển thị thành viên (Họ tên hoặc viết tắt, vd: HT, HZ, JJ)',
          defaultValue: 'Thành viên Kli',
        }),
        contactPhone: fields.text({
          label: 'SĐT / Zalo liên hệ (ẨN mặc định trên web — Chỉ mở khi Bên Mua bấm "Mua")',
          description: 'Theo quy chuẩn Mini-project Chuyển nhượng Kli, không ghi SĐT vào tiêu đề hay ghi chú mô tả.',
        }),
        role: fields.select({
          label: 'Vai trò người đăng tin (Nội bộ CSKH — không hiển thị tag trên thẻ)',
          options: [
            { label: '🏷️ Bên Bán / Nhượng / Ghép thẻ', value: 'seller' },
            { label: '🛒 Bên Mua / Đang tìm thẻ', value: 'buyer' },
          ],
          defaultValue: 'seller',
        }),
        avatarImage: fields.image({
          label: 'Ảnh đại diện phòng tập / cá nhân (Tùy chọn)',
          directory: 'public/images/exchange',
          publicPath: '/images/exchange/',
          description: 'Chỉ hiển thị công khai khi người dùng cho phép ở ô bên dưới.',
        }),
        allowDisplayAvatar: fields.checkbox({
          label: '🖼️ Người dùng cho phép hiển thị ảnh đại diện (phòng tập / cá nhân) trong tin',
          defaultValue: true,
        }),
        displayDays: fields.integer({
          label: 'Chu kỳ nhắc hạn nội bộ (Ngày — Mặc định 20 ngày, không hiện tag trên thẻ)',
          defaultValue: 20,
        }),
        consentAccepted: fields.checkbox({
          label: '📜 Đã xác nhận "Cam kết và Tiếp tục" xử lý dữ liệu cá nhân (Slide 05 - 09/12/2026)',
          defaultValue: true,
        }),
        sellerResponseStatus: fields.select({
          label: 'Phản hồi bán',
          description: 'Trạng thái phản hồi của Bên Bán (Hiển thị thay cho SĐT sau khi có lệnh ghép)',
          options: [
            { label: 'Mặc định (Hiện nút Mua / Kết nối)', value: 'none' },
            { label: '👁️ Người bán đã xem / Chờ phản hồi', value: 'seen' },
            { label: '⏳ Chờ phản hồi từ bên bán', value: 'waiting' },
            { label: '✅ Người bán đã phản hồi', value: 'replied' },
          ],
          defaultValue: 'none',
        }),
        status: fields.select({
          label: 'Trạng thái',
          description: 'Trạng thái tin đăng (Quản lý hiển thị & lọc nội bộ)',
          options: [
            { label: '🟢 Đang mở tìm ghép / Chuyển nhượng', value: 'open' },
            { label: '🟡 Đang trao đổi', value: 'pending' },
            { label: '⚪ Đã hoàn tất (Ẩn khỏi lọc đang mở)', value: 'closed' },
          ],
          defaultValue: 'open',
        }),
        postedDate: fields.date({
          label: 'Ngày đăng',
          description: 'Ngày đăng tin (Hiển thị cạnh khu vực trên thẻ)',
          defaultValue: { kind: 'today' },
        }),
        isVerified: fields.checkbox({
          label: '✅ Đã được BQT Kli rà soát nội bộ (Không hiện tag thừa trên thẻ)',
          defaultValue: true,
        }),
      },
    }),

    // ========================================================================
    // 4. ẢNH SỰ KIỆN CHRISTMAS LOOKBOOK '26 (KIỂM DUYỆT BBT TRÊN PC)
    // ========================================================================
    christmasLookbookPhotos: collection({
      label: "Ảnh Sự Kiện Christmas Lookbook '26",
      slugField: 'title',
      path: 'src/content/christmas-photos/*',
      format: { data: 'json' },
      columns: ['status', 'category', 'author'],
      schema: {
        title: fields.slug({
          name: {
            label: 'Tên gợi nhớ bức ảnh (Dùng quản lý nội bộ)',
            description: 'Ví dụ: Body Combat tối 24/12 - Nhóm hội viên Nguyễn Thị Định',
          },
        }),
        status: fields.select({
          label: 'Trạng thái kiểm duyệt',
          description: 'CHỈ những ảnh chọn "🟢 Đã duyệt (Approved)" mới hiển thị công khai trên Christmas Lookbook \'26.',
          options: [
            { label: '🟡 Chờ duyệt (Ẩn khỏi trang công khai)', value: 'pending' },
            { label: '🟢 Đã duyệt (Hiển thị công khai)', value: 'approved' },
          ],
          defaultValue: 'pending',
        }),
        category: fields.select({
          label: 'Chủ đề lớp học',
          options: [
            { label: '01 · Body Combat', value: 'body-combat' },
            { label: '02 · Body Pump', value: 'body-pump' },
            { label: '03 · Dance Fit', value: 'dance-fit' },
            { label: '04 · Zumba', value: 'zumba' },
            { label: '05 · Body Jam', value: 'body-jam' },
          ],
          defaultValue: 'body-combat',
        }),
        uploadedImage: fields.image({
          label: 'Cách A (Ảnh chính #1): Tải ảnh trực tiếp từ máy tính (.jpg < 300 KB)',
          directory: 'public/images/christmas-photos',
          publicPath: '/images/christmas-photos/',
          description: 'Ảnh đầu tiên của mục này. Để tải thêm nhiều ảnh cùng 1 lần Save (ảnh #2, #3, #4, #5...), bấm nút "+ Add" ở mục "Tải thêm nhiều ảnh" ngay bên dưới.',
        }),
        externalImageUrl: fields.text({
          label: 'Cách B (Ảnh chính #1): Hoặc dán link Google Drive công khai (nếu không tải trực tiếp)',
          description: 'Mẫu chuẩn Google Drive: https://drive.google.com/thumbnail?id=FILE_ID&sz=w1600 (đã bật chia sẻ Bất kỳ ai có liên kết đều xem được).',
        }),
        galleryItems: fields.array(
          fields.object({
            image: fields.image({
              label: 'Tải ảnh từ máy tính (.jpg < 300 KB)',
              directory: 'public/images/christmas-photos',
              publicPath: '/images/christmas-photos/',
            }),
            externalImageUrl: fields.text({
              label: 'Hoặc dán link Google Drive công khai',
              description: 'Chỉ cần điền nếu không tải ảnh từ máy tính ở ô trên.',
            }),
            caption: fields.text({
              label: 'Chú thích riêng cho ảnh này (Để trống sẽ tự dùng chú thích chung của mục)',
            }),
          }),
          {
            label: '📸 Tải thêm nhiều ảnh trong cùng mục này (Bấm + Add để thêm ảnh #2, #3, #4, #5... trong 1 lần Save)',
            description: 'Giúp BBT đăng một bộ nhiều ảnh cùng chủ đề/tác giả và chỉ cần bấm Save 1 lần duy nhất (kéo thả để đổi thứ tự).',
            itemLabel: (props) =>
              props.fields.caption.value ||
              (props.fields.image.value ? '🖼️ Ảnh đã tải lên' : props.fields.externalImageUrl.value ? '🔗 Ảnh từ Google Drive' : 'Ảnh mới (Chưa chọn file)'),
          }
        ),
        caption: fields.text({
          label: 'Chú thích ảnh hiển thị trên Lookbook & Lightbox',
          multiline: true,
        }),
        author: fields.text({
          label: 'Tên người gửi / HLV / Nhóm lớp',
          defaultValue: 'Hội viên Cộng đồng Kli',
        }),
        sortOrder: fields.integer({
          label: 'Thứ tự ưu tiên hiển thị (Số nhỏ đứng trước)',
          defaultValue: 100,
        }),
      },
    }),
  },

  singletons: {
    // ========================================================================
    // 3C. CẤU HÌNH SỰ KIỆN CHRISTMAS LOOKBOOK '26 (CÓ XEM TRƯỚC TRỰC TIẾP)
    // ========================================================================
    christmasLookbookSettings: singleton({
      label: "Cấu Hình Sự Kiện Christmas Lookbook '26",
      path: 'src/content/settings/christmasLookbook',
      format: { data: 'json' },
      schema: {
        designStudio: lookbookDesignStudioField({
          label: '🎨 Thiết Kế Giao Diện, Kéo Thả Module & Xem Trước Trực Tiếp (Live Preview)',
        }),
        title: fields.text({
          label: 'Tên sự kiện chính thức',
          defaultValue: "Christmas Lookbook '26",
        }),
        eyebrow: fields.text({
          label: 'Nhãn nhỏ phía trên tiêu đề (Eyebrow)',
          defaultValue: 'Cộng Đồng Thể Thao Kli · Digital Event Lookbook',
        }),
        subtitle: fields.text({
          label: 'Khẩu hiệu phụ in nghiêng (Subtitle)',
          defaultValue: 'Mùa Giáng Sinh Rực Lửa — Nối Đam Mê, Vững Nhịp Tập',
        }),
        dateLabel: fields.text({
          label: 'Thời gian diễn ra sự kiện',
          defaultValue: '20 – 25 Tháng 12, 2026',
        }),
        locationLabel: fields.text({
          label: 'Địa điểm / Hệ thống studio',
          defaultValue: 'Hệ thống Studio & CLB Đối Tác Cộng Đồng Kli',
        }),
        greeting: fields.text({
          label: 'Lời chào ấm áp gửi cộng đồng (Thiệp mời Hero)',
          multiline: true,
        }),
        heroImage: fields.image({
          label: 'Ảnh bìa chính (Hero Cover — Tỉ lệ ngang 4:3 hoặc 16:9)',
          directory: 'public/images/settings/christmas-lookbook',
          publicPath: '/images/settings/christmas-lookbook/',
        }),
        heroCaption: fields.text({
          label: 'Chú thích ngắn dưới ảnh bìa Hero',
          multiline: true,
        }),
        uploadWebhookUrl: fields.text({
          label: '🚀 Link nhận ảnh trực tiếp KHÔNG cần đăng nhập Google (Khuyên dùng số 1 cho iPhone)',
          description: 'Dán link Google Apps Script Web App (https://script.google.com/macros/s/.../exec — Deploy quyền Anyone). Người dùng iPhone chọn thẳng ảnh trong Thư viện ảnh và gửi 1 chạm không cần đăng nhập Google!',
        }),
        googleFormUrl: fields.text({
          label: '🔗 Link Form nhận ảnh ngoài (Dự phòng — khuyên dùng Tally.so không cần đăng nhập)',
          description: 'Lưu ý: Google Form có mục tải tệp sẽ BẮT BUỘC đăng nhập tài khoản Google trên iPhone. Khuyên dùng Link Apps Script ở trên hoặc Tally.so miễn phí.',
        }),
        zaloCommunityUrl: fields.text({
          label: 'Đường link nhóm Zalo Cộng đồng Kli (Dự phòng / hỗ trợ)',
          defaultValue: 'https://zalo.me/g/d8pceymx51f7n3tz8gyf',
        }),
        contributeHeading: fields.text({
          label: 'Tiêu đề cổng gửi ảnh ở chân trang',
          defaultValue: 'Góp thêm khoảnh khắc Giáng sinh của bạn',
        }),
        contributeLead: fields.text({
          label: 'Mô tả mời gọi gửi ảnh ở chân trang',
          multiline: true,
        }),
        showDemoPhotos: fields.checkbox({
          label: 'Hiển thị kèm bộ ảnh mẫu Demo (25 ảnh minh họa)',
          description: 'Bật để xem trước bố cục đầy đủ 5 chủ đề; tắt khi BBT đã duyệt đủ ảnh thật trong mục "Ảnh Sự Kiện Christmas Lookbook \'26".',
          defaultValue: true,
        }),
        categories: fields.array(
          fields.object({
            id: fields.text({
              label: 'Mã chủ đề (không dấu, gạch nối — vd: body-combat)',
            }),
            chapter: fields.text({
              label: 'Số chương (vd: 01, 02, 03...)',
              defaultValue: '01',
            }),
            name: fields.text({
              label: 'Tên chủ đề hiển thị (vd: Body Combat)',
            }),
            tagline: fields.text({
              label: 'Câu nhấn in nghiêng dưới tên chủ đề',
            }),
            description: fields.text({
              label: 'Mô tả ngắn 1–2 câu tinh thần lớp học',
              multiline: true,
            }),
            accent: fields.select({
              label: 'Tông nhấn tiêu đề chương',
              options: [
                { label: '🍷 Màu tiêu đề chính (Đỏ rượu vang)', value: 'burgundy' },
                { label: '🌲 Màu nhấn phụ (Xanh thông trầm)', value: 'pine' },
              ],
              defaultValue: 'burgundy',
            }),
          }),
          {
            label: '📂 Danh Sách Chủ Đề Lớp Học (Kéo thả để đổi thứ tự chương)',
            itemLabel: (props) =>
              `Chương ${props.fields.chapter.value || '01'} · ${props.fields.name.value || 'Chủ đề mới'}`,
          }
        ),
      },
    }),

    // ========================================================================
    // 3A. CẤU HÌNH NỘI DUNG TRANG GHÉP THẺ - CHUYỂN NHƯỢNG (BAN BIÊN TẬP CHỦ ĐỘNG)
    // ========================================================================
    exchangeSettings: singleton({
      label: 'Cấu Hình Trang Ghép Thẻ - Chuyển Nhượng',
      path: 'src/content/settings/exchange',
      format: { data: 'json' },
      schema: {
        pageModules: fields.array(
          fields.object({
            moduleId: fields.select({
              label: 'Chọn khối nội dung (Module)',
              options: [
                { label: '📌 Tiêu Đề & Nút Đăng Tin / Đăng Nhập', value: 'header_actions' },
                { label: '📋 Bộ Lọc & Danh Sách Tin Ghép Thẻ (Chức năng chính)', value: 'listings_board' },
                { label: '🎬 Khối Ảnh / Video Hướng Dẫn (Nếu bật)', value: 'intro_media' },
                { label: '🛡️ Nguyên Tắc Vận Hành & Bảo Mật 3 Không', value: 'safety_rules' },
              ],
              defaultValue: 'listings_board',
            }),
            enabled: fields.checkbox({
              label: 'Hiển thị khối này trên trang',
              defaultValue: true,
            }),
            customTitle: fields.text({
              label: 'Tiêu đề tùy chỉnh (Để trống sẽ dùng mặc định)',
            }),
          }),
          {
            label: '🧩 Sắp Xếp Vị Trí Các Module Trang Ghép Thẻ (Kéo thả để đổi thứ tự)',
            description: 'PO/PM kéo thả biểu tượng ⋮⋮ để đổi vị trí các khối trên trang /tim-kiem-chuyen-nhuong hoặc bỏ tích để ẩn tạm.',
            itemLabel: (props) => {
              const map: Record<string, string> = {
                header_actions: '📌 Tiêu Đề & Nút Đăng Tin',
                listings_board: '📋 Bộ Lọc & Danh Sách Tin',
                intro_media: '🎬 Ảnh / Video Hướng Dẫn',
                safety_rules: '🛡️ Nguyên Tắc Vận Hành 3 Không',
              };
              const stateTag = props.fields.enabled.value ? 'BẬT' : 'ẨN';
              const label = map[props.fields.moduleId.value] || props.fields.moduleId.value;
              const custom = props.fields.customTitle.value ? ` — ${props.fields.customTitle.value}` : '';
              return `[${stateTag}] ${label}${custom}`;
            },
          }
        ),
        introMedia: fields.object(
          {
            enabled: fields.checkbox({
              label: '✅ Bật khối Ảnh / Video hướng dẫn trên trang Ghép thẻ',
              defaultValue: false,
            }),
            mediaType: fields.select({
              label: 'Loại nội dung hiển thị',
              options: [
                { label: '🖼️ Ảnh minh họa (Upload)', value: 'image' },
                { label: '🎥 Video hướng dẫn (Link YouTube / Vimeo / MP4)', value: 'video' },
              ],
              defaultValue: 'image',
            }),
            title: fields.text({
              label: 'Tiêu đề khối Ảnh / Video',
              defaultValue: 'Hướng Dẫn Ghép Thẻ & Chuyển Nhượng An Toàn Trong 3 Bước',
            }),
            caption: fields.text({
              label: 'Mô tả ngắn kèm theo',
              multiline: true,
              defaultValue: 'Xem nhanh cách đăng tin ghép gói tập ngắn hạn, ẩn SĐT mặc định và đối chiếu trực tiếp tại quầy lễ tân CLB.',
            }),
            image: fields.image({
              label: 'Ảnh minh họa (Tỉ lệ ngang 16:9)',
              directory: 'public/images/settings/exchange',
              publicPath: '/images/settings/exchange/',
            }),
            videoUrl: fields.text({
              label: 'Đường link Video (YouTube, Vimeo hoặc .mp4)',
              description: 'Ví dụ: https://www.youtube.com/watch?v=... hoặc https://youtu.be/...',
            }),
          },
          {
            label: '🎬 Chèn Ảnh / Video Giới Thiệu Trang Ghép Thẻ (Tùy chọn)',
            description: 'Cho phép PO/PM chèn banner ảnh hoặc video hướng dẫn trực quan ngay trong trang Ghép thẻ - Chuyển nhượng.',
          }
        ),
        pageBadge: fields.text({
          label: 'Nhãn nổi bật đầu trang',
          defaultValue: '🤝 MINI-PROJECT CHUYỂN NHƯỢNG KLI • BẢO MẬT & MINH BẠCH',
        }),
        pageTitle: fields.text({
          label: 'Tiêu đề chính trang Ghép thẻ - Chuyển nhượng',
          defaultValue: 'GHÉP THẺ - CHUYỂN NHƯỢNG',
        }),
        pageSubtitle: fields.text({
          label: 'Mô tả ngắn dưới tiêu đề trang',
          multiline: true,
          defaultValue: 'Kết nối Bên Bán (nhượng thẻ / chia sẻ Gói Kèm Cặp ngắn hạn) và Bên Mua minh bạch — ẩn SĐT công khai mặc định, gửi lệnh "Mua" để hệ thống kết nối và theo dõi phản hồi trực tiếp từ người bán.',
        }),
        createButtonText: fields.text({
          label: 'Nhãn nút Đăng tin mới',
          defaultValue: '➕ Đăng Tin Ghép Thẻ / Chuyển Nhượng',
        }),
        authButtonText: fields.text({
          label: 'Nhãn nút Đăng nhập thành viên',
          defaultValue: '🔐 Đăng Nhập (Bên Mua / Bên Bán)',
        }),
        zaloButtonText: fields.text({
          label: 'Nhãn nút Nhóm Zalo cộng đồng',
          defaultValue: '💬 Nhóm Cộng Đồng Zalo Kli',
        }),
        safetyTitle: fields.text({
          label: 'Tiêu đề khối Nguyên tắc vận hành',
          defaultValue: '🛡️ NGUYÊN TẮC VẬN HÀNH MINI-PROJECT "CHUYỂN NHƯỢNG KLI"',
        }),
        safetyRule1Title: fields.text({ label: 'Nguyên tắc 1 - Tiêu đề', defaultValue: '1. Bảo mật hiển thị:' }),
        safetyRule1Text: fields.text({
          label: 'Nguyên tắc 1 - Nội dung',
          multiline: true,
          defaultValue: 'Website chỉ hiển thị thông tin gói tập/nhu cầu, tên hiển thị và ảnh đại diện được người dùng cho phép — ẩn SĐT công khai mặc định.',
        }),
        safetyRule2Title: fields.text({ label: 'Nguyên tắc 2 - Tiêu đề', defaultValue: '2. Chu kỳ 20 ngày & Kết nối:' }),
        safetyRule2Text: fields.text({
          label: 'Nguyên tắc 2 - Nội dung',
          multiline: true,
          defaultValue: 'Tin bán hiển thị 20 ngày (tiếp tục tồn tại nếu chưa đóng lệnh). Khi Bên Mua gửi lệnh "Mua", hệ thống ghi nhận CSKH và chuyển trạng thái chờ phản hồi từ bên bán.',
        }),
        safetyRule3Title: fields.text({ label: 'Nguyên tắc 3 - Tiêu đề', defaultValue: '3. Nguyên tắc "3 Không":' }),
        safetyRule3Text: fields.text({
          label: 'Nguyên tắc 3 - Nội dung',
          multiline: true,
          defaultValue: 'Kli không thu tiền/giữ cọc, không đứng tên hộ — hai bên luôn đối chiếu trực tiếp tại quầy lễ tân CLB trước khi thanh toán.',
        }),
        boardHintText: fields.text({
          label: 'Gợi ý hiển thị phía trên danh sách tin',
          defaultValue: '💡 Bấm nút "🛒 Mua / Kết nối" trên tin phù hợp để gửi yêu cầu ghép lệnh tới người bán',
        }),
        buyButtonText: fields.text({
          label: 'Nhãn nút hành động trên mỗi thẻ tin',
          defaultValue: '🛒 Mua / Kết nối',
        }),
        postBuyStatusText: fields.text({
          label: 'Trạng thái hiển thị thay cho SĐT sau khi đã bấm Mua / ghép lệnh',
          defaultValue: '👁️ Người bán đã xem / Chờ phản hồi',
        }),
        completeButtonText: fields.text({
          label: 'Nhãn nút Hoàn thành trong Form tạo tin',
          defaultValue: '✅ Hoàn Thành & Lưu Thông Tin',
        }),
        communityPostButtonText: fields.text({
          label: 'Nhãn nút mở ra sau khi bấm Hoàn thành',
          defaultValue: '📢 Đăng ngay tin vào nhóm cộng đồng',
        }),
        rule20DaysNotice: fields.text({
          label: 'Thông báo chu kỳ hiển thị 20 ngày cho Bên Bán',
          multiline: true,
          defaultValue: 'Thông tin hiển thị trong 20 ngày, nếu bạn không đóng lệnh bán thì tin sẽ tiếp tục tồn tại.',
        }),
        consentTitle: fields.text({
          label: 'Tiêu đề hộp "Cam kết và Tiếp tục" (Slide 05)',
          defaultValue: '📜 Cam kết và Tiếp tục (Xử lý dữ liệu cá nhân)',
        }),
        consentIntro: fields.text({
          label: 'Đoạn mở đầu "Cam kết và Tiếp tục"',
          multiline: true,
          defaultValue: 'Tôi cho phép Cộng đồng thể thao Kli xử lý dữ liệu cá nhân mà tôi đã cung cấp khi đăng ký/đăng nhập tài khoản, cụ thể:',
        }),
        consentDataTypes: fields.text({
          label: 'Các loại dữ liệu cá nhân được phép xử lý',
          defaultValue: 'Email; Tên; và số điện thoại (nếu tôi cung cấp).',
        }),
        consentPurpose: fields.text({
          label: 'Mục đích xử lý dữ liệu cá nhân',
          defaultValue: 'Để cá nhân hóa trải nghiệm người dùng; Để gửi email xác thực tài khoản.',
        }),
        consentAgreement: fields.text({
          label: 'Câu xác nhận đồng ý điều khoản Kli',
          defaultValue: 'Tôi cũng đồng ý với Điều khoản minh bạch và Chính sách người dùng của Cộng đồng thể thao Kli.',
        }),
      },
    }),

    // ========================================================================
    // 3B. CẤU HÌNH THƯƠNG HIỆU & NỘI DUNG HIỂN THỊ (CHUẨN ANH GIANG - BRAND GOVERNANCE)
    // ========================================================================
    brandSettings: singleton({
      label: 'Cấu Hình Chung Thương Hiệu',
      path: 'src/content/settings/brand',
      format: { data: 'json' },
      schema: {
        themeMode: fields.select({
          label: '🎨 Tông Màu Giao Diện Toàn Website',
          description: 'Mặc định Tông Sáng / Trắng hiện đại (giảm mỏi mắt, tối ưu đọc nội dung như chuẩn Les Mills Editorial).',
          options: [
            { label: '☀️ Tông Sáng / Trắng (Khuyên dùng)', value: 'light' },
            { label: '🌙 Tông Tối (Dark Mode cổ điển)', value: 'dark' },
          ],
          defaultValue: 'light',
        }),
        showHomeCategoryStrip: fields.checkbox({
          label: 'Hiển thị dải lọc Bộ môn ngang phía trên thanh tìm kiếm Trang chủ',
          description: 'Tắt mặc định để Trang chủ tối giản, đưa thanh tìm kiếm phòng tập lên sát đầu trang.',
          defaultValue: false,
        }),
        showQuickSearchHints: fields.checkbox({
          label: 'Hiển thị dòng "Gợi ý nhanh" & link mở danh bạ ngay dưới ô tìm kiếm Trang chủ',
          description: 'Tắt mặc định để tránh lặp nút với khối "Xem toàn bộ danh bạ phòng tập" bên dưới.',
          defaultValue: false,
        }),
        homepageModules: fields.array(
          fields.object({
            moduleId: fields.select({
              label: 'Chọn khối nội dung Trang chủ (Cấp 1)',
              options: [
                { label: '🔍 Thanh Tìm Kiếm Phòng Tập Key (Đầu trang)', value: 'search_hero' },
                { label: '🎬 Khối Ảnh / Video Giới Thiệu (Media Showcase)', value: 'media_showcase' },
                { label: '🧭 Lối Vào 3 Chuyên Mục Chính (Cấp 2)', value: 'intent_router' },
                { label: '🏋️ Top Phòng Tập Nổi Bật (Rút gọn, dẫn sang Cấp 2)', value: 'featured_locations' },
                { label: '📰 Top 3 Bài Viết Ghim Nổi Bật (Dẫn sang Cấp 2)', value: 'featured_articles' },
                { label: '🤝 Banner Ghép Thẻ & Cộng Đồng Zalo', value: 'exchange_cta' },
              ],
              defaultValue: 'search_hero',
            }),
            enabled: fields.checkbox({
              label: 'Hiển thị module này trên Trang chủ',
              defaultValue: true,
            }),
            customTitle: fields.text({
              label: 'Tiêu đề tùy chỉnh cho module (Để trống sẽ dùng mặc định)',
            }),
          }),
          {
            label: '🧩 Bố Cục & Thứ Tự Các Module Trang Chủ (Kéo thả để đổi vị trí)',
            description: 'PO/PM kéo thả để đưa Tìm kiếm phòng tập, Ảnh/Video giới thiệu hoặc bất kỳ module nào lên vị trí mong muốn (giữ Trang chủ gọn chuẩn Cấp 1).',
            itemLabel: (props) => {
              const map: Record<string, string> = {
                search_hero: '🔍 Tìm Kiếm Phòng Tập Key',
                media_showcase: '🎬 Ảnh / Video Giới Thiệu',
                intent_router: '🧭 Lối Vào 3 Chuyên Mục Cấp 2',
                featured_locations: '🏋️ Top Phòng Tập Nổi Bật',
                featured_articles: '📰 Top 3 Bài Viết Nổi Bật',
                exchange_cta: '🤝 Banner Ghép Thẻ & Zalo',
              };
              const stateTag = props.fields.enabled.value ? 'BẬT' : 'ẨN';
              const label = map[props.fields.moduleId.value] || props.fields.moduleId.value;
              const custom = props.fields.customTitle.value ? ` — ${props.fields.customTitle.value}` : '';
              return `[${stateTag}] ${label}${custom}`;
            },
          }
        ),
        introMedia: fields.object(
          {
            enabled: fields.checkbox({
              label: '✅ Hiển thị khối Ảnh / Video Giới Thiệu trên Trang chủ',
              defaultValue: true,
            }),
            mediaType: fields.select({
              label: 'Loại phương tiện hiển thị',
              options: [
                { label: '🖼️ Ảnh giới thiệu (Upload ảnh ngang 16:9)', value: 'image' },
                { label: '🎥 Video giới thiệu (Link YouTube / Vimeo / MP4)', value: 'video' },
              ],
              defaultValue: 'image',
            }),
            eyebrow: fields.text({
              label: 'Nhãn nhỏ phía trên (Eyebrow)',
              defaultValue: 'KHÁM PHÁ HỆ SINH THÁI KLI',
            }),
            title: fields.text({
              label: 'Tiêu đề khối giới thiệu',
              defaultValue: 'Kết Nối Không Gian Tập Luyện Minh Bạch & Đúng Nhu Cầu',
            }),
            description: fields.text({
              label: 'Mô tả ngắn (2-3 dòng gọn như bố cục Les Mills)',
              multiline: true,
              defaultValue: 'Tìm nhanh 15+ phòng tập & studio Group X uy tín, đọc thẩm định thực tế từ hội viên và ghép gói tập linh hoạt mà không cần cuộn trang dài.',
            }),
            image: fields.image({
              label: 'Ảnh giới thiệu (Tỉ lệ ngang 16:9 chất lượng cao)',
              directory: 'public/images/settings/brand',
              publicPath: '/images/settings/brand/',
            }),
            videoUrl: fields.text({
              label: 'Link Video giới thiệu (YouTube / Vimeo / .mp4)',
              description: 'Dán link YouTube (watch, youtu.be, shorts) hoặc link video .mp4 trực tiếp khi chọn loại Video.',
            }),
            ctaText: fields.text({
              label: 'Chữ trên nút hành động (CTA)',
              defaultValue: 'Khám phá danh bạ phòng tập',
            }),
            ctaUrl: fields.text({
              label: 'Đường dẫn nút CTA',
              defaultValue: '/tim-phong-tap',
            }),
          },
          {
            label: '🎬 Khối Ảnh / Video Giới Thiệu Trang Chủ (Chủ động thay đổi trên CMS)',
            description: 'Tùy chỉnh ảnh bìa hoặc nhúng video giới thiệu ngay trên Trang chủ theo phong cách Les Mills.',
          }
        ),
        brandName: fields.text({ label: 'Tên cộng đồng chính thức', defaultValue: 'Cộng Đồng Thể Thao KLI' }),
        shortName: fields.text({ label: 'Tên viết tắt trên Navbar', defaultValue: 'KLI SPORTS' }),
        heroBadgeText: fields.text({
          label: 'Nhãn thông báo nổi bật đầu trang (Hero Badge)',
          defaultValue: '🔔 Hỗ Trợ Chuyển Đổi Quyền Lợi Hội Viên California Toàn Quốc',
        }),
        tagline: fields.text({
          label: 'Tiêu đề chính / Khẩu hiệu (Hero Title)',
          defaultValue: 'CỘNG ĐỒNG THỂ THAO KLI',
        }),
        subTagline: fields.text({
          label: 'Mô tả ngắn trang chủ (Hero Subtitle)',
          defaultValue: 'Nền tảng hỗ trợ hội viên tìm kiếm phòng tập, sân bãi thể thao và huấn luyện viên uy tín trên toàn quốc.',
          multiline: true,
        }),
        hotline: fields.text({ label: 'Hotline hỗ trợ cộng đồng', defaultValue: '0988.123.456' }),
        zaloGroup: fields.text({ label: 'Đường link nhóm Zalo chính thức', defaultValue: 'https://zalo.me/g/klisports' }),
        fbGroup: fields.text({ label: 'Đường link nhóm Facebook chính thức', defaultValue: 'https://facebook.com/groups/congdongthethaokli' }),
        exchangeWebhookUrl: fields.text({
          label: 'Link Google Apps Script Webhook đổ Data CSKH (Mini-project Chuyển nhượng)',
          description: 'Dán URL Web App từ Google Sheets Apps Script để tự động lưu hồ sơ Bên Bán & Bên Mua.',
        }),
        noPhoneButtonText: fields.text({
          label: 'Nhãn nút khi địa điểm chưa có SĐT',
          defaultValue: 'Chi tiết xem tại nhóm tập',
        }),
        statsHoiVien: fields.text({ label: 'Số liệu 1 - Giá trị', defaultValue: '15,000+' }),
        statsHoiVienLabel: fields.text({ label: 'Số liệu 1 - Nhãn mô tả', defaultValue: 'Hội viên Kli năng động' }),
        statsDiaDiem: fields.text({ label: 'Số liệu 2 - Giá trị', defaultValue: '15+' }),
        statsDiaDiemLabel: fields.text({ label: 'Số liệu 2 - Nhãn mô tả', defaultValue: 'Phòng tập & Sân bãi đã xác thực' }),
        statsHLV: fields.text({ label: 'Số liệu 3 - Giá trị', defaultValue: '95+' }),
        statsHLVLabel: fields.text({ label: 'Số liệu 3 - Nhãn mô tả', defaultValue: 'HLV & Chuyên gia đối tác' }),
        statsHoTro: fields.text({ label: 'Số liệu 4 - Giá trị', defaultValue: '100%' }),
        statsHoTroLabel: fields.text({ label: 'Số liệu 4 - Nhãn mô tả', defaultValue: 'Minh bạch thông tin cộng đồng' }),
        aboutTitle: fields.text({
          label: 'Tiêu đề khối Sứ mệnh / Giới thiệu',
          defaultValue: 'Duy Trì Thói Quen Tập Luyện Bền Vững',
        }),
        aboutDescription: fields.text({
          label: 'Nội dung giới thiệu cộng đồng',
          defaultValue: 'Trước biến động của thị trường thể hình và sự gián đoạn dịch vụ tại một số chuỗi lớn như California Fitness, Cộng đồng Thể thao Kli ra đời với mục tiêu bảo vệ quyền lợi người tập và giữ vững ngọn lửa thể thao.',
          multiline: true,
        }),
        aboutPoints: fields.array(fields.text({ label: 'Điểm cam kết' }), {
          label: 'Danh sách các điểm cam kết của Cộng đồng Kli',
          itemLabel: (props) => props.value || 'Cam kết mới',
        }),
        ctaTitle: fields.text({
          label: 'Tiêu đề banner kêu gọi tham gia (Cuối trang)',
          defaultValue: 'Đừng Để Nhịp Tập Của Bạn Bị Gián Đoạn!',
        }),
        ctaDescription: fields.text({
          label: 'Mô tả banner kêu gọi tham gia',
          defaultValue: 'Tham gia ngay các nhóm thảo luận Zalo & Facebook của Cộng Đồng Thể Thao Kli để cập nhật danh sách phòng tập đối tác, SĐT liên hệ mới nhất và nhận vé tập ưu đãi.',
          multiline: true,
        }),
        disclaimerText: fields.text({
          label: 'Nội dung Miễn trừ trách nhiệm & Minh bạch (Hiển thị ở Footer)',
          defaultValue: 'Thông tin phòng tập và ưu đãi được tổng hợp từ công bố của từng cơ sở và đóng góp của thành viên Cộng đồng Thể thao Kli. Chính sách hỗ trợ có thể thay đổi theo từng thời điểm — vui lòng kiểm tra trực tiếp với lễ tân cơ sở hoặc trong nhóm Zalo Kli.',
          multiline: true,
        }),
      },
    }),
  },
});
