import type { Metadata } from 'next'
import { AppHeader } from '@/components/app-header'
import { AppFooter } from '@/components/app-footer'
import { Mail, MessageSquare, HelpCircle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Contact Us | LaptopFinder AI',
  description: 'Get in touch with LaptopFinder AI - We\'re here to help with your laptop search questions.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AppHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-16 md:py-20 bg-gradient-to-b from-primary/5 via-background to-background overflow-hidden">
          <div className="container mx-auto px-4 max-w-4xl relative z-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-6">
                <Mail className="h-8 w-8 text-accent" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Have questions about finding the perfect laptop? We're here to help!
              </p>
            </div>
          </div>
        </section>

        {/* Contact Options */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="border-border hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-accent/10">
                      <MessageSquare className="h-5 w-5 text-accent" />
                    </div>
                    <CardTitle>General Inquiries</CardTitle>
                  </div>
                  <CardDescription>
                    Questions about our service, recommendations, or partnerships
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    For general questions, feedback, or partnership opportunities, please use our main website's contact form:
                  </p>
                  <a 
                    href="{siteConfig.url}/contact" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-accent hover:underline font-medium"
                  >
                    Visit LaptopFinder AI Contact
                    <Mail className="h-4 w-4 ml-2" />
                  </a>
                </CardContent>
              </Card>

              <Card className="border-border hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-accent/10">
                      <HelpCircle className="h-5 w-5 text-accent" />
                    </div>
                    <CardTitle>Support & Help</CardTitle>
                  </div>
                  <CardDescription>
                    Need help navigating our site or using our AI search?
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    For technical support or help using our laptop finder tool, visit our main website where our AI assistant can help you immediately:
                  </p>
                  <a 
                    href="{siteConfig.url}" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-accent hover:underline font-medium"
                  >
                    Get Help Now
                    <MessageSquare className="h-4 w-4 ml-2" />
                  </a>
                </CardContent>
              </Card>
            </div>

            {/* FAQ Section */}
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-bold mb-6 text-foreground">Frequently Asked Questions</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">How do I find the best laptop for my needs?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Visit our main website at <a href="{siteConfig.url}" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">laptopfinderai.com</a> and use our AI-powered search tool. Simply describe what you need the laptop for, and our AI will recommend the best options for your specific requirements and budget.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">Are your recommendations unbiased?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Yes! While we earn commissions through affiliate links, our recommendations are based on thorough research, specifications, performance benchmarks, and user reviews. We prioritize your needs over commission rates. Read our <a href="/affiliate" className="text-accent hover:underline">Affiliate Disclosure</a> for full transparency.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">Do I pay more when using your affiliate links?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    No! The price is exactly the same whether you use our links or go directly to the retailer. We earn a small commission from the retailer, but it doesn't affect your price at all.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">How often do you update your recommendations?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We continuously monitor new laptop releases, price changes, and user feedback to keep our recommendations current. Our pages are updated regularly to reflect the latest models and best deals.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">Can you help me compare specific laptop models?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Absolutely! Visit <a href="{siteConfig.url}" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">laptopfinderai.com</a> and use our AI chat to compare specific models. Our AI can provide detailed comparisons based on specs, performance, price, and your specific use case.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">How can I report an error or outdated information?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We appreciate your help in keeping our information accurate! Please use the contact form on our main website to report any errors, outdated prices, or incorrect specifications.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="mt-12 p-8 bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl border border-border text-center">
              <h3 className="text-2xl font-bold mb-4 text-foreground">Ready to Find Your Perfect Laptop?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Use our AI-powered search to get personalized laptop recommendations tailored to your specific needs and budget.
              </p>
              <a 
                href="{siteConfig.url}" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-lg shadow-md hover:shadow-[var(--shadow-glow)] transition-all"
              >
                Start Your Search
                <MessageSquare className="h-5 w-5 ml-2" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  )
}
