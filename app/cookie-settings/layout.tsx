import React from "react"
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cookie Settings | LaptopFinder AI',
  description: 'Manage your cookie preferences for LaptopFinder AI - Control how we use cookies on our website.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function CookieSettingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
