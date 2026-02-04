import type { Metadata } from 'next'
import { LaptopsForProgrammingContent } from './laptops-for-programming-content'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Best Laptop for Programming 2026 – Coding & Developer Recommendations',
  description:
    'Find the best laptop for programming and software development. Compare top laptops for developers, notebooks for programming, and options like MacBook Air/Pro and ThinkPad for programmers.',
  keywords: [
    'best laptop for programming',
    'best laptop for coding and programming',
    'best laptop for coders',
    'laptop best for coding',
    'good laptops for programming',
    'great laptops for programming',
    'great programming laptops',
    'top laptops for developers',
    'best laptop for developers',
    'best laptop for software developer',
    'best laptop for software development',
    'best laptop software development',
    'laptop for software development',
    'laptop for programmer',
    'notebook for programming',
    'laptop for computer programming',
    'computer programming laptops',
    'good laptops for computer programming',
    'best laptop for computer programming',
    'programming on laptop',
    'macbook pro for programming',
    'macbook air for programming',
    'thinkpad for programmers',
  ],
  openGraph: {
    title: 'Best Laptop for Programming 2026 – Coding & Developer Recommendations',
    description:
      'Find the best laptop for programming and software development. Compare top laptops for developers and notebooks for programming.',
    type: 'article',
  },
  alternates: {
    canonical: `${siteConfig.url}/laptops-for-programming`,
  },
}

export default function LaptopsForProgrammingPage() {
  return <LaptopsForProgrammingContent />
}
