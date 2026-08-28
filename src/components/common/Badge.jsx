const VARIANT_CLASSES = {
  primary: 'badge-primary',
  outline: 'badge-outline',
  neutral: 'badge-neutral',
}

/**
 * Badge dùng cho nhãn ngắn: "24/7", "Chính hãng", "Bảo hành 24 tháng"...
 * variant: 'primary' (mặc định) | 'outline' | 'neutral'
 */
export default function Badge({ children, variant = 'primary', className = '' }) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
  return <span className={`${variantClass} ${className}`.trim()}>{children}</span>
}