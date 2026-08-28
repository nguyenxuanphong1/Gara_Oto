import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

/**
 * Breadcrumb dùng chung cho các trang con.
 * items: [{ label, path? }] — mục cuối không có `path` sẽ hiển thị là trang hiện tại.
 * Trang chủ luôn tự động là mục đầu tiên.
 */
export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="container-custom py-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        <li className="flex items-center gap-1.5">
          <Link
            to="/"
            className="inline-flex items-center gap-1 hover:text-primary transition-colors"
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            Trang chủ
          </Link>
        </li>

        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {item.path ? (
              <Link to={item.path} className="hover:text-primary transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-white font-medium" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}