import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Wrench, Calendar, MapPin, Clock, ShieldCheck, ChevronRight } from 'lucide-react'

const PHONE_DISPLAY = '0987.654.321'
const PHONE_HREF = 'tel:0987654321'
const ADDRESS_SHORT = '123 Yên Phong, Bắc Ninh'
const WORKING_HOURS = 'T2 - CN: 07:30 - 18:00'

const NAV_LINKS = [
  { label: 'Trang chủ', path: '/' },
  { label: 'Giới thiệu', path: '/gioi-thieu' },
  { label: 'Dịch vụ', path: '/dich-vu' },
  { label: 'Đặt lịch', path: '/dat-lich' },
  { label: 'Blog', path: '/blog' },
  { label: 'Liên hệ', path: '/lien-he' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  // Xử lý cuộn ẩn/hiện Header
  useEffect(() => {
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsScrolled(currentScrollY > 20)

      if (!isMenuOpen) {
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          setIsVisible(false)
        } else {
          setIsVisible(true)
        }
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isMenuOpen])

  // Đóng menu khi đổi trang
  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  // Đóng menu khi bấm Escape
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Khóa cuộn trang khi mở menu mobile
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const desktopLinkClass = ({ isActive }) =>
    `relative py-1 text-xs xl:text-sm font-bold uppercase tracking-wider transition-colors duration-200 ${
      isActive
        ? 'text-red-600 font-extrabold after:absolute after:-bottom-2 after:left-0 after:w-full after:h-0.5 after:bg-gradient-to-r after:from-red-600 after:to-orange-500 after:rounded-full'
        : 'text-slate-700 hover:text-red-600'
    }`

  const mobileLinkClass = ({ isActive }) =>
    `flex items-center justify-between px-4 py-3.5 rounded-2xl text-sm font-extrabold uppercase tracking-wide transition-all duration-200 ${
      isActive
        ? 'text-red-600 bg-red-50 border border-red-200 shadow-sm'
        : 'text-slate-800 hover:bg-slate-100 hover:text-red-600'
    }`

  return (
    <>
      {/* 1. HEADER CHÍNH */}
      <header
        className={`sticky top-0 z-40 w-full select-none transition-transform duration-300 ease-in-out ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        {/* Top Bar Desktop */}
        <div className="hidden lg:block bg-slate-900 border-b border-slate-800 text-xs text-slate-300 py-2">
          <div className="container-custom flex justify-between items-center">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                {ADDRESS_SHORT}
              </span>
              <span className="text-slate-700">|</span>
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                {WORKING_HOURS}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Dịch vụ uy tín & Phụ tùng chính hãng 100%</span>
              </span>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div
          className={`h-16 lg:h-20 flex items-center transition-colors transition-shadow duration-300 ${
            isScrolled
              ? 'bg-white border-b border-slate-200 shadow-md'
              : 'bg-white border-b border-slate-200/80 shadow-sm'
          }`}
        >
          <div className="container-custom w-full flex items-center justify-between">
            {/* Logo Brand */}
            <NavLink
              to="/"
              end
              className="flex items-center gap-3 group"
              aria-label="Gara Ô Tô Anh Dũng"
            >
              <div className="relative">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 opacity-60 blur group-hover:opacity-100 transition duration-300" />
                <div className="relative w-10 h-10 lg:w-11 lg:h-11 rounded-2xl bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center text-white shadow-md shadow-red-500/20 group-hover:scale-105 transition-transform duration-200">
                  <Wrench className="w-5 h-5 lg:w-6 lg:h-6" />
                </div>
              </div>

              <div className="flex flex-col">
                <span className="font-display font-black text-lg lg:text-xl text-slate-900 tracking-tight leading-none group-hover:text-red-600 transition-colors">
                  GARA Anh Dũng
                </span>
                <span className="text-[10px] lg:text-[11px] text-slate-500 font-extrabold tracking-widest uppercase mt-1">
                  Chuẩn Kỹ Thuật OEM
                </span>
              </div>
            </NavLink>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Menu chính">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={desktopLinkClass}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={PHONE_HREF}
                className="flex items-center gap-3 px-3.5 py-1.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-red-300 hover:bg-white transition-all duration-200 group shadow-sm"
                aria-label={`Hotline: ${PHONE_DISPLAY}`}
              >
                <div className="w-8 h-8 rounded-xl bg-red-100 text-red-600 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors duration-200">
                  <Phone className="w-4 h-4 animate-pulse" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] text-slate-400 uppercase font-black leading-none tracking-wider">
                    Hotline 24/7
                  </div>
                  <div className="text-sm font-black tracking-tight text-slate-900 group-hover:text-red-600 transition-colors">
                    {PHONE_DISPLAY}
                  </div>
                </div>
              </a>

              <NavLink
                to="/dat-lich"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 via-red-500 to-orange-500 hover:scale-[1.02] active:scale-[0.98] text-white text-xs xl:text-sm font-extrabold uppercase tracking-wide px-5 py-2.5 rounded-2xl shadow-md shadow-red-500/20 hover:shadow-lg transition-all duration-200"
              >
                <Calendar className="w-4 h-4" />
                <span>Đặt lịch ngay</span>
              </NavLink>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-2.5 lg:hidden">
              <a
                href={PHONE_HREF}
                className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-orange-500 text-white shadow-md active:scale-95 transition-transform"
                aria-label={`Gọi ngay số ${PHONE_DISPLAY}`}
              >
                <Phone className="w-5 h-5 animate-pulse" />
              </a>

              <button
                type="button"
                onClick={() => setIsMenuOpen(true)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 hover:text-red-600 active:scale-95 transition-all"
                aria-label="Mở menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* =========================================================================
          2. MOBILE MENU DRAWER (Tách riêng khỏi header, z-index cao nhất z-[9999])
         ========================================================================= */}
      
      {/* Lớp Overlay tối làm mờ nội dung phía sau */}
      <div
        className={`lg:hidden fixed inset-0 z-[9998] bg-slate-950/70 backdrop-blur-sm transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Khung Menu đục màu trắng hoàn toàn (bg-white) */}
      <div
        className={`lg:hidden fixed top-0 right-0 bottom-0 z-[9999] w-[85%] max-w-sm bg-white border-l border-slate-200 flex flex-col justify-between p-6 shadow-2xl transition-transform duration-300 ease-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="space-y-6">
          {/* Top Drawer */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-red-600 to-orange-500 text-white flex items-center justify-center shadow-md shadow-red-500/20">
                <Wrench className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-slate-900 tracking-tight text-base leading-none">
                  GARA Anh Dũng
                </span>
                <span className="text-[10px] text-slate-400 font-extrabold tracking-wider uppercase mt-1">
                  Menu Hệ Thống
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-xl text-slate-500 hover:text-red-600 bg-slate-100 hover:bg-red-50 transition-colors"
              aria-label="Đóng menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Links list */}
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={mobileLinkClass}
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom Drawer Actions */}
        <div className="pt-6 border-t border-slate-200 space-y-3 bg-white">
          <NavLink
            to="/dat-lich"
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 text-white font-extrabold text-sm uppercase tracking-wider shadow-md shadow-red-500/25 active:scale-[0.98] transition-transform"
          >
            <Calendar className="w-4 h-4" />
            <span>Đặt lịch dịch vụ</span>
          </NavLink>

          <a
            href={PHONE_HREF}
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-slate-100 border border-slate-200 text-slate-800 font-bold text-sm hover:border-red-300 hover:text-red-600 transition-all"
          >
            <Phone className="w-4 h-4 text-red-600" />
            <span>Hotline: {PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>
    </>
  )
}