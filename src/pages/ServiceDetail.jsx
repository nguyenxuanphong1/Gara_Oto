import { useParams, Link } from 'react-router-dom'
import {
  Phone,
  CalendarCheck,
  Siren,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  ImageOff,
  ShieldCheck,
  ClipboardCheck,
  BadgeCheck,
  Wrench,
  Gauge,
} from 'lucide-react'
import SEO from '../seo/SEO.jsx'
import { buildServiceSchema, buildBreadcrumbSchema } from '../seo/schema.js'
import Breadcrumb from '../components/common/Breadcrumb.jsx'
import Badge from '../components/common/Badge.jsx'
import Button from '../components/common/Button.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import { services, getServiceBySlug, RESCUE_SERVICE_SLUG } from '../data/services.js'
import { SERVICE_ICON_MAP } from '../data/serviceIcons.js'
import { uspList } from '../data/usp.js'
import { BUSINESS } from '../data/business.js'

const HOTLINE_HREF = `tel:${BUSINESS.phone}`

// Map icon string từ uspList sang component Lucide
const USP_ICON_MAP = {
  ClipboardCheck,
  ShieldCheck,
  BadgeCheck,
  CalendarCheck,
  Wrench,
  Gauge,
}

// Dấu hiệu tổng quát mang tính tham khảo
const COMMON_WARNING_SIGNS = [
  'Đèn cảnh báo trên táp-lô sáng bất thường',
  'Xe phát ra tiếng kêu lạ khi vận hành',
  'Xe rung, lệch hướng hoặc phanh không êm',
  'Hiệu suất vận hành giảm rõ rệt so với bình thường',
]

