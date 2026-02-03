import type { Metadata } from 'next'
import { LaptopsForStudentsContent } from './laptops-for-students-content'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Best Laptops for Students & College Students 2026 | LaptopFinder AI',
  description:
    'Discover the best laptops for students and college students. Expert recommendations for online classes, budget-friendly options, and top-rated notebooks perfect for academic success.',
  keywords: [
    'best laptop for students',
    'laptops for college',
    'best laptop for college students',
    'good laptops for students',
    'recommended laptops for students',
    'top rated laptops for students',
    'great laptops for students',
    'student laptops',
    'college laptops',
  ],
  openGraph: {
    title: 'Best Laptops for Students & College Students 2026',
    description: 'Expert recommendations for student laptops - find the perfect device for your academic needs.',
    type: 'article',
  },
  alternates: {
    canonical: `${siteConfig.url}/laptops-for-students`,
  },
}

export default function LaptopsForStudentsPage() {
  return <LaptopsForStudentsContent />
}
