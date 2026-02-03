import type { Metadata } from 'next'
import { AppHeader } from '@/components/app-header'
import { AppFooter } from '@/components/app-footer'
import { DollarSign } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Affiliate Disclosure | LaptopFinder AI',
  description: 'Affiliate Disclosure for LaptopFinder AI - Learn about our affiliate relationships and how we earn commissions.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function AffiliatePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AppHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-16 md:py-20 bg-gradient-to-b from-primary/5 via-background to-background overflow-hidden">
          <div className="container mx-auto px-4 max-w-4xl relative z-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-6">
                <DollarSign className="h-8 w-8 text-accent" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Affiliate Disclosure</h1>
              <p className="text-lg text-muted-foreground">
                Transparency about our affiliate relationships
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Our Commitment to Transparency</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                At LaptopFinder AI, we believe in complete transparency with our users. This page explains our affiliate relationships and how we earn revenue to maintain and improve our service.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">What Are Affiliate Links?</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                Affiliate links are special tracking links that allow us to earn a small commission when you make a purchase through them. When you click on a product link on our website and make a purchase, the retailer pays us a percentage of the sale. This comes at no additional cost to you—the price you pay is exactly the same whether you use our link or go directly to the retailer.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">Amazon Associates Program</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                LaptopFinder AI is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. This means that when you click on Amazon links on our site and make a purchase, we may receive a commission from Amazon.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">Our Editorial Independence</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                While we participate in affiliate programs, our product recommendations are based on thorough research, expert analysis, and genuine value to our users. We do not let affiliate relationships influence our editorial content. Our goal is to provide honest, helpful recommendations that serve your needs, not to maximize commission revenue.
              </p>

              <h3 className="text-xl font-semibold mb-3 text-foreground">Our Review Process</h3>
              <ul className="list-disc pl-6 mb-6 text-muted-foreground space-y-2">
                <li>We research specifications, performance benchmarks, and user reviews</li>
                <li>We compare laptops across multiple criteria relevant to specific use cases</li>
                <li>We prioritize user value over commission rates</li>
                <li>We update our recommendations regularly to reflect new products and price changes</li>
                <li>We disclose when a link is an affiliate link</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4 text-foreground">How We Use Affiliate Revenue</h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                The commissions we earn from affiliate links help us:
              </p>
              <ul className="list-disc pl-6 mb-6 text-muted-foreground space-y-2">
                <li>Maintain and improve our website infrastructure</li>
                <li>Research and test new laptop models</li>
                <li>Keep our content free for all users</li>
                <li>Expand our coverage to more laptop categories</li>
                <li>Provide better tools and features for laptop comparison</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4 text-foreground">Your Choice Matters</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                Using our affiliate links is entirely optional. You're free to search for products independently. However, if you find our recommendations helpful and want to support our work, using our links is a great way to do so at no extra cost to you.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">Price Accuracy</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                While we strive to keep our pricing information accurate and up-to-date, prices can change rapidly. The price you see on the retailer's website when you click through is the final price. We recommend always checking the current price before making a purchase.
              </p>

              <h2 className="text-2xl font-bold mb-4 text-foreground">Questions or Concerns?</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                If you have any questions about our affiliate relationships or how we make recommendations, please don't hesitate to <a href="/contact" className="text-accent hover:underline">contact us</a>. We're committed to maintaining your trust and providing value to our community.
              </p>

              <div className="p-6 bg-muted/50 rounded-lg border border-border mt-8">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Full Disclosure:</strong> Some links on LaptopFinder AI are affiliate links, which means we may earn a commission if you click through and make a purchase. This helps support our work at no additional cost to you. We only recommend products we believe will provide value to our users.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  )
}
