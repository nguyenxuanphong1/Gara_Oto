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
    <section className="py-24 lg:py-36 bg-[#08080a] relative overflow-hidden select-none">
      {/* 1. Hyper-Car Ambient Lighting & Mesh System */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Carbon Fiber Mesh Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:60px_60px]" />

        {/* Glow Spheres Đa Tầng */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-b from-primary/20 via-orange-500/10 to-transparent blur-[160px] rounded-full" />
        <div className="absolute bottom-10 -left-20 w-[600px] h-[600px] bg-amber-500/10 blur-[180px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-20 right-0 w-[600px] h-[600px] bg-red-600/15 blur-[180px] rounded-full pointer-events-none" />
      </div>

      <div className="container-custom relative z-10">
        
        {/* Header Section */}
        <SectionTitle
          eyebrow="ĐỊNH NGHĨA CHUẨN MỰC GARAGE HYPER-CARE"
          title="Dịch Vụ Đẳng Cấp Cho Xe Sang & Supercar"
          subtitle="Ứng dụng công nghệ chẩn đoán sóng siêu âm, buồng sơn sấy hồng ngoại vô trùng và phụ tùng nhập khẩu chính hãng 100%."
          align="center"
        />

        {/* 2. Supercar Filter Control Tabs */}
        <div className="mt-12 flex items-center justify-center">
          <div
            role="tablist"
            aria-label="Danh mục dịch vụ"
            className="inline-flex items-center gap-2 p-2 rounded-2xl bg-neutral-900/90 border border-white/10 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] overflow-x-auto max-w-full"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.id
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(cat.id)}
                  className={`relative px-6 py-3 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-500 whitespace-nowrap flex items-center gap-2 ${
                    isActive
                      ? 'text-white shadow-[0_0_25px_rgba(249,115,22,0.4)]'
                      : 'text-neutral-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {/* Hiệu ứng nền Active */}
                  {isActive && (
                    <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary via-orange-500 to-amber-500 animate-fade-in" />
                  )}

                  <span className="relative z-10 flex items-center gap-2">
                    {cat.label}
                    {cat.badge && (
                      <span className="px-1.5 py-0.5 text-[9px] font-extrabold rounded bg-amber-400/20 border border-amber-400/40 text-amber-300">
                        {cat.badge}
                      </span>
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 3. Grid Dịch Vụ */}
        {filteredServices.length === 0 ? (
          <div className="mt-16 text-center py-16 px-4 rounded-3xl bg-neutral-900/30 border border-white/5 max-w-md mx-auto backdrop-blur-md">
            <PackageX className="w-14 h-14 text-neutral-600 mx-auto mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-white mb-2">Chưa tìm thấy dịch vụ</h3>
            <p className="text-sm text-neutral-400">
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
                      ? 'group relative flex flex-col justify-between rounded-[2rem] bg-gradient-to-b from-red-950/90 via-neutral-900/90 to-black border-2 border-red-500/80 p-8 shadow-[0_0_60px_rgba(239,68,68,0.25)] sm:col-span-2 lg:col-span-1 hover:border-red-400 hover:shadow-[0_0_80px_rgba(239,68,68,0.4)] transition-all duration-500 overflow-hidden backdrop-blur-xl'
                      : 'group relative flex flex-col justify-between rounded-[2rem] bg-neutral-900/50 border border-white/10 p-8 backdrop-blur-2xl hover:-translate-y-2.5 hover:border-primary/80 hover:bg-neutral-900/80 hover:shadow-[0_25px_60px_rgba(0,0,0,0.9)] hover:shadow-primary/20 transition-all duration-500 overflow-hidden'
                  }
                >
                  {/* Top Ambient Highlight Gradient */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:via-primary transition-all duration-700" />
                  
                  {/* Watermark Index Number */}
                  <span className="absolute top-3 right-6 text-7xl font-black text-white/[0.03] group-hover:text-primary/[0.08] transition-colors select-none font-mono tracking-tighter">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div>
                    {/* Top Status Badge */}
                    <div className="flex items-center justify-between mb-7">
                      {isRescue ? (
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/20 border border-red-500/60 text-red-400 text-[11px] font-black uppercase tracking-widest animate-pulse">
                          <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />
                          <span>Cứu Hộ Khẩn Cấp 24/7</span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-amber-400 tracking-widest uppercase">
                          <Sparkles className="w-3 h-3 text-amber-400" />
                          <span>Chuẩn Luxury OEM</span>
                        </div>
                      )}

                      {/* Score Indicator */}
                      <div className="flex items-center gap-1 text-xs text-amber-400 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>5.0</span>
                      </div>
                    </div>

                    {/* Icon Box */}
                    <div
                      className={
                        isRescue
                          ? 'w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 via-orange-600 to-amber-500 flex items-center justify-center text-white shadow-2xl shadow-red-600/50 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500'
                          : 'w-16 h-16 rounded-2xl bg-neutral-800/90 border border-white/15 flex items-center justify-center text-primary group-hover:bg-gradient-to-br group-hover:from-primary group-hover:via-orange-500 group-hover:to-amber-500 group-hover:text-white transition-all duration-500 shadow-xl group-hover:shadow-primary/40 group-hover:scale-110'
                      }
                    >
                      <Icon className="w-8 h-8" aria-hidden="true" />
                    </div>

                    {/* Title & Click Layer */}
                    <h3
                      className={
                        isRescue
                          ? 'mt-7 text-2xl font-black text-white group-hover:text-red-400 transition-colors tracking-tight'
                          : 'mt-7 text-xl font-black text-white group-hover:text-primary transition-colors tracking-tight'
                      }
                    >
                      <Link to={`/dich-vu/${service.slug}`} className="focus:outline-none">
                        <span className="absolute inset-0 z-10" aria-hidden="true" />
                        {service.title}
                      </Link>
                    </h3>

                    {/* Short Description */}
                    <p className="mt-3 text-sm text-neutral-300/90 leading-relaxed font-normal line-clamp-2">
                      {service.shortDescription}
                    </p>

                    {/* Specs Box */}
                    <div className="mt-7 pt-4 border-t border-white/10 grid grid-cols-2 gap-3 text-[11px] font-bold text-neutral-400">
                      <div className="flex items-center gap-2 bg-white/[0.02] p-2 rounded-xl border border-white/5">
                        <Clock className="w-4 h-4 text-primary shrink-0" />
                        <span className="truncate">Thời gian: <strong className="text-white">{service.duration || '30-90p'}</strong></span>
                      </div>
                      <div className="flex items-center gap-2 bg-white/[0.02] p-2 rounded-xl border border-white/5">
                        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="truncate">Bảo hành: <strong className="text-white">{service.warranty || '12 tháng'}</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Footer Action Bar */}
                  <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between relative z-20">
                    <span
                      className={
                        isRescue
                          ? 'inline-flex items-center gap-2 text-xs font-black text-white group-hover:text-red-400 transition-colors uppercase tracking-widest'
                          : 'inline-flex items-center gap-2 text-xs font-black text-primary group-hover:text-white transition-colors uppercase tracking-widest'
                      }
                    >
                      <span>Chi tiết dịch vụ</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform text-primary group-hover:text-white" />
                    </span>

                    <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all duration-300">
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>

                  {/* Bottom Neon Line Glow Accent */}
                  <div
                    className={
                      isRescue
                        ? 'absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-orange-500 to-amber-400 shadow-[0_0_15px_#ef4444]'
                        : 'absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary via-orange-500 to-amber-400 group-hover:w-full transition-all duration-700 shadow-[0_0_15px_rgba(249,115,22,0.8)]'
                    }
                  />
                </article>
              )
            })}
          </div>
        )}

        {/* 4. Bottom VIP Call-To-Action Banner */}
        <div className="mt-20 p-8 lg:p-10 rounded-[2.5rem] bg-gradient-to-r from-neutral-900 via-neutral-900/95 to-black border border-white/15 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-[0_30px_70px_rgba(0,0,0,0.9)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="space-y-2 text-center lg:text-left relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-black uppercase tracking-wider mb-2">
              <Zap className="w-3.5 h-3.5" />
              <span>Chẩn đoán không tháo lắp</span>
            </div>
            <h4 className="text-xl lg:text-2xl font-black text-white tracking-tight">
              Bạn muốn kiểm tra tổng thể xe trước chuyến đi dài?
            </h4>
            <p className="text-sm text-neutral-400 max-w-2xl">
              Nhận ngay báo cáo chẩn đoán lỗi chuyên sâu bằng máy quét chính hãng trị giá 1.500.000đ — Hoàn toàn miễn phí.
            </p>
          </div>

          <Link
            to="/dat-lich"
            className="relative z-10 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary via-orange-500 to-amber-500 hover:opacity-95 text-white text-xs lg:text-sm font-black uppercase tracking-widest shadow-[0_10px_30px_rgba(249,115,22,0.4)] transition-all hover:scale-105 hover:shadow-[0_15px_40px_rgba(249,115,22,0.6)] whitespace-nowrap"
          >
            Đặt Lịch Kiểm Tra VIP
          </Link>
        </div>

      </div>
    </section>
  )
}