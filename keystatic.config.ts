import { config, collection, singleton, fields, component } from '@keystatic/core';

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
      'Danh Bạ Địa Điểm': ['locations'],
      'Tìm Kiếm & Chuyển Nhượng': ['exchangePosts'],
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
          label: 'Ngày xuất bản',
          defaultValue: { kind: 'today' },
        }),

        author: fields.text({
          label: 'Tác giả / Ban Biên Tập',
          defaultValue: 'Ban Quản Trị Kli Sports',
        }),

        status: fields.select({
          label: 'Trạng thái bài viết',
          options: [
            { label: '🟢 Xuất bản ngay (Published)', value: 'published' },
            { label: '🟡 Bản nháp (Draft)', value: 'draft' },
          ],
          defaultValue: 'published',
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
          label: '⭐ Ghim bài viết này lên vị trí nổi bật trang chủ',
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
          label: 'Tên Khu vực / Quận hiển thị (Ví dụ: Thanh Xuân, Hai Bà Trưng, Quận 7)',
        }),
        sport: fields.select({
          label: 'Bộ môn chính',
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
          label: 'Số điện thoại liên hệ (Để trống nếu cần hội viên xem tại nhóm tập)',
          description: 'Nếu để trống, website tự hiển thị nút "Chi tiết xem tại nhóm tập"',
        }),
        priceRange: fields.text({
          label: 'Khoảng giá tham khảo',
          defaultValue: 'Liên hệ / Cập nhật tại CLB',
        }),
        rating: fields.text({ label: 'Điểm đánh giá (Ví dụ: 4.9)', defaultValue: '4.8' }),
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
          label: '⭐ Hiển thị nổi bật trên trang chủ (Cột featured)',
          defaultValue: true,
        }),
      },
    }),

    // ========================================================================
    // 3. TÌM KIẾM - GHÉP THẺ - CHUYỂN NHƯỢNG (EXCHANGE POSTS)
    // ========================================================================
    exchangePosts: collection({
      label: 'Tìm Kiếm & Chuyển Nhượng',
      slugField: 'title',
      path: 'src/content/exchange/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({
          name: { label: 'Tiêu đề tin ghép / chuyển nhượng' },
        }),
        needType: fields.select({
          label: 'Phân loại nhu cầu',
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
        venueName: fields.text({ label: 'Tên phòng tập / sân bãi áp dụng' }),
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
          label: 'Vai trò người đăng tin',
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
          label: 'Chu kỳ thông báo hiển thị (Ngày — Mặc định 20 ngày)',
          defaultValue: 20,
        }),
        consentAccepted: fields.checkbox({
          label: '📜 Đã xác nhận "Cam kết và Tiếp tục" xử lý dữ liệu cá nhân (Slide 05 - 09/12/2026)',
          defaultValue: true,
        }),
        status: fields.select({
          label: 'Trạng thái tin đăng',
          options: [
            { label: '🟢 Đang tìm ghép / Chuyển nhượng', value: 'open' },
            { label: '🟡 Đang trao đổi', value: 'pending' },
            { label: '⚪ Đã hoàn tất', value: 'closed' },
          ],
          defaultValue: 'open',
        }),
        postedDate: fields.date({
          label: 'Ngày đăng tin',
          defaultValue: { kind: 'today' },
        }),
        isVerified: fields.checkbox({
          label: '✅ Đã được BQT Kli rà soát thông tin minh bạch',
          defaultValue: true,
        }),
      },
    }),
  },

  singletons: {
    // ========================================================================
    // 3. CẤU HÌNH THƯƠNG HIỆU & NỘI DUNG HIỂN THỊ (CHUẨN ANH GIANG - BRAND GOVERNANCE)
    // ========================================================================
    brandSettings: singleton({
      label: 'Cấu Hình Chung Thương Hiệu',
      path: 'src/content/settings/brand',
      format: { data: 'json' },
      schema: {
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
