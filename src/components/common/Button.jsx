import { Link } from 'react-router-dom'

// Cấu hình variants chuẩn phong cách Light Luxury / Premium Clean
const VARIANT_CLASSES = {
  primary:
    'bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white border border-transparent shadow-md shadow-red-500/20 hover:shadow-lg hover:shadow-red-500/35 hover:scale-[1.02] active:scale-[0.98]',
  
  secondary:
    'bg-white text-slate-800 border border-slate-200/90 shadow-sm hover:border-red-300 hover:text-red-600 hover:bg-slate-50/80 hover:scale-[1.02] active:scale-[0.98]',
  
  outline:
    'bg-transparent text-slate-800 border border-slate-300 hover:border-red-500 hover:text-red-600 hover:bg-red-50/40 active:scale-[0.98]',
  
  ghost:
    'bg-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:scale-[0.98]',
}

// Cấu hình kích thước linh hoạt
const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-xs min-h-[38px] rounded-xl gap-1.5',
  md: 'px-6 py-3 text-sm min-h-[48px] rounded-2xl gap-2',
  lg: 'px-8 py-4 text-base min-h-[54px] rounded-2xl gap-2.5 font-bold',
}

/**
 * Button dùng chung cho toàn dự án (Light Luxury Style)
 * - `to`: Điều hướng nội bộ React Router (vd: /dat-lich)
 * - `href`: Liên kết ngoài hoặc action tel:, zalo:
 * - `variant`: primary | secondary | outline | ghost
 * - `size`: sm | md | lg
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  fullWidth = false,
  disabled = false,
  className = '',
  ...rest
}) {
  const baseClasses =
    'relative inline-flex items-center justify-center font-body font-semibold uppercase tracking-wide transition-all duration-200 ease-out select-none disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2'

  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md

  const classes = [
    baseClasses,
    variantClass,
    sizeClass,
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  // Render React Router Link
  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }

  // Render thẻ <a> truyền thống
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  // Render <button> gốc
  return (
    <button type={type} disabled={disabled} className={classes} {...rest}>
      {children}
    </button>
  )
}