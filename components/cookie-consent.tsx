'use client'

import { useState, useEffect } from 'react'
import { Cookie, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const consentGiven = localStorage.getItem('cookieConsentGiven')
    if (!consentGiven) {
      // Show banner after a short delay
      const timer = setTimeout(() => setIsVisible(true), 1000)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true,
    }
    localStorage.setItem('cookiePreferences', JSON.stringify(allAccepted))
    localStorage.setItem('cookieConsentGiven', 'true')
    setIsVisible(false)
  }

  const handleRejectAll = () => {
    const onlyNecessary = {
      necessary: true,
      analytics: false,
      marketing: false,
    }
    localStorage.setItem('cookiePreferences', JSON.stringify(onlyNecessary))
    localStorage.setItem('cookieConsentGiven', 'true')
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6 animate-in slide-in-from-bottom duration-500">
      <div className="container mx-auto max-w-6xl">
        <div className="relative bg-card border-2 border-border rounded-xl shadow-2xl p-6 sm:p-8">
          {/* Close Button */}
          <button
            onClick={() => setIsVisible(false)}
            className="absolute top-4 right-4 p-1 rounded-md hover:bg-muted transition-colors"
            aria-label="Close cookie banner"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>

          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
            {/* Icon and Content */}
            <div className="flex-1">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 p-3 rounded-lg bg-accent/10">
                  <Cookie className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2 text-foreground">
                    We Value Your Privacy
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. 
                    By clicking "Accept All", you consent to our use of cookies.{' '}
                    <Link href="/cookie-settings" className="text-accent hover:underline font-medium">
                      Customize your preferences
                    </Link>
                    {' '}or read our{' '}
                    <Link href="/privacy" className="text-accent hover:underline font-medium">
                      Privacy Policy
                    </Link>.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto lg:flex-shrink-0">
              <Button
                onClick={handleRejectAll}
                variant="outline"
                className="w-full sm:w-auto min-w-[120px] bg-transparent"
              >
                Reject All
              </Button>
              <Link href="/cookie-settings" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  className="w-full min-w-[120px] bg-transparent"
                >
                  Customize
                </Button>
              </Link>
              <Button
                onClick={handleAcceptAll}
                className="w-full sm:w-auto min-w-[120px] bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                Accept All
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
