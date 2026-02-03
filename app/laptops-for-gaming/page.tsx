import type { Metadata } from 'next'
import { LaptopsForGamingContent } from './laptops-for-gaming-content'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Best Gaming Laptop 2026 – AI Gaming Laptop Recommendations',
  description:
    'Find the best gaming laptop for your budget. Compare GPU tiers, displays, thermals, and top models like Nitro 5, Zephyrus G14, Legion, Omen, and Alienware.',
  keywords: [
    'gaming laptop',
    'laptop for gaming',
    'gaming computer laptop',
    'best gaming laptop',
    'good gaming laptops',
    'best gaming notebook',
    'gaming laptop deals',
    'hp omen',
    'msi laptop',
    'asus gaming laptop',
    'asus rog',
    'lenovo legion',
    'alienware laptop',
    'acer nitro 5',
    'asus rog zephyrus g14',
  ],
  openGraph: {
    title: 'Best Gaming Laptop 2026 – AI Gaming Laptop Recommendations',
    description:
      'Find the best gaming laptop for your budget. Compare GPU tiers, displays, thermals, and top models like Nitro 5, Zephyrus G14, Legion, Omen, and Alienware.',
    type: 'website',
    url: `${siteConfig.url}/laptops-for-gaming`,
  },
  alternates: {
    canonical: `${siteConfig.url}/laptops-for-gaming`,
  },
}

export default function LaptopsForGamingPage() {
  return <LaptopsForGamingContent />
}
