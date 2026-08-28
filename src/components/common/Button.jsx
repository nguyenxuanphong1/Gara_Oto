import { Link } from 'react-router-dom'

const VARIANT_CLASSES = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  outline: 'btn-outline',
}

/**
 * Button dùng chung cho toàn site.
 * - Truyền `to` để render Link (điều hướng nội bộ, vd: /dat-lich)
 * - Truyền `href` để render thẻ <a> (vd: tel:, zalo, external link)
 * - Mặc định render <button>
 */
export default function Button({
  children,
  variant = 'primary',
  to,
  href,
  type = 'button',
  fullWidth = false,
  disabled = false,
  className = '',
  ...rest
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
  const classes = [variantClass, fullWidth ? 'w-full' : '', className]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...rest}>
      {children}
    </button>
  )
}