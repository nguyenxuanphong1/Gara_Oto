import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Wrench, Calendar, MapPin, Clock, ShieldCheck } from 'lucide-react'

const PHONE_DISPLAY = '0987.654.321'
const PHONE_HREF = 'tel:0987654321'
const ADDRESS_SHORT = '123 Đường Cầu Giấy, Hà Nội'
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
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  // Theo dõi hành vi scroll để thu nhỏ Header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Đóng menu mobile khi đổi trang
  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  // Đóng menu khi nhấn Escape
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Khóa scroll nền khi mở menu mobile
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const desktopLinkClass = ({ isActive }) =>
    `relative py-1 text-sm font-bold uppercase tracking-wider transition-colors duration-200 ${
      isActive
        ? 'text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary'
        : 'text-gray-200 hover:text-primary'
    }`

  const mobileLinkClass = ({ isActive }) =>
    `flex items-center justify-between px-4 py-3.5 rounded-lg text-base font-semibold uppercase tracking-wide transition-all ${
      isActive
        ? 'text-primary bg-primary/10 border-l-4 border-primary font-bold'
        : 'text-gray-200 hover:bg-white/5 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 w-full shadow-2xl">
      {/* 1. TOP BAR THÔNG TIN (Chỉ hiển thị trên Desktop) */}
      <div className="hidden lg:block bg-neutral-950 border-b border-white/10 text-xs text-gray-400 py-2">
        <div className="container-custom flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              {ADDRESS_SHORT}
            </span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Clock className="w-3.5 h-3.5 text-primary" />
              {WORKING_HOURS}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" /> Dịch vụ uy tín & Bán phụ tùng chính hãng
            </span>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER NAVBAR */}
      <div
        className={`bg-neutral-900/95 backdrop-blur-md border-b border-white/10 transition-all duration-300 ${
          isScrolled ? 'py-2.5 lg:py-3 shadow-xl' : 'py-3.5 lg:py-5'
        }`}
      >
        <div className="container-custom flex items-center justify-between">
          
          {/* Logo Brand */}
          <NavLink
            to="/"
            end
            className="flex items-center gap-3 group"
            aria-label="Gara Ô Tô Hùng Dũng - Về trang chủ"
          >
            <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-xl bg-gradient-to-br from-primary to-orange-600 flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-200">
              <Wrench className="w-5 h-5 lg:w-6 lg:h-6" />
            </div>

            <div className="flex flex-col">
              <span className="font-display font-extrabold text-lg lg:text-xl text-white tracking-tight leading-none group-hover:text-primary transition-colors">
                GARA HÙNG DŨNG
              </span>
              <span className="text-[10px] lg:text-xs text-gray-400 font-medium tracking-widest uppercase mt-0.5">
                Chuyên Nghiệp • Tận Tâm
              </span>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Menu chính"
          >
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
              className="flex items-center gap-2 text-white hover:text-primary transition-colors px-3 py-2 rounded-lg"
              aria-label={`Hotline: ${PHONE_DISPLAY}`}
            >
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Phone className="w-4 h-4 animate-pulse" />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-gray-400 uppercase font-semibold leading-none">Hotline 24/7</div>
                <div className="text-sm font-extrabold tracking-wide">{PHONE_DISPLAY}</div>
              </div>
            </a>

            <NavLink
              to="/dat-lich"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-orange-600 hover:from-orange-600 hover:to-primary text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <Calendar className="w-4 h-4" />
              <span>Đặt lịch ngay</span>
            </NavLink>
          </div>

          {/* Mobile Actions (Hotline + Hamburger) */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={PHONE_HREF}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-white shadow-md shadow-primary/30 active:scale-95 transition-transform"
              aria-label={`Gọi ngay số ${PHONE_DISPLAY}`}
            >
              <Phone className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-neutral-900 rounded-full"></span>
            </a>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-neutral-800 border border-white/10 text-white hover:border-primary active:scale-95 transition-all"
              aria-label={isMenuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav"
            >
              {isMenuOpen ? <X className="w-6 h-6 text-primary" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. MOBILE NAVIGATION PANEL */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      <nav
        id="mobile-nav"
        aria-label="Menu di động"
        className={`lg:hidden fixed top-0 right-0 bottom-0 z-50 w-[80%] max-w-sm bg-neutral-900 border-l border-white/10 flex flex-col justify-between p-6 shadow-2xl transition-transform duration-300 ease-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="space-y-6">
          {/* Mobile Header Inside */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Wrench className="w-5 h-5 text-primary" />
              <span className="font-bold text-white tracking-wide">GARA HÙNG DŨNG</span>
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Links list */}
          <ul className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  className={mobileLinkClass}
                >
                  <span>{link.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Nav Footer / CTA */}
        <div className="pt-6 border-t border-white/10 space-y-3">
          <NavLink
            to="/dat-lich"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/30"
          >
            <Calendar className="w-5 h-5" />
            <span>Đặt lịch dịch vụ</span>
          </NavLink>

          <a
            href={PHONE_HREF}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/5 border border-white/10 text-gray-200 font-semibold hover:bg-white/10"
          >
            <Phone className="w-4 h-4 text-primary" />
            <span>Hotline: {PHONE_DISPLAY}</span>
          </a>
        </div>
      </nav>
    </header>
  )
}