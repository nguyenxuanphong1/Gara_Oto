import {
  Phone,
  Siren,
  CalendarCheck,
  Wrench,
  ShieldCheck,
  Clock,
  Award,
  Sparkles,
} from 'lucide-react'

import Button from '../common/Button.jsx'
import Badge from '../common/Badge.jsx'

const HOTLINE_DISPLAY = '0987.654.321'
const HOTLINE_HREF = 'tel:0987654321'

/**
 * Hero section tối ưu thị giác & tỷ lệ chuyển đổi cho Gara Ô Tô
 */
export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-neutral-950 pt-10 pb-16 lg:pt-20 lg:pb-28 border-b border-white/10"
      aria-label="Giới thiệu Gara Ô Tô Minh Trí"
    >
      {/* 1. Dynamic Background & Glow FX */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Grids overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]" />
        
        {/* Glow Spots */}
        <div className="absolute top-1/4 -left-48 w-96 h-96 rounded-full bg-primary/20 blur-[128px]" />
        <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-orange-600/15 blur-[128px]" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* =========================================
              LEFT COLUMN: CONTENT & CTA
          ========================================== */}
          <div className="lg:col-span-7 flex flex-col items-start">

            {/* Badge khẩn cấp với đèn pulse */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-bold uppercase tracking-wider mb-5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span>Đội Cứu Hộ Ô Tô Khẩn Cấp 24/7</span>
            </div>

            {/* H1 Main Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
              Gara Ô Tô Uy Tín Tại Cầu Giấy <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-400 to-amber-200">
                Báo Giá Minh Bạch, Sửa Chữa Chuẩn Kỹ Thuật
              </span>
            </h1>

            {/* Sub-slogan */}
            <p className="mt-5 text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl font-normal">
              Trang thiết bị chẩn đoán hiện đại, phụ tùng chính hãng 100%. Cam kết báo giá chính xác trước khi làm, bảo hành minh bạch.
            </p>

            {/* Highlight Hotline Box */}
            <div className="mt-7 w-full sm:w-auto p-4 rounded-2xl bg-neutral-900/80 border border-white/10 backdrop-blur-md">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">
                Tổng đài tư vấn & Cứu hộ trực tiếp
              </span>
              <a
                href={HOTLINE_HREF}
                className="inline-flex items-center gap-3 text-white hover:text-primary transition-colors group"
                aria-label={`Gọi hotline ${HOTLINE_DISPLAY}`}
              >
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform">
                  <Phone className="w-6 h-6 animate-bounce" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black tracking-wide text-white group-hover:text-primary transition-colors">
                    {HOTLINE_DISPLAY}
                  </div>
                  <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Sẵn sàng nghe máy
                  </span>
                </div>
              </a>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto">
              <Button
                href={HOTLINE_HREF}
                variant="primary"
                className="w-full sm:w-auto text-base font-bold px-7 py-4 shadow-xl shadow-primary/25 hover:shadow-primary/40"
              >
                <Siren className="w-5 h-5 animate-pulse" />
                <span>Gọi cứu hộ ngay</span>
              </Button>

              <Button
                to="/dat-lich"
                variant="outline"
                className="w-full sm:w-auto text-base font-bold px-7 py-4 border-white/20 hover:border-primary text-white hover:bg-white/5"
              >
                <CalendarCheck className="w-5 h-5 text-primary" />
                <span>Đặt lịch bảo dưỡng</span>
              </Button>
            </div>

            {/* Trust Features Bar */}
            <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-white/10 w-full">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                <span className="text-xs sm:text-sm text-gray-300 font-medium">Phụ tùng chính hãng</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <span className="text-xs sm:text-sm text-gray-300 font-medium">Bảo hành tới 12 tháng</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5 text-primary shrink-0" />
                <span className="text-xs sm:text-sm text-gray-300 font-medium">Thợ 10+ năm nghề</span>
              </div>
            </div>

          </div>

          {/* =========================================
              RIGHT COLUMN: VISUAL / SHOWCASE
          ========================================== */}
          <div className="lg:col-span-5 relative">
            
            {/* Outer Frame Container */}
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative Back Card Glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-primary to-orange-600 opacity-30 blur-xl"></div>

              {/* Main Showcase Box */}
              <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 bg-neutral-900 shadow-2xl flex flex-col justify-between p-6">
                
                {/* Background image / Overlay placeholder */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-900/80 to-transparent z-10" />
                
                {/* Visual Icon Mesh Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                  <Wrench className="w-48 h-48 text-white" />
                </div>

                {/* Top Badge inside visual */}
                <div className="relative z-20 flex justify-between items-start">
                  <div className="bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2 text-xs font-semibold text-white">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Xưởng dịch vụ 500m²</span>
                  </div>
                </div>

                {/* Bottom Content inside visual */}
                <div className="relative z-20 space-y-2">
                  <div className="text-xs font-bold text-primary uppercase tracking-widest">
                    Hệ thống chẩn đoán lỗi máy tính
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    Trang thiết bị hiện đại hàng đầu Cầu Giấy
                  </h3>
                  <p className="text-xs text-gray-400">
                    Sẵn sàng tiếp nhận xe du lịch, xe 4-7 chỗ, sedan & SUV cao cấp.
                  </p>
                </div>
              </div>

              {/* Floating Social Proof Badge 1 */}
              <div className="absolute -bottom-6 -left-6 z-30 hidden sm:flex items-center gap-3 bg-neutral-900/90 border border-white/15 backdrop-blur-md p-3.5 rounded-xl shadow-2xl">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-white">10+ Năm</div>
                  <div className="text-[11px] text-gray-400">Kinh nghiệm sửa chữa</div>
                </div>
              </div>

              {/* Floating Social Proof Badge 2 */}
              <div className="absolute -top-6 -right-6 z-30 hidden sm:flex items-center gap-3 bg-neutral-900/90 border border-white/15 backdrop-blur-md p-3.5 rounded-xl shadow-2xl">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-white">5.000+</div>
                  <div className="text-[11px] text-gray-400">Khách hàng tin tưởng</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}