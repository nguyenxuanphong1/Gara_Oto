import { Link } from 'react-router-dom'
import {
  Phone,
  MessageCircle,
  CalendarCheck,
} from 'lucide-react'

const PHONE_DISPLAY = '0987.654.321'
const PHONE_HREF = 'tel:0987654321'

// TODO: Thay bằng link Zalo thật của Gara
const ZALO_HREF = '[ZALO_URL]'

/**
 * Thanh CTA cố định ở đáy màn hình.
 *
 * Chỉ hiển thị trên mobile (< lg).
 *
 * 3 hành động chính:
 * - Gọi ngay
 * - Zalo
 * - Đặt lịch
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
        bg-dark-surface
        border-t
        border-dark-border
        pb-[env(safe-area-inset-bottom)]
      "
    >
      <div className="grid grid-cols-3 divide-x divide-dark-border">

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
            min-h-[64px]
            py-2
            text-white
            transition-colors
            hover:bg-dark
            active:bg-dark
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-primary
            focus-visible:ring-inset
          "
          aria-label={`Gọi ngay số ${PHONE_DISPLAY}`}
        >
          <Phone
            className="w-5 h-5 text-primary"
            aria-hidden="true"
          />

          <span className="text-xs font-semibold uppercase tracking-wide">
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
            min-h-[64px]
            py-2
            text-white
            transition-colors
            hover:bg-dark
            active:bg-dark
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-primary
            focus-visible:ring-inset
          "
          aria-label="Liên hệ qua Zalo"
        >
          <MessageCircle
            className="w-5 h-5 text-primary"
            aria-hidden="true"
          />

          <span className="text-xs font-semibold uppercase tracking-wide">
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
            min-h-[64px]
            py-2
            bg-primary
            text-white
            transition-colors
            hover:bg-primary-dark
            active:bg-primary-dark
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-white
            focus-visible:ring-inset
          "
          aria-label="Đặt lịch sửa chữa"
        >
          <CalendarCheck
            className="w-5 h-5"
            aria-hidden="true"
          />

          <span className="text-xs font-semibold uppercase tracking-wide">
            Đặt lịch
          </span>
        </Link>

      </div>
    </nav>
  )
}

