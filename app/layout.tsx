import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CookieConsent } from '@/components/cookie-consent'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'LaptopFinder AI - Find Your Perfect Laptop',
  description: 'Discover the best laptops powered by AI recommendations. Expert guides for students, gamers, professionals, and more.',
  keywords: ['laptop finder', 'best laptops', 'laptop recommendations', 'AI laptop search', 'student laptops', 'gaming laptops', 'laptop buying guide'],
  authors: [{ name: 'LaptopFinder AI' }],
  creator: 'LaptopFinder AI',
  publisher: 'LaptopFinder AI',
  metadataBase: new URL('https://laptopfinderai.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'LaptopFinder AI - Find Your Perfect Laptop',
    description: 'Discover the best laptops powered by AI recommendations',
    url: 'https://laptopfinderai.com',
    siteName: 'LaptopFinder AI',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LaptopFinder AI - Find Your Perfect Laptop',
    description: 'Discover the best laptops powered by AI recommendations',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'manifest',
        url: '/site.webmanifest',
      },
    ],
  },
  manifest: '/site.webmanifest',
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  )
}
