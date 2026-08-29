import { Link } from 'react-router-dom'
import { Siren, CalendarCheck, Phone, ArrowRight } from 'lucide-react'
import SEO from '../seo/SEO.jsx'
import Breadcrumb from '../components/common/Breadcrumb.jsx'
import Badge from '../components/common/Badge.jsx'
import Button from '../components/common/Button.jsx'
import { services, RESCUE_SERVICE_SLUG } from '../data/services.js'
import { SERVICE_ICON_MAP } from '../data/serviceIcons.js'

const HOTLINE_HREF = 'tel:0987654321'

export default function Services() {
  return (
    <>
      <SEO
        title="Dịch Vụ Sửa Chữa Ô Tô Tại Cầu Giấy"
        description="Danh sách dịch vụ sửa chữa, bảo dưỡng, detailing và cứu hộ ô tô tại Gara Ô Tô Hùng Dũng, quận Cầu Giấy, Hà Nội. Báo giá minh bạch, phụ tùng chính hãng."
        canonicalPath="/dich-vu"
      />

      <Breadcrumb items={[{ label: 'Dịch vụ' }]} />

      {/* Intro */}
      <section className="pb-8 lg:pb-12">
        <div className="container-custom">
          <Badge variant="primary">Dịch vụ</Badge>

          <h1 className="heading-1 mt-4 max-w-3xl">
            Dịch Vụ Sửa Chữa & Chăm Sóc Ô Tô Tại Cầu Giấy
          </h1>

          <p className="body-text text-lg mt-4 max-w-2xl">
            Gara Ô Tô Hùng Dũng cung cấp đầy đủ các hạng mục từ bảo dưỡng định kỳ, sửa
            chữa gầm máy - động cơ - hộp số, sơn gò hàn, điện &amp; điều hòa, detailing
            cho tới cứu hộ khẩn cấp 24/7. Báo giá minh bạch trước khi thực hiện, không
            tự ý phát sinh chi phí.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-6">
            <Button href={HOTLINE_HREF} variant="primary">
              <Siren className="w-5 h-5" aria-hidden="true" />
              Gọi cứu hộ 24/7
            </Button>
            <Button to="/dat-lich" variant="secondary">
              <CalendarCheck className="w-5 h-5" aria-hidden="true" />
              Đặt lịch ngay
            </Button>
            <Button href={HOTLINE_HREF} variant="outline">
              <Phone className="w-5 h-5" aria-hidden="true" />
              Gọi điện tư vấn
            </Button>
          </div>
        </div>
      </section>

      {/* Danh sách dịch vụ */}
      <section className="section pt-0" aria-labelledby="service-list-heading">
        <div className="container-custom">
          <h2 id="service-list-heading" className="heading-2 mb-8">
            Toàn bộ dịch vụ
          </h2>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {services.map((service, index) => {
              const Icon = SERVICE_ICON_MAP[service.icon]
              const isRescue = service.slug === RESCUE_SERVICE_SLUG

              return (
                <li
                  key={service.id}
                  className={[
                    'group flex flex-col rounded-md p-6 opacity-0 animate-fade-in-up',
                    'transition-all duration-200 hover:-translate-y-1',
                    isRescue
                      ? 'bg-primary/10 border border-primary sm:col-span-2 lg:col-span-1'
                      : 'bg-dark-surface border border-dark-border border-l-4 border-l-primary hover:border-primary/60',
                  ].join(' ')}
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  {isRescue && (
                    <Badge variant="primary" className="self-start mb-3">
                      Ưu tiên khẩn cấp
                    </Badge>
                  )}

                  <span
                    className={[
                      'flex items-center justify-center rounded-md shrink-0',
                      'transition-transform duration-200 group-hover:scale-105',
                      isRescue ? 'w-14 h-14 bg-primary' : 'w-12 h-12 bg-dark border border-dark-border',
                    ].join(' ')}
                  >
                    <Icon
                      className={isRescue ? 'w-7 h-7 text-white' : 'w-5 h-5 text-primary'}
                      aria-hidden="true"
                    />
                  </span>

                  <h3 className={isRescue ? 'heading-3 mt-4 text-xl lg:text-2xl' : 'heading-3 mt-4'}>
                    {service.title}
                  </h3>

                  <p className="body-text mt-2 flex-1">{service.description}</p>

                  <Link
                    to={`/dich-vu/${service.slug}`}
                    className={[
                      'inline-flex items-center gap-2 mt-4 font-semibold transition-colors',
                      'after:content-[""] after:block',
                      isRescue ? 'text-white hover:text-white/80' : 'text-primary hover:text-primary-dark',
                    ].join(' ')}
                    aria-label={`Xem chi tiết dịch vụ ${service.title}`}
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
    </>
  )
}