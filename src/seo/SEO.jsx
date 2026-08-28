import { Helmet } from 'react-helmet-async'

const SITE_NAME = 'Gara Ô Tô Minh Trí'
const DOMAIN_URL = '[DOMAIN_URL]' // TODO: thay bằng tên miền thật khi có, chưa được cung cấp nên không tự bịa

/**
 * Component SEO dùng chung: title, meta description, canonical, Open Graph cơ bản.
 * JSON-LD / Schema sẽ được bổ sung ở Phase SEO riêng (schema.js).
 */
export default function SEO({ title, description, canonicalPath }) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  const canonicalUrl = canonicalPath ? `${DOMAIN_URL}${canonicalPath}` : undefined

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
    </Helmet>
  )
}