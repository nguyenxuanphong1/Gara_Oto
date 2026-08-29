import {
  Phone,
  Siren,
  CalendarCheck,
  Wrench,
  ShieldCheck,
  Clock,
  Award,
  Sparkles,
  Zap,
  CheckCircle2,
} from 'lucide-react'

import Button from '../common/Button.jsx'

const HOTLINE_DISPLAY = '0987.654.321'
const HOTLINE_HREF = 'tel:0987654321'

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100/80 pt-12 pb-20 lg:pt-24 lg:pb-32 border-b border-slate-200/80 select-none"
      aria-label="Giới thiệu Gara Ô Tô Anh Dũng"
    >
      {/* =========================================================================
          1. HIGH-END AMBIENT LIGHTING & DYNAMIC MESH BACKGROUND
         ========================================================================= */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Dynamic Architectural Grid Mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:40px_40px] opacity-25 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_70%,transparent_100%)]" />

        {/* Floating Glowing Orbs */}
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-red-500/15 via-orange-400/10 to-transparent blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-gradient-to-tl from-amber-300/20 via-red-400/10 to-transparent blur-[140px]" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* =========================================================================
              LEFT COLUMN: CONTENT, HOTLINE & CTA
             ========================================================================= */}
          <div className="lg:col-span-7 flex flex-col items-start">

            {/* Emergency Live Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-red-200/80 shadow-sm shadow-red-500/10 text-red-600 text-xs font-bold uppercase tracking-wider mb-6 hover:scale-105 transition-transform duration-300">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
              </span>
              <span className="font-display tracking-wider">Cứu Hộ Ô Tô Khẩn Cấp 24/7</span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-500 font-medium">Có mặt sau 15 phút</span>
            </div>

            {/* H1 Main Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
              Gara Ô Tô Uy Tín <br className="hidden sm:inline" />
              Tại Bắc Ninh <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-orange-500 to-amber-500">
                Chuẩn Kỹ Thuật OEM
              </span>
            </h1>

            {/* Sub-slogan */}
            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
              Trang thiết bị chẩn đoán sóng siêu âm hiện đại, phụ tùng chính hãng <strong className="text-slate-900 font-bold">100%</strong>. Cam kết báo giá minh bạch trước khi làm, bảo hành tới 12 tháng.
            </p>

            {/* Highlight Glassmorphism Hotline Card */}
            <div className="mt-8 w-full sm:w-auto p-5 rounded-3xl bg-white/90 border border-slate-200/90 shadow-[0_15px_35px_-10px_rgba(15,23,42,0.08)] backdrop-blur-xl relative overflow-hidden group hover:border-red-300 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-2xl group-hover:bg-red-500/10 transition-colors" />
              
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                Tổng đài tư vấn & Cứu hộ khẩn cấp
              </span>
              
              <a
                href={HOTLINE_HREF}
                className="inline-flex items-center gap-4 text-slate-900 transition-colors"
                aria-label={`Gọi hotline ${HOTLINE_DISPLAY}`}
              >
                <div className="relative">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 opacity-70 blur group-hover:opacity-100 transition duration-300 animate-pulse" />
                  <div className="relative w-13 h-13 rounded-2xl bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center text-white shadow-md">
                    <Phone className="w-6 h-6 animate-bounce" />
                  </div>
                </div>

                <div>
                  <div className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 group-hover:text-red-600 transition-colors">
                    {HOTLINE_DISPLAY}
                  </div>
                  <span className="text-xs text-emerald-600 font-bold flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                    Trực tổng đài 24/7 (Miễn phí cuộc gọi)
                  </span>
                </div>
              </a>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto">
              <Button
                href={HOTLINE_HREF}
                variant="primary"
                className="w-full sm:w-auto text-base font-bold px-8 py-4 rounded-2xl bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white shadow-xl shadow-red-500/25 hover:shadow-red-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Siren className="w-5 h-5 animate-pulse" />
                <span>Gọi Cứu Hộ Ngay</span>
              </Button>

              <Button
                to="/dat-lich"
                variant="outline"
                className="w-full sm:w-auto text-base font-bold px-8 py-4 rounded-2xl bg-white border border-slate-300 hover:border-red-400 text-slate-800 hover:text-red-600 hover:bg-red-50/50 shadow-sm transition-all"
              >
                <CalendarCheck className="w-5 h-5 text-red-600" />
                <span>Đặt Lịch Bảo Dưỡng</span>
              </Button>
            </div>

            {/* Trust Features Bar */}
            <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-slate-200/80 w-full">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm text-slate-700 font-bold">Phụ tùng chính hãng</span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm text-slate-700 font-bold">Bảo hành 12 tháng</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm text-slate-700 font-bold">Kỹ thuật viên 10+ năm</span>
              </div>
            </div>

          </div>

          {/* =========================================================================
              RIGHT COLUMN: FUTURISTIC RADAR / SHOWCASE BOX
             ========================================================================= */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Layer 1: Ambient Red/Orange Glow Floor */}
              <div className="absolute -inset-2 rounded-[2.5rem] bg-gradient-to-tr from-red-500 via-orange-400 to-amber-300 opacity-30 blur-2xl animate-pulse" />

              {/* Layer 2: Main Card Container */}
              <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] rounded-[2rem] overflow-hidden border border-white/80 bg-slate-900 shadow-[0_25px_60px_-15px_rgba(15,23,42,0.25)] flex flex-col justify-between p-7 group">
                
                {/* Background Radar FX Effect */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.15)_0%,transparent_70%)]" />
                <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:24px_24px]" />
                
                {/* Scanning Light Beam (Radar Scan Animation) */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-500/10 to-transparent w-full h-1/2 -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out" />

                {/* Central Wrench Graphic */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:scale-110 transition-transform duration-700">
                  <Wrench className="w-56 h-56 text-white" />
                </div>

                {/* Top Badge inside visual */}
                <div className="relative z-20 flex justify-between items-start">
                  <div className="bg-slate-900/80 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-xl flex items-center gap-2 text-xs font-bold text-white shadow-lg">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
                    <span>Xưởng Dịch Vụ 500m²</span>
                  </div>

                  <div className="bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-black uppercase px-2.5 py-1 rounded-lg flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>Sẵn Sàng Tiếp Nhận</span>
                  </div>
                </div>

                {/* Bottom Interactive Content */}
                <div className="relative z-20 space-y-2 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent -mx-7 -mb-7 p-7 pt-10">
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-400 uppercase tracking-widest">
                    <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span>Máy Chẩn Đoán Lỗi Chuyên Sâu</span>
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    Trang Thiết Bị Hiện Đại Hàng Đầu Bắc Ninh
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Chẩn đoán chính xác tuyệt đối sự cố động cơ, hộp số và hệ thống điện cho Sedan & SUV cao cấp.
                  </p>
                </div>
              </div>

              {/* Floating Glass Badge 1 - Top Right */}
              <div className="absolute -top-6 -right-6 z-30 hidden sm:flex items-center gap-3.5 bg-white/95 border border-slate-200/90 backdrop-blur-xl p-4 rounded-2xl shadow-xl hover:-translate-y-1 transition-transform duration-300">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 text-white flex items-center justify-center shadow-md shadow-red-500/30">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-base font-black text-slate-900 leading-none">5.000+</div>
                  <div className="text-[11px] text-slate-500 font-semibold mt-1">Khách hàng tin tưởng</div>
                </div>
              </div>

              {/* Floating Glass Badge 2 - Bottom Left */}
              <div className="absolute -bottom-6 -left-6 z-30 hidden sm:flex items-center gap-3.5 bg-white/95 border border-slate-200/90 backdrop-blur-xl p-4 rounded-2xl shadow-xl hover:translate-y-1 transition-transform duration-300">
                <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-md shadow-amber-500/30">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-base font-black text-slate-900 leading-none">10+ Năm</div>
                  <div className="text-[11px] text-slate-500 font-semibold mt-1">Kinh nghiệm chuyên sâu</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}