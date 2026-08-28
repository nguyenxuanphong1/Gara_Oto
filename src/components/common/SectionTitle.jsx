/**
 * Tiêu đề section dùng chung (eyebrow + heading + subtitle).
 * align: 'left' (mặc định) | 'center'
 */
export default function SectionTitle({ eyebrow, title, subtitle, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`max-w-2xl mb-8 md:mb-12 ${alignClass}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="heading-2 mt-2">{title}</h2>
      {subtitle && <p className="body-text mt-3">{subtitle}</p>}
    </div>
  )
}