import { Link } from 'react-router-dom'
import { Wrench, Cog, PaintBucket, Zap, Sparkles, Siren, ArrowRight, ShieldAlert } from 'lucide-react'
import SectionTitle from '../common/SectionTitle.jsx'
import Badge from '../common/Badge.jsx'
import { services } from '../../data/services.js'

const ICON_MAP = {
  Wrench,
  Cog,
  PaintBucket,
  Zap,
  Sparkles,
  Siren,
}

const RESCUE_SLUG = 'cuu-ho-oto-24-7'

/**
 * Lưới dịch vụ chính trên Homepage.
 * Được thiết kế theo phong cách Automotive Dark Theme cao cấp.
 */
export default function ServiceGrid() {
  return (
    <section className="py-16 lg:py-24 bg-neutral-900/50 relative overflow-hidden" aria-labelledby="service-grid-heading">
      
      {/* Background Decor */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-primary/5 blur-[128px]" />
        <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-orange-600/5 blur-[128px]" />
      </div>

      <div className="container-custom relative z-10">
        <SectionTitle
          eyebrow="Giải pháp toàn diện"
          title="Dịch vụ sửa chữa & chăm sóc ô tô chuyên nghiệp"
          subtitle="Đầy đủ các hạng mục từ bảo dưỡng định kỳ, sửa chữa gầm máy cho đến cứu hộ khẩn cấp 24/7. Báo giá minh bạch trước khi thực hiện."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => {
            const Icon = ICON_MAP[service.icon] ?? Wrench
            const isRescue = service.slug === RESCUE_SLUG

            return (
              <div
                key={service.id || service.slug}
                className={
                  isRescue
                    ? 'group relative flex flex-col justify-between rounded-2xl bg-gradient-to-br from-red-950/90 via-neutral-900 to-neutral-950 border-2 border-red-500/60 p-6 lg:p-8 shadow-2xl shadow-red-950/40 sm:col-span-2 lg:col-span-1 hover:border-red-500 transition-all duration-300 overflow-hidden'
                    : 'group relative flex flex-col justify-between rounded-2xl bg-neutral-900/80 border border-white/10 p-6 lg:p-8 backdrop-blur-md hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 overflow-hidden'
                }
              >
                {/* Visual Accent Layer */}
                {isRescue ? (
                  <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 rounded-full bg-red-500/10 blur-2xl pointer-events-none" />
                ) : (
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/15 transition-all pointer-events-none" />
                )}

                <div>
                  {/* Badge & Header info */}
                  <div className="flex items-center justify-between mb-4">
                    {isRescue ? (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-red-400 text-xs font-extrabold uppercase tracking-wider">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                        </span>
                        <span>Ưu tiên khẩn cấp 24/7</span>
                      </div>
                    ) : (
                      <span className="text-xs font-bold text-gray-400 tracking-widest uppercase">
                        Gara Hùng Dũng
                      </span>
                    )}
                  </div>

                  {/* Icon Box */}
                  <div
                    className={
                      isRescue
                        ? 'w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-red-500/30 group-hover:scale-110 transition-transform duration-300'
                        : 'w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-md shadow-primary/10'
                    }
                  >
                    <Icon className={isRescue ? 'w-7 h-7' : 'w-6 h-6'} aria-hidden="true" />
                  </div>

                  {/* Title */}
                  <h3
                    className={
                      isRescue
                        ? 'mt-5 text-xl lg:text-2xl font-black text-white group-hover:text-red-400 transition-colors leading-tight'
                        : 'mt-5 text-lg lg:text-xl font-bold text-white group-hover:text-primary transition-colors leading-snug'
                    }
                  >
                    {service.title}
                  </h3>

                  {/* Short description */}
                  <p className="mt-2.5 text-sm text-gray-300/90 leading-relaxed font-normal">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Footer Link */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <Link
                    to={`/dich-vu/${service.slug}`}
                    className={
                      isRescue
                        ? 'inline-flex items-center gap-2 text-sm font-bold text-red-400 hover:text-red-300 transition-colors'
                        : 'inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-orange-400 transition-colors'
                    }
                    aria-label={`Xem chi tiết dịch vụ ${service.title}`}
                  >
                    <span>Xem chi tiết</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" aria-hidden="true" />
                  </Link>
                </div>

                {/* Bottom line accent */}
                <div
                  className={
                    isRescue
                      ? 'absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-orange-500'
                      : 'absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-500'
                  }
                />
              </div>
            )
          })}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/dich-vu"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-bold hover:bg-white/10 hover:border-primary transition-all shadow-lg"
          >
            <span>Khám phá tất cả dịch vụ</span>
            <ArrowRight className="w-4 h-4 text-primary" />
          </Link>
        </div>

      </div>
    </section>
  )
}