'use client'

import { useState, useEffect } from 'react'
import { AppHeader } from '@/components/app-header'
import { AppFooter } from '@/components/app-footer'
import { Cookie, CheckCircle2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'

export default function CookieSettingsPage() {
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
  })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    // Load saved preferences
    const savedPrefs = localStorage.getItem('cookiePreferences')
    if (savedPrefs) {
      setPreferences(JSON.parse(savedPrefs))
    }
  }, [])

  const handleSave = () => {
    localStorage.setItem('cookiePreferences', JSON.stringify(preferences))
    localStorage.setItem('cookieConsentGiven', 'true')
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true,
    }
    setPreferences(allAccepted)
    localStorage.setItem('cookiePreferences', JSON.stringify(allAccepted))
    localStorage.setItem('cookieConsentGiven', 'true')
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleRejectAll = () => {
    const onlyNecessary = {
      necessary: true,
      analytics: false,
      marketing: false,
    }
    setPreferences(onlyNecessary)
    localStorage.setItem('cookiePreferences', JSON.stringify(onlyNecessary))
    localStorage.setItem('cookieConsentGiven', 'true')
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AppHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-16 md:py-20 bg-gradient-to-b from-primary/5 via-background to-background overflow-hidden">
          <div className="container mx-auto px-4 max-w-4xl relative z-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-6">
                <Cookie className="h-8 w-8 text-accent" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Cookie Settings</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Manage your cookie preferences and control how we use cookies on our website
              </p>
            </div>
          </div>
        </section>

        {/* Cookie Settings */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            {saved && (
              <div className="mb-6 p-4 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                <p className="text-green-800 dark:text-green-200 font-medium">
                  Your cookie preferences have been saved!
                </p>
              </div>
            )}

            <div className="space-y-6">
              {/* Necessary Cookies */}
              <Card className="border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">Necessary Cookies</CardTitle>
                      <CardDescription>
                        Essential cookies required for the website to function properly. These cannot be disabled.
                      </CardDescription>
                    </div>
                    <Switch
                      checked={preferences.necessary}
                      disabled
                      className="ml-4"
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    These cookies are essential for you to browse the website and use its features, such as accessing secure areas of the site. These cookies don't gather information about you that could be used for marketing or remembering where you've been on the internet.
                  </p>
                </CardContent>
              </Card>

              {/* Analytics Cookies */}
              <Card className="border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">Analytics Cookies</CardTitle>
                      <CardDescription>
                        Help us understand how visitors interact with our website
                      </CardDescription>
                    </div>
                    <Switch
                      checked={preferences.analytics}
                      onCheckedChange={(checked) =>
                        setPreferences({ ...preferences, analytics: checked })
                      }
                      className="ml-4"
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Analytics cookies help us improve our website by collecting and reporting information on how you use it. These cookies collect information in an anonymous form, including the number of visitors to the site, where visitors have come from, and the pages they visited.
                  </p>
                </CardContent>
              </Card>

              {/* Marketing Cookies */}
              <Card className="border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">Marketing Cookies</CardTitle>
                      <CardDescription>
                        Used to track visitors across websites for advertising purposes
                      </CardDescription>
                    </div>
                    <Switch
                      checked={preferences.marketing}
                      onCheckedChange={(checked) =>
                        setPreferences({ ...preferences, marketing: checked })
                      }
                      className="ml-4"
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Marketing cookies are used to track visitors across websites. The intention is to display ads that are relevant and engaging for the individual user. These cookies help us and our advertising partners show you more relevant advertisements.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleRejectAll}
                variant="outline"
                size="lg"
                className="min-w-[160px] bg-transparent"
              >
                Reject All
              </Button>
              <Button
                onClick={handleSave}
                size="lg"
                className="min-w-[160px] bg-primary hover:bg-primary/90"
              >
                Save Preferences
              </Button>
              <Button
                onClick={handleAcceptAll}
                size="lg"
                className="min-w-[160px] bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                Accept All
              </Button>
            </div>

            {/* Additional Information */}
            <div className="mt-12 prose prose-lg max-w-none">
              <h2 className="text-2xl font-bold mb-4 text-foreground">What Are Cookies?</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide a better user experience.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">How We Use Cookies</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We use cookies to understand how you use our website, remember your preferences, and improve your experience. This includes cookies from third-party services like Amazon (for affiliate links) and analytics providers.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">Managing Cookies in Your Browser</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Most web browsers allow you to control cookies through their settings. However, if you limit the ability of websites to set cookies, you may affect your overall user experience. For more information about managing cookies in popular browsers, visit their support pages.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">More Information</h2>
              <p className="text-muted-foreground leading-relaxed">
                For more information about how we collect and use your data, please read our <a href="/privacy" className="text-accent hover:underline">Privacy Policy</a>.
              </p>
            </div>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  )
}
