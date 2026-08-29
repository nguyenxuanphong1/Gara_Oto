import { Helmet } from 'react-helmet-async'
import { BUSINESS } from '../data/business.js'

/**
 * Component SEO dùng chung: title, meta description, canonical, Open Graph, JSON-LD.
 * - title: tiêu đề ngắn, sẽ tự động nối " | Gara Ô Tô Minh Trí"
 * - rawTitle: dùng khi đã có tiêu đề SEO hoàn chỉnh sẵn (vd service.seoTitle), bỏ qua auto-nối
 * - jsonLd: 1 object hoặc mảng object schema.org, sẽ được inject dạng <script type="application/ld+json">
 * - noIndex: true để chặn index (dùng cho trang not-found)
 */
export default function SEO({ title, rawTitle, description, canonicalPath, jsonLd, noIndex = false }) {
  const fullTitle = rawTitle || (title ? `${title} | ${BUSINESS.name}` : BUSINESS.name)
  const canonicalUrl = canonicalPath ? `${BUSINESS.siteUrl}${canonicalPath}` : undefined
  const schemas = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : []

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:site_name" content={BUSINESS.name} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}

      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  )
}