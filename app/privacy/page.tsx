import type { Metadata } from 'next'
import { AppHeader } from '@/components/app-header'
import { AppFooter } from '@/components/app-footer'
import { Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Privacy Policy | LaptopFinder AI',
  description: 'Privacy Policy for LaptopFinder AI - Learn how we collect, use, and protect your personal information.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AppHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-16 md:py-20 bg-gradient-to-b from-primary/5 via-background to-background overflow-hidden">
          <div className="container mx-auto px-4 max-w-4xl relative z-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-6">
                <Shield className="h-8 w-8 text-accent" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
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
              <h2 className="text-2xl font-bold mb-4 text-foreground">1. Introduction</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                LaptopFinder AI ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">2. Information We Collect</h2>
              <h3 className="text-xl font-semibold mb-3 text-foreground">2.1 Personal Data</h3>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                We may collect personally identifiable information such as:
              </p>
              <ul className="list-disc pl-6 mb-6 text-muted-foreground space-y-2">
                <li>Email address (if you contact us)</li>
                <li>Name (if provided in contact forms)</li>
                <li>Any other information you voluntarily provide</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3 text-foreground">2.2 Usage Data</h3>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                We automatically collect certain information when you visit our website:
              </p>
              <ul className="list-disc pl-6 mb-6 text-muted-foreground space-y-2">
                <li>IP address</li>
                <li>Browser type and version</li>
                <li>Pages visited and time spent on pages</li>
                <li>Referring website addresses</li>
                <li>Device information</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4 text-foreground">3. How We Use Your Information</h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 mb-6 text-muted-foreground space-y-2">
                <li>Provide, operate, and maintain our website</li>
                <li>Improve, personalize, and expand our website</li>
                <li>Understand and analyze how you use our website</li>
                <li>Develop new products, services, features, and functionality</li>
                <li>Respond to your comments and questions</li>
                <li>Send you marketing and promotional communications (with your consent)</li>
                <li>Find and prevent fraud</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4 text-foreground">4. Cookies and Tracking Technologies</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                We use cookies and similar tracking technologies to track activity on our website and store certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our website. You can manage your cookie preferences through our Cookie Settings.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">5. Third-Party Services</h2>
              <h3 className="text-xl font-semibold mb-3 text-foreground">5.1 Amazon Associates</h3>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                We participate in the Amazon Services LLC Associates Program. When you click on Amazon links, Amazon may collect information about your visit. Please refer to Amazon's Privacy Policy for more information.
              </p>

              <h3 className="text-xl font-semibold mb-3 text-foreground">5.2 Analytics</h3>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                We may use third-party analytics services to monitor and analyze website traffic. These services may use cookies and similar technologies to collect and analyze information about use of the Services.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">6. Data Retention</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                We will retain your personal information only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use your information to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our policies.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">7. Your Data Protection Rights (GDPR)</h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                If you are a resident of the European Economic Area (EEA), you have certain data protection rights:
              </p>
              <ul className="list-disc pl-6 mb-6 text-muted-foreground space-y-2">
                <li>The right to access, update or delete your information</li>
                <li>The right of rectification</li>
                <li>The right to object</li>
                <li>The right of restriction</li>
                <li>The right to data portability</li>
                <li>The right to withdraw consent</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4 text-foreground">8. California Privacy Rights (CCPA)</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                If you are a California resident, you have specific rights regarding your personal information under the California Consumer Privacy Act (CCPA), including the right to know what personal information we collect, the right to delete personal information, and the right to opt-out of the sale of personal information.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">9. Children's Privacy</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from children under 13. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">10. Changes to This Privacy Policy</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">11. Contact Us</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us through our <a href="/contact" className="text-accent hover:underline">Contact page</a>.
              </p>
            </div>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  )
}
