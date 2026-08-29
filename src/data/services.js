/**
 * Dữ liệu dịch vụ dùng chung cho toàn site (ServiceGrid, /dich-vu, /dich-vu/:slug).
 * `icon` lưu dạng tên string (map sang component Lucide tại nơi hiển thị)
 * để giữ data thuần túy, không phụ thuộc JSX.
 * `image` dùng placeholder [ẢNH_GARA] cho tới khi có ảnh thật — không dùng ảnh giả.
 */

export const RESCUE_SERVICE_SLUG = 'cuu-ho-oto-24-7'

export const services = [
  {
    id: 1,
    slug: 'bao-duong-dinh-ky',
    title: 'Bảo dưỡng ô tô định kỳ',
    shortDescription:
      'Kiểm tra, bảo dưỡng theo cấp km, đảm bảo xe luôn vận hành ổn định.',
    description:
      'Bảo dưỡng định kỳ theo đúng cấp km và khuyến nghị của nhà sản xuất, gồm kiểm tra tổng quát động cơ, dầu nhớt, lọc gió, phanh, lốp và các hệ thống an toàn. Báo giá minh bạch trước khi thực hiện, không tự ý phát sinh chi phí ngoài hạng mục đã thống nhất.',
    icon: 'Wrench',
    image: '[ẢNH_GARA]',
    seoTitle: 'Bảo Dưỡng Ô Tô Định Kỳ Tại Yên Phong, Bắc Ninh | Gara Ô Tô Anh Dũng',
    seoDescription:
      'Dịch vụ bảo dưỡng ô tô định kỳ tại Gara Ô Tô Anh Dũng, quận Yên Phong, Bắc Ninh. Báo giá minh bạch, phụ tùng chính hãng, thợ giàu kinh nghiệm.',
  },
  {
    id: 2,
    slug: 'sua-gam-may-dong-co-hop-so',
    title: 'Sửa gầm máy, động cơ, hộp số',
    shortDescription:
      'Chẩn đoán và khắc phục các lỗi động cơ, hộp số, hệ thống gầm.',
    description:
      'Chẩn đoán bằng máy hiện đại để xác định chính xác nguyên nhân lỗi động cơ, hộp số và hệ thống gầm, từ đó đưa ra phương án sửa chữa phù hợp. Sử dụng phụ tùng chính hãng 100%, có bảo hành sau sửa chữa.',
    icon: 'Cog',
    image: '[ẢNH_GARA]',
    seoTitle: 'Sửa Gầm Máy, Động Cơ, Hộp Số Ô Tô Tại Yên Phong, Bắc Ninh | Gara Anh Dũng',
    seoDescription:
      'Sửa chữa gầm, máy, động cơ và hộp số ô tô tại Yên Phong, Bắc Ninh. Máy chẩn đoán hiện đại, phụ tùng chính hãng, bảo hành rõ ràng.',
  },
  {
    id: 3,
    slug: 'son-go-han-phuc-hoi-va-cham',
    title: 'Sơn gò hàn, phục hồi xe va chạm',
    shortDescription:
      'Gò hàn, sơn phục hồi xe sau va chạm, đảm bảo form dáng và màu sơn nguyên bản.',
    description:
      'Gò hàn nắn chỉnh khung gầm, thân vỏ và sơn phục hồi cho xe sau va chạm, đảm bảo form dáng chuẩn kỹ thuật và màu sơn đồng nhất với nguyên bản. Quy trình kiểm tra kỹ trước khi bàn giao xe.',
    icon: 'PaintBucket',
    image: '[ẢNH_GARA]',
    seoTitle: 'Sơn Gò Hàn, Phục Hồi Xe Va Chạm Tại Yên Phong, Bắc Ninh | Gara Anh Dũng',
    seoDescription:
      'Dịch vụ gò hàn, sơn phục hồi xe ô tô sau va chạm tại Yên Phong, Bắc Ninh. Kỹ thuật chuẩn, màu sơn đồng nhất, báo giá minh bạch trước khi làm.',
  },
  {
    id: 4,
    slug: 'sua-dien-dieu-hoa-oto',
    title: 'Sửa điện & điều hòa ô tô',
    shortDescription:
      'Xử lý các lỗi hệ thống điện, điều hòa, giúp xe vận hành an toàn, thoải mái.',
    description:
      'Kiểm tra và sửa chữa hệ thống điện, điều hòa ô tô: lỗi cảm biến, dây điện, máy nén lạnh, ga điều hòa... Dùng thiết bị chẩn đoán chuyên dụng để xác định đúng lỗi, tránh sửa sai gây tốn kém.',
    icon: 'Zap',
    image: '[ẢNH_GARA]',
    seoTitle: 'Sửa Điện & Điều Hòa Ô Tô Tại Yên Phong, Bắc Ninh | Gara Ô Tô Anh Dũng',
    seoDescription:
      'Sửa chữa hệ thống điện và điều hòa ô tô tại Yên Phong, Bắc Ninh. Máy chẩn đoán hiện đại, báo giá rõ ràng trước khi sửa.',
  },
  {
    id: 5,
    slug: 'detailing-phu-ceramic-dan-film',
    title: 'Detailing: Phủ Ceramic, dán film cách nhiệt',
    shortDescription:
      'Phủ Ceramic bảo vệ sơn xe, dán film cách nhiệt chống nóng, chống tia UV.',
    description:
      'Phủ Ceramic giúp bảo vệ lớp sơn xe, tăng độ bóng và khả năng chống xước nhẹ. Dán film cách nhiệt hỗ trợ chống nóng, chống tia UV, tăng sự thoải mái khi lái xe. Thi công tại khu vực chuyên dụng, đảm bảo độ chính xác cao.',
    icon: 'Sparkles',
    image: '[ẢNH_GARA]',
    seoTitle: 'Phủ Ceramic, Dán Film Cách Nhiệt Ô Tô Tại Yên Phong | Gara Anh Dũng',
    seoDescription:
      'Dịch vụ detailing ô tô: phủ Ceramic, dán film cách nhiệt tại Yên Phong, Bắc Ninh. Bảo vệ sơn xe, chống nóng hiệu quả.',
  },
  {
    id: 6,
    slug: 'cuu-ho-oto-24-7',
    title: 'Cứu hộ ô tô 24/7',
    shortDescription:
      'Hỗ trợ cứu hộ khẩn cấp mọi lúc, có mặt nhanh chóng khi xe gặp sự cố.',
    description:
      'Dịch vụ cứu hộ ô tô hoạt động 24/7, hỗ trợ khi xe gặp sự cố trên đường: chết máy, hết bình, thủng lốp, tai nạn... Gọi hotline để được hỗ trợ ngay lập tức.',
    icon: 'Siren',
    image: '[ẢNH_GARA]',
    seoTitle: 'Cứu Hộ Ô Tô 24/7 Tại Yên Phong, Bắc Ninh | Gara Ô Tô Anh Dũng',
    seoDescription:
      'Cứu hộ ô tô khẩn cấp 24/7 tại Yên Phong, Bắc Ninh. Gọi hotline 0987.654.321 để được hỗ trợ nhanh chóng khi xe gặp sự cố.',
  },
]

export function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug)
}