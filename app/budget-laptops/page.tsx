import type { Metadata } from 'next'
import { BudgetLaptopsContent } from './budget-laptops-content'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Best Budget Laptop 2026 – Affordable & Bargain Laptop Picks',
  description:
    'Find the best budget laptop with AI-powered guidance. Compare good affordable laptops, cheap notebook laptop options, and learn how to spot the best bargain laptops—plus what to expect from cheap gaming laptops.',
  alternates: {
    canonical: `${siteConfig.url}/budget-laptops`,
  },
  openGraph: {
    title: 'Best Budget Laptop 2026 – Affordable & Bargain Laptop Picks',
    description:
      'Find the best budget laptop with AI-powered guidance. Compare good affordable laptops, cheap notebook laptop options, and learn how to spot the best bargain laptops.',
    url: `${siteConfig.url}/budget-laptops`,
    siteName: 'LaptopFinder AI',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Budget Laptop 2026 – Affordable & Bargain Laptop Picks',
    description:
      'Find the best budget laptop with AI-powered guidance. Compare good affordable laptops and bargain laptop picks.',
  },
}

export default function BudgetLaptopsPage() {
  return <BudgetLaptopsContent />
}
