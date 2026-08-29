import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Wrench,
  Cog,
  PaintBucket,
  Zap,
  Sparkles,
  Siren,
  ArrowRight,
  Clock,
  ShieldCheck,
  PackageX,
  ChevronRight,
  Star,
} from 'lucide-react'
import SectionTitle from '../common/SectionTitle.jsx'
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

const CATEGORIES = [
  { id: 'all', label: 'Tất cả dịch vụ', badge: 'VIP' },
  { id: 'maintenance', label: 'Bảo dưỡng định kỳ' },
  { id: 'repair', label: 'Sửa chữa gầm máy' },
  { id: 'beauty', label: 'Chăm sóc & Sơn gò' },
]

export default function ServiceGrid() {
  const [activeTab, setActiveTab] = useState('all')

  const filteredServices = useMemo(() => {
    if (activeTab === 'all') return services
    return services.filter((service) => service.category === activeTab)
  }, [activeTab])

  return (
    <section className="py-24 lg:py-36 bg-slate-50/70 relative overflow-hidden select-none">
      {/* 1. Ambient Lighting System - Tone Sáng Cao Cấp */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Subtle Luxury Pattern Mesh */}
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1.2px,transparent_1.2px)] [background-size:24px_24px] opacity-70" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:60px_60px]" />

        {/* Dynamic Warm Ambient Glows */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-b from-red-100/60 via-amber-100/30 to-transparent blur-[140px] rounded-full" />
        <div className="absolute bottom-10 -left-20 w-[500px] h-[500px] bg-orange-100/50 blur-[160px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-20 right-0 w-[500px] h-[500px] bg-red-100/40 blur-[160px] rounded-full pointer-events-none" />
      </div>

      <div className="container-custom relative z-10">
        
        {/* Header Section */}
        <SectionTitle
          eyebrow="ĐỊNH NGHĨA CHUẨN MỰC GARAGE HYPER-CARE"
          title="Dịch Vụ Đẳng Cấp Cho Xe Sang & Supercar"
          subtitle="Ứng dụng công nghệ chẩn đoán sóng siêu âm, buồng sơn sấy hồng ngoại vô trùng và phụ tùng nhập khẩu chính hãng 100%."
          align="center"
        />

        {/* 2. Light Luxury Filter Control Tabs */}
        <div className="mt-12 flex items-center justify-center">
          <div
            role="tablist"
            aria-label="Danh mục dịch vụ"
            className="inline-flex items-center gap-2 p-2 rounded-2xl bg-white border border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl overflow-x-auto max-w-full"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.id
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(cat.id)}
                  className={`relative px-6 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex items-center gap-2 ${
                    isActive
                      ? 'text-white shadow-md shadow-red-500/25'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  {/* Active Highlight Background */}
                  {isActive && (
                    <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-orange-500 animate-fade-in" />
                  )}

                  <span className="relative z-10 flex items-center gap-2 font-display tracking-normal">
                    {cat.label}
                    {cat.badge && (
                      <span
                        className={`px-1.5 py-0.5 text-[9px] font-black rounded ${
                          isActive
                            ? 'bg-amber-400 text-slate-950'
                            : 'bg-amber-100 text-amber-800 border border-amber-200/60'
                        }`}
                      >
                        {cat.badge}
                      </span>
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 3. Grid Dịch Vụ (Light Style) */}
        {filteredServices.length === 0 ? (
          <div className="mt-16 text-center py-16 px-4 rounded-3xl bg-white border border-slate-200/80 max-w-md mx-auto shadow-sm">
            <PackageX className="w-14 h-14 text-slate-400 mx-auto mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Chưa tìm thấy dịch vụ</h3>
            <p className="text-sm text-slate-500">
              Danh mục này hiện đang được cập nhật thêm dịch vụ mới. Vui lòng chọn danh mục khác.
            </p>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-9">
            {filteredServices.map((service, index) => {
              const Icon = ICON_MAP[service.icon] ?? Wrench
              const isRescue = service.slug === RESCUE_SLUG

              return (
                <article
                  key={service.id || service.slug}
                  className={
                    isRescue
                      ? 'group relative flex flex-col justify-between rounded-[2rem] bg-gradient-to-br from-red-600 via-red-600 to-red-700 text-white p-8 shadow-xl shadow-red-500/20 sm:col-span-2 lg:col-span-1 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/35 transition-all duration-300 overflow-hidden'
                      : 'group relative flex flex-col justify-between rounded-[2rem] bg-white border border-slate-200/80 p-8 shadow-[0_10px_35px_rgba(15,23,42,0.03)] hover:-translate-y-2 hover:border-red-400 hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)] transition-all duration-300 overflow-hidden'
                  }
                >
                  {/* Top Ambient Highlight Accent */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-200/60 to-transparent group-hover:via-red-500 transition-all duration-500" />

                  {/* Watermark Index Number */}
                  <span
                    className={
                      isRescue
                        ? 'absolute top-3 right-6 text-7xl font-black text-white/10 select-none font-mono tracking-tighter'
                        : 'absolute top-3 right-6 text-7xl font-black text-slate-100 group-hover:text-red-50/80 transition-colors select-none font-mono tracking-tighter'
                    }
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div>
                    {/* Status Badge */}
                    <div className="flex items-center justify-between mb-7">
                      {isRescue ? (
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-[11px] font-black uppercase tracking-widest">
                          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                          <span>Cứu Hộ Khẩn Cấp 24/7</span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-[10px] font-black text-red-600 tracking-wider uppercase">
                          <Sparkles className="w-3 h-3 text-red-500" />
                          <span>Chuẩn Luxury OEM</span>
                        </div>
                      )}

                      {/* Score Indicator */}
                      <div
                        className={`flex items-center gap-1 text-xs font-bold ${
                          isRescue ? 'text-amber-300' : 'text-amber-500'
                        }`}
                      >
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>5.0</span>
                      </div>
                    </div>

                    {/* Icon Box */}
                    <div
                      className={
                        isRescue
                          ? 'w-16 h-16 rounded-2xl bg-white text-red-600 flex items-center justify-center shadow-lg shadow-black/10 group-hover:scale-110 transition-transform duration-300'
                          : 'w-16 h-16 rounded-2xl bg-red-50 text-red-600 border border-red-100/80 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-red-600 group-hover:to-orange-500 group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-sm group-hover:shadow-md group-hover:shadow-red-500/20 group-hover:scale-110'
                      }
                    >
                      <Icon className="w-8 h-8" aria-hidden="true" />
                    </div>

                    {/* Title */}
                    <h3
                      className={
                        isRescue
                          ? 'mt-7 text-2xl font-black tracking-tight text-white'
                          : 'mt-7 text-xl font-bold tracking-tight text-slate-900 group-hover:text-red-600 transition-colors'
                      }
                    >
                      <Link to={`/dich-vu/${service.slug}`} className="focus:outline-none">
                        <span className="absolute inset-0 z-10" aria-hidden="true" />
                        {service.title}
                      </Link>
                    </h3>

                    {/* Short Description */}
                    <p
                      className={
                        isRescue
                          ? 'mt-3 text-sm text-red-50/90 leading-relaxed font-normal line-clamp-2'
                          : 'mt-3 text-sm text-slate-600 leading-relaxed font-normal line-clamp-2'
                      }
                    >
                      {service.shortDescription}
                    </p>

                    {/* Specs Box */}
                    <div
                      className={
                        isRescue
                          ? 'mt-7 pt-4 border-t border-white/20 grid grid-cols-2 gap-2 text-[11px] font-bold text-white/90'
                          : 'mt-7 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px] font-bold text-slate-500'
                      }
                    >
                      <div
                        className={
                          isRescue
                            ? 'flex items-center gap-2 bg-white/10 p-2.5 rounded-xl'
                            : 'flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100'
                        }
                      >
                        <Clock
                          className={`w-4 h-4 shrink-0 ${isRescue ? 'text-white' : 'text-red-600'}`}
                        />
                        <span className="truncate">
                          Thời gian:{' '}
                          <strong className={isRescue ? 'text-white' : 'text-slate-900'}>
                            {service.duration || '30-90p'}
                          </strong>
                        </span>
                      </div>
                      <div
                        className={
                          isRescue
                            ? 'flex items-center gap-2 bg-white/10 p-2.5 rounded-xl'
                            : 'flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100'
                        }
                      >
                        <ShieldCheck
                          className={`w-4 h-4 shrink-0 ${isRescue ? 'text-white' : 'text-emerald-600'}`}
                        />
                        <span className="truncate">
                          Bảo hành:{' '}
                          <strong className={isRescue ? 'text-white' : 'text-slate-900'}>
                            {service.warranty || '12 tháng'}
                          </strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Footer Action Bar */}
                  <div
                    className={
                      isRescue
                        ? 'mt-8 pt-5 border-t border-white/20 flex items-center justify-between relative z-20'
                        : 'mt-8 pt-5 border-t border-slate-100 flex items-center justify-between relative z-20'
                    }
                  >
                    <span
                      className={
                        isRescue
                          ? 'inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-white'
                          : 'inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-red-600 group-hover:text-slate-900 transition-colors'
                      }
                    >
                      <span>Chi tiết dịch vụ</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>

                    <div
                      className={
                        isRescue
                          ? 'w-9 h-9 rounded-full bg-white/20 text-white flex items-center justify-center'
                          : 'w-9 h-9 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors'
                      }
                    >
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>

                  {/* Bottom Line Glow Accent */}
                  {!isRescue && (
                    <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-red-600 to-orange-500 group-hover:w-full transition-all duration-500" />
                  )}
                </article>
              )
            })}
          </div>
        )}

        {/* 4. Bottom VIP Call-To-Action Banner */}
        <div className="mt-20 p-8 lg:p-10 rounded-[2.5rem] bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl shadow-slate-200/80 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="space-y-2 text-center lg:text-left relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-red-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Zap className="w-3.5 h-3.5 text-red-400" />
              <span>Chẩn đoán không tháo lắp</span>
            </div>
            <h4 className="text-xl lg:text-2xl font-black tracking-tight text-white">
              Bạn muốn kiểm tra tổng thể xe trước chuyến đi dài?
            </h4>
            <p className="text-sm text-slate-300 max-w-2xl">
              Nhận ngay báo cáo chẩn đoán lỗi chuyên sâu bằng máy quét chính hãng trị giá 1.500.000đ — Hoàn toàn miễn phí.
            </p>
          </div>

          <Link
            to="/dat-lich"
            className="relative z-10 px-8 py-4 rounded-2xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white text-xs lg:text-sm font-bold uppercase tracking-widest shadow-lg shadow-red-600/30 transition-all hover:scale-105 whitespace-nowrap"
          >
            Đặt Lịch Kiểm Tra VIP
          </Link>
        </div>

      </div>
    </section>
  )
}