// Quy trình dịch vụ
const PROCESS_STEPS = [
  'Tiếp nhận & lắng nghe mô tả tình trạng xe',
  'Chẩn đoán bằng máy chuyên dụng',
  'Báo giá minh bạch trước khi sửa',
  'Thực hiện sửa chữa đúng kỹ thuật',
  'Kiểm tra & bàn giao, bảo hành',
]

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  if (!service) {
    return (
      <>
        <SEO title="Không tìm thấy dịch vụ" noIndex />
        <Breadcrumb items={[{ label: 'Dịch vụ', path: '/dich-vu' }, { label: 'Không tìm thấy' }]} />
        <EmptyState
          title="Không tìm thấy dịch vụ này"
          description="Dịch vụ bạn tìm có thể đã được đổi tên hoặc không còn tồn tại. Xem toàn bộ dịch vụ hiện có của Gara Anh Dũng."
          actionLabel="Xem tất cả dịch vụ"
          actionTo="/dich-vu"
        />
      </>
    )
  }

  const isRescue = service.slug === RESCUE_SERVICE_SLUG
  const Icon = SERVICE_ICON_MAP[service.icon] || ShieldCheck
  const relatedServices = services.filter((s) => s.slug !== service.slug).slice(0, 3)

  const jsonLd = [
    buildServiceSchema(service),
    buildBreadcrumbSchema([
      { name: 'Trang chủ', path: '/' },
      { name: 'Dịch vụ', path: '/dich-vu' },
      { name: service.title, path: `/dich-vu/${service.slug}` },
    ]),
  ]

  return (
    <>
      <SEO
        rawTitle={service.seoTitle}
        description={service.seoDescription}
        canonicalPath={`/dich-vu/${service.slug}`}
        jsonLd={jsonLd}
      />

      <Breadcrumb items={[{ label: 'Dịch vụ', path: '/dich-vu' }, { label: service.title }]} />

      {/* Hero Section */}
      <section className="pb-8 lg:pb-12">
        <div className="container-custom grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-11 h-11 rounded-md bg-dark border border-dark-border shrink-0">
                <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
              </span>
              {isRescue && <Badge variant="primary">Hoạt động 24/7</Badge>}
            </div>

            <h1 className="heading-1 mt-4">{service.title}</h1>
            <p className="body-text text-lg mt-4">{service.shortDescription}</p>

            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <Button href={HOTLINE_HREF} variant="primary" className="w-full sm:w-auto">
                <Phone className="w-5 h-5" aria-hidden="true" />
                Gọi ngay {BUSINESS.phoneDisplay}
              </Button>
              <Button to="/dat-lich" variant="outline" className="w-full sm:w-auto">
                <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                Đặt lịch dịch vụ này
              </Button>
            </div>
          </div>

          <div
            className="aspect-[4/3] w-full rounded-md border border-dashed border-dark-border bg-dark-surface flex flex-col items-center justify-center gap-2 text-muted"
            role="img"
            aria-label={`Chưa có ảnh thực tế cho dịch vụ ${service.title}`}
          >
            <ImageOff className="w-10 h-10" aria-hidden="true" />
            <span className="font-semibold">{service.image}</span>
            <span className="text-xs text-center px-6">Ảnh thực tế sẽ được cập nhật khi có dữ liệu</span>
          </div>
        </div>
      </section>

      {/* Emergency banner cho Cứu hộ 24/7 */}
      {isRescue && (
        <section className="pb-8 lg:pb-12">
          <div className="container-custom">
            <div className="rounded-md bg-primary p-6 lg:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 text-center sm:text-left">
                <Siren className="w-10 h-10 text-white shrink-0 hidden sm:block" aria-hidden="true" />
                <div>
                  <p className="font-display text-lg lg:text-xl font-bold uppercase tracking-wide text-white">
                    Xe gặp sự cố? Gọi cứu hộ ngay
                  </p>
                  <p className="text-white/90 text-sm mt-1">
                    Hỗ trợ khẩn cấp 24/7 tại khu vực {BUSINESS.areaServed}
                  </p>
                </div>
              </div>

              <a
                href={HOTLINE_HREF}
                className="inline-flex items-center gap-2 bg-white text-primary font-display text-2xl lg:text-3xl font-bold px-6 py-4 rounded-md transition-colors hover:bg-white/90 shrink-0"
                aria-label={`Gọi cứu hộ khẩn cấp số ${BUSINESS.phoneDisplay}`}
              >
                <Phone className="w-6 h-6" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Nội dung chi tiết dịch vụ */}
      <section className="section pt-0">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-4">Chi tiết dịch vụ</h2>
          <p className="body-text text-base leading-relaxed">{service.description}</p>
        </div>
      </section>

      {/* Dấu hiệu cần kiểm tra */}
      <section className="section pt-0">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-2 mb-2">Dấu hiệu nên đưa xe đi kiểm tra</h2>
          <p className="text-sm text-muted mb-6">
            Đây là các dấu hiệu phổ biến mang tính tham khảo. Để xác định chính xác tình
            trạng xe, vui lòng mang xe đến kiểm tra bằng máy chẩn đoán chuyên dụng.
          </p>
          <ul className="grid sm:grid-cols-2 gap-3">
            {COMMON_WARNING_SIGNS.map((sign, idx) => (
              <li key={idx} className="card flex items-start gap-3 py-4">
                <AlertTriangle className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm text-dark">{sign}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quy trình thực hiện */}
      <section className="section pt-0 bg-dark-surface/40">
        <div className="container-custom">
          <h2 className="heading-2 mb-8">Quy trình thực hiện</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
            {PROCESS_STEPS.map((step, index) => (
              <li key={index} className="card">
                <span className="font-display text-3xl font-bold text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-sm font-semibold text-dark mt-2 leading-snug">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Lợi ích khi sử dụng dịch vụ */}
      <section className="section pt-0">
        <div className="container-custom">
          <h2 className="heading-2 mb-8">Lợi ích khi sử dụng dịch vụ tại Gara Anh Dũng</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {uspList.map((usp) => {
              const UspIcon = USP_ICON_MAP[usp.icon] || CheckCircle2
              return (
                <li key={usp.id} className="card flex items-center gap-3 py-4">
                  <span className="flex items-center justify-center w-9 h-9 rounded-md bg-dark border border-dark-border shrink-0">
                    <UspIcon className="w-5 h-5 text-primary" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-dark">
                    {usp.title}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Dịch vụ liên quan */}
      <section className="section pt-0">
        <div className="container-custom">
          <h2 className="heading-2 mb-8">Dịch vụ liên quan</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {relatedServices.map((rs) => {
              const RelatedIcon = SERVICE_ICON_MAP[rs.icon] || ShieldCheck
              return (
                <li
                  key={rs.slug}
                  className="group card flex flex-col transition-colors hover:border-primary/60"
                >
                  <span className="flex items-center justify-center w-11 h-11 rounded-md bg-dark border border-dark-border shrink-0">
                    <RelatedIcon className="w-5 h-5 text-primary" aria-hidden="true" />
                  </span>
                  <h3 className="heading-3 mt-3 text-lg">{rs.title}</h3>
                  <p className="body-text mt-2 text-sm flex-1">{rs.shortDescription}</p>
                  <Link
                    to={`/dich-vu/${rs.slug}`}
                    className="inline-flex items-center gap-2 mt-4 font-semibold text-primary hover:text-primary-dark"
                    aria-label={`Xem chi tiết dịch vụ ${rs.title}`}
                  >
                    Xem chi tiết
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* CTA cuối trang */}
      <section className="section pt-0">
        <div className="container-custom">
          <div className="card flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <h2 className="heading-3">Sẵn sàng để chúng tôi kiểm tra xe của bạn?</h2>
              <p className="body-text mt-2">
                Gọi điện tư vấn ngay hoặc đặt lịch để được phục vụ đúng khung giờ bạn mong muốn.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
              <Button href={HOTLINE_HREF} variant="primary" className="w-full sm:w-auto">
                <Phone className="w-5 h-5" aria-hidden="true" />
                Gọi ngay
              </Button>
              <Button to="/dat-lich" variant="secondary" className="w-full sm:w-auto">
                <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                Đặt lịch
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}