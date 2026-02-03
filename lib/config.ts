/**
 * Site Configuration
 * Centralized configuration for URLs, SEO, and site-wide settings
 */

export const siteConfig = {
  // Base URL for the production site
  url: 'https://laptop.laptopfinderai.com',

  // Site metadata
  name: 'LaptopFinder AI',
  description: 'Discover the best laptops powered by AI recommendations. Expert guides for students, gamers, professionals, and more.',

  // Social
  twitter: '@laptopfinderai',

  // SEO
  keywords: [
    'laptop finder',
    'best laptops',
    'laptop recommendations',
    'AI laptop search',
    'student laptops',
    'gaming laptops',
    'laptop buying guide'
  ],
} as const

export default siteConfig
