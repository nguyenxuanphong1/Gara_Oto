import {
  ClipboardCheck,
  ShieldCheck,
  BadgeCheck,
  CalendarCheck,
  Wrench,
  Gauge,
  CheckCircle2,
} from 'lucide-react'
import SectionTitle from '../common/SectionTitle.jsx'
import { uspList } from '../../data/usp.js'

// Bản đồ ánh xạ tên icon từ dữ liệu sang Lucide Icon Component
const ICON_MAP = {
  ClipboardCheck,
  ShieldCheck,
  BadgeCheck,
  CalendarCheck,
  Wrench,
  Gauge,
}

/**
 * USP Section — 6 cam kết cốt lõi của Gara (Light Luxury Mode).
 * Data động lấy từ file src/data/usp.js
 */
export default function USP() {
  return (
    <section
      className="py-16 lg:py-24 bg-gradient-to-b from-slate-50 via-white to-slate-100/60 relative overflow-hidden select-none border-b border-slate-200/80"
      aria-labelledby="usp-heading"
    >
      {/* 1. Light Ambient Lighting & Architectural Grid */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Subtle Light Mesh Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:36px_36px] opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_70%,transparent_100%)]" />

        {/* Soft Warm Ambient Orbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-red-500/10 via-orange-400/10 to-amber-300/10 blur-[140px] rounded-full" />
      </div>

      <div className="container-custom relative z-10">
        <SectionTitle
          eyebrow="Cam kết chất lượng"
          title="Vì sao 5.000+ chủ xe tin tưởng Gara Hùng Dũng"
          align="center"
        />

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {uspList.map(({ id, icon, title, desc }, index) => {
            const Icon = ICON_MAP[icon] || ShieldCheck

            return (
              <div
                key={id || title}
                className="group relative rounded-2xl sm:rounded-3xl bg-white/90 border border-slate-200/90 p-5 sm:p-7 lg:p-8 backdrop-blur-xl shadow-[0_10px_30px_-15px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-red-300 hover:shadow-[0_20px_40px_-15px_rgba(239,68,68,0.12)] flex flex-col justify-between overflow-hidden"
              >
                {/* Subtle Ambient Hover Glow */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

                {/* Background index watermark */}
                <span className="absolute -right-1 -bottom-3 text-5xl sm:text-7xl font-black text-slate-900/[0.03] group-hover:text-red-600/[0.08] transition-colors duration-300 select-none">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div>
                  {/* Icon Wrapper & Check Badge */}
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-200/50 flex items-center justify-center text-red-600 group-hover:bg-gradient-to-br group-hover:from-red-600 group-hover:to-orange-500 group-hover:text-white transition-all duration-300 shadow-md shadow-red-500/10 group-hover:shadow-red-500/25 shrink-0">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                    </div>

                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500/40 group-hover:text-emerald-500 transition-colors" />
                  </div>

                  {/* Content */}
                  <h3 className="mt-4 sm:mt-6 text-sm sm:text-lg font-extrabold text-slate-900 group-hover:text-red-600 transition-colors leading-snug">
                    {title}
                  </h3>

                  {desc && (
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {desc}
                    </p>
                  )}
                </div>

                {/* Dynamic Accent Line */}
                <div className="mt-6 sm:mt-8 w-8 sm:w-10 h-1 rounded-full bg-slate-200 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-red-600 group-hover:to-orange-500 transition-all duration-500" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}