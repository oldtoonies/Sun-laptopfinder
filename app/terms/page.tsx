import type { Metadata } from 'next'
import { AppHeader } from '@/components/app-header'
import { AppFooter } from '@/components/app-footer'
import { FileText } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Terms of Service | LaptopFinder AI',
  description: 'Terms of Service for LaptopFinder AI - Read our terms and conditions for using our laptop recommendation service.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AppHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-16 md:py-20 bg-gradient-to-b from-primary/5 via-background to-background overflow-hidden">
          <div className="container mx-auto px-4 max-w-4xl relative z-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-6">
                <FileText className="h-8 w-8 text-accent" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
              <p className="text-lg text-muted-foreground">
                Last updated: February 1, 2026
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-bold mb-4 text-foreground">1. Acceptance of Terms</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                By accessing and using LaptopFinder AI (the "Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">2. Use License</h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Permission is granted to temporarily use LaptopFinder AI for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc pl-6 mb-6 text-muted-foreground space-y-2">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or public display</li>
                <li>Attempt to reverse engineer any software contained on LaptopFinder AI</li>
                <li>Remove any copyright or proprietary notations from the materials</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4 text-foreground">3. Affiliate Disclosure</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                LaptopFinder AI participates in affiliate marketing programs, including the Amazon Services LLC Associates Program. This means we may earn a commission when you click on or make purchases via our affiliate links, at no additional cost to you. These commissions help us maintain and improve our service.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">4. Disclaimer</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                The materials on LaptopFinder AI are provided on an 'as is' basis. LaptopFinder AI makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">5. Product Information Accuracy</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                While we strive to provide accurate and up-to-date information about laptop specifications, prices, and availability, LaptopFinder AI does not warrant that product descriptions, pricing, or other content on the Service is accurate, complete, reliable, current, or error-free. Prices and availability are subject to change without notice.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">6. External Links</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                LaptopFinder AI has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by LaptopFinder AI of the site. Use of any such linked website is at the user's own risk.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">7. Modifications</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                LaptopFinder AI may revise these terms of service at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">8. Governing Law</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                These terms and conditions are governed by and construed in accordance with the laws and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">9. Contact Information</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                If you have any questions about these Terms, please contact us through our <a href="/contact" className="text-accent hover:underline">Contact page</a>.
              </p>
            </div>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  )
}
