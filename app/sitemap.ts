import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/config'
import { getLaptops } from '@/lib/api'

/**
 * Sitemap Generator
 *
 * Includes only SEO-relevant, indexable pages:
 * - Homepage and core category pages
 * - Product listing page (/laptops)
 * - Individual laptop detail pages (dynamically fetched)
 *
 * Excludes:
 * - Legal pages (/terms, /privacy, /affiliate)
 * - Utility pages (/contact, /cookie-settings)
 * - Pages with noindex directives
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url
  const currentDate = new Date()

  // Homepage - highest priority
  const homepage: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
  ]

  // Core category pages - high priority for search visibility
  const categoryPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/laptops-for-students`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/laptops-for-gaming`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/laptops-for-business`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/budget-laptops`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ]

  // Main product listing page
  const listingPage: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/laptops`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.8,
    },
  ]

  // Dynamic laptop detail pages - fetch from API
  let laptopPages: MetadataRoute.Sitemap = []
  try {
    // Fetch first batch of laptops (most recent/important)
    // For large catalogs, consider implementing sitemap index for scalability
    const response = await getLaptops({
      pageSize: 500, // Limit to 500 most recent laptops for sitemap
      sort: 'newest',
    })

    laptopPages = response.items.map((laptop) => ({
      url: `${baseUrl}/laptops/${laptop.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))
  } catch (error) {
    console.error('Failed to fetch laptops for sitemap:', error)
    // Continue without laptop pages if API fails
  }

  // Combine all SEO-relevant pages
  return [
    ...homepage,
    ...categoryPages,
    ...listingPage,
    ...laptopPages,
  ]
}
