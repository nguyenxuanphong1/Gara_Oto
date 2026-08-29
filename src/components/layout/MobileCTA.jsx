import { Link } from 'react-router-dom'
import {
  Phone,
  MessageCircle,
  CalendarCheck,
} from 'lucide-react'

const PHONE_DISPLAY = '0987.654.321'
const PHONE_HREF = 'tel:0987654321'

// TODO: Thay bằng link Zalo thật của Gara
const ZALO_HREF = 'https://zalo.me/0987654321'

/**
 * Thanh CTA cố định ở đáy màn hình.
 * Chỉ hiển thị trên mobile (< lg).
 */
export default function MobileCTA() {
  return (
    <nav
      aria-label="Thao tác nhanh"
      className="
        lg:hidden
        fixed
        inset-x-0
        bottom-0
        z-40
        bg-white/90
        backdrop-blur-xl
        border-t
        border-slate-200/90
        shadow-[0_-8px_30px_rgba(15,23,42,0.08)]
        pb-[env(safe-area-inset-bottom)]
      "
    >
      <div className="grid grid-cols-3 divide-x divide-slate-200/80">

        {/* ================================
            GỌI NGAY
        ================================= */}
        <a
          href={PHONE_HREF}
          className="
            flex
            flex-col
            items-center
            justify-center
            gap-1
            min-h-[60px]
            py-2
            text-slate-800
            transition-all
            duration-200
            hover:text-red-600
            active:bg-slate-100/80
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-red-500
            focus-visible:ring-inset
            group
          "
          aria-label={`Gọi ngay số ${PHONE_DISPLAY}`}
        >
          <div className="w-8 h-8 rounded-xl bg-red-50 text-red-600 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors duration-200">
            <Phone
              className="w-4 h-4 animate-pulse"
              aria-hidden="true"
            />
          </div>

          <span className="text-[11px] font-extrabold uppercase tracking-wide text-slate-700 group-hover:text-red-600">
            Gọi ngay
          </span>
        </a>

        {/* ================================
            ZALO
        ================================= */}
        <a
          href={ZALO_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex
            flex-col
            items-center
            justify-center
            gap-1
            min-h-[60px]
            py-2
            text-slate-800
            transition-all
            duration-200
            hover:text-blue-600
            active:bg-slate-100/80
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-blue-500
            focus-visible:ring-inset
            group
          "
          aria-label="Liên hệ qua Zalo"
        >
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
            <MessageCircle
              className="w-4 h-4"
              aria-hidden="true"
            />
          </div>

          <span className="text-[11px] font-extrabold uppercase tracking-wide text-slate-700 group-hover:text-blue-600">
            Zalo
          </span>
        </a>

        {/* ================================
            ĐẶT LỊCH
        ================================= */}
        <Link
          to="/dat-lich"
          className="
            flex
            flex-col
            items-center
            justify-center
            gap-1
            min-h-[60px]
            py-2
            bg-gradient-to-r
            from-red-600
            to-orange-500
            text-white
            transition-all
            duration-200
            active:scale-95
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-orange-400
            focus-visible:ring-inset
            shadow-inner
          "
          aria-label="Đặt lịch sửa chữa"
        >
          <CalendarCheck
            className="w-5 h-5 text-white"
            aria-hidden="true"
          />

          <span className="text-[11px] font-extrabold uppercase tracking-wide text-white">
            Đặt lịch
          </span>
        </Link>

      </div>
    </nav>
  )
}