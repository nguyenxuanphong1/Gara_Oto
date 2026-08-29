import { BUSINESS } from '../data/business.js'

/**
 * Service Schema (schema.org/Service) — dùng cho từng trang /dich-vu/:slug.
 * Chỉ dùng dữ liệu đã có (services.js + business.js), không bịa thêm trường nào.
 */
export function buildServiceSchema(service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.title,
    name: service.title,
    description: service.description,
    url: `${BUSINESS.siteUrl}/dich-vu/${service.slug}`,
    areaServed: BUSINESS.areaServed,
    provider: {
      '@type': 'AutoRepair',
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
      // TODO: chuyển sang PostalAddress structured khi có địa chỉ thật đầy đủ
      address: BUSINESS.address,
      url: BUSINESS.siteUrl,
    },
  }
}

/**
 * BreadcrumbList Schema — dùng chung cho mọi trang có breadcrumb.
 * items: [{ name, path }]
 */
export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${BUSINESS.siteUrl}${item.path}`,
    })),
  }
}