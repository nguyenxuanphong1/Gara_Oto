import { SearchX } from 'lucide-react'
import Button from './Button.jsx'

/**
 * Trạng thái rỗng dùng chung — vd: không tìm thấy dịch vụ/bài viết theo slug.
 */
export default function EmptyState({ title, description, actionLabel, actionTo }) {
  return (
    <div className="container-custom py-16 lg:py-24 text-center flex flex-col items-center">
      <span className="flex items-center justify-center w-16 h-16 rounded-md bg-dark-surface border border-dark-border mb-4">
        <SearchX className="w-8 h-8 text-muted" aria-hidden="true" />
      </span>
      <h2 className="heading-2">{title}</h2>
      {description && <p className="body-text mt-3 max-w-md">{description}</p>}
      {actionLabel && actionTo && (
        <Button to={actionTo} variant="primary" className="mt-6">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}