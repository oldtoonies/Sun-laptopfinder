import Script from 'next/script'

interface StructuredDataProps {
  type: 'article' | 'website' | 'breadcrumb'
  data: Record<string, unknown>
}

export function StructuredData({ type, data }: StructuredDataProps) {
  const getSchema = () => {
    const baseSchema = {
      '@context': 'https://schema.org',
    }

    switch (type) {
      case 'article':
        return {
          ...baseSchema,
          '@type': 'Article',
          ...data,
        }
      case 'website':
        return {
          ...baseSchema,
          '@type': 'WebSite',
          ...data,
        }
      case 'breadcrumb':
        return {
          ...baseSchema,
          '@type': 'BreadcrumbList',
          ...data,
        }
      default:
        return baseSchema
    }
  }

  return (
    <Script
      id={`structured-data-${type}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(getSchema()),
      }}
    />
  )
}
