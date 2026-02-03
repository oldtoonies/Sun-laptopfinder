import type { Metadata } from 'next'
import { LaptopsForBusinessContent } from './laptops-for-business-content'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Best Business Laptop 2026 – Work & Enterprise Recommendations',
  description:
    'Find the best laptop for business, remote work, and enterprise use. Compare work laptops, business notebook laptops, and top models like ThinkPad X1 Carbon, Dell Latitude, HP EliteBook, and Surface.',
  keywords: [
    'best business laptop',
    'best laptop for business',
    'laptop for business',
    'good business laptop',
    'top rated laptops for business',
    'best work laptop',
    'work laptop',
    'laptop for remote work',
    'enterprise laptops',
    'corporate laptops',
    'business notebook laptop',
    'ThinkPad X1 Carbon',
    'Dell Latitude',
    'HP EliteBook',
    'Surface Laptop',
  ],
  openGraph: {
    title: 'Best Business Laptop 2026 – Work & Enterprise Recommendations',
    description: 'Expert recommendations for business laptops - find the perfect device for your work needs.',
    type: 'article',
  },
  alternates: {
    canonical: `${siteConfig.url}/laptops-for-business`,
  },
}

export default function LaptopsForBusinessPage() {
  return <LaptopsForBusinessContent />
}
