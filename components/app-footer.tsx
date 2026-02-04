import { Cookie, Sparkles, Laptop } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/lib/config'

export function AppFooter() {
  const currentYear = new Date().getFullYear()

  const categories = [
    { name: 'Gaming Laptops', href: '/laptops-for-gaming' },
    { name: 'Student Laptops', href: '/laptops-for-students' },
    { name: 'Business Laptops', href: '/laptops-for-business' },
    { name: 'Programming Laptops', href: '/laptops-for-programming' },
    { name: 'Budget Laptops', href: '/budget-laptops' },
  ]

  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* AI Finder CTA */}
          <div className="mb-10 pb-8 border-b border-primary-foreground/20">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Laptop className="h-6 w-6 text-accent" />
              <h3 className="text-xl font-bold">Find Your Perfect Laptop</h3>
            </div>
            <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
              Use our AI-powered search to discover the best laptop tailored to your specific needs, budget, and preferences.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg hover:shadow-[var(--shadow-glow)] transition-all"
            >
              <a href={siteConfig.url} target="_blank" rel="noopener noreferrer">
                <Sparkles className="h-5 w-5 mr-2" />
                Find Laptop with AI
              </a>
            </Button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-6 mb-8">
            {categories.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium hover:text-accent transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Legal Links */}
          <nav className="flex flex-wrap justify-center gap-4 mb-6 text-sm">
            <Link
              href="/terms"
              className="text-primary-foreground/70 hover:text-accent transition-colors"
            >
              Terms of Service
            </Link>
            <span className="text-primary-foreground/30">•</span>
            <Link
              href="/privacy"
              className="text-primary-foreground/70 hover:text-accent transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-primary-foreground/30">•</span>
            <Link
              href="/affiliate"
              className="text-primary-foreground/70 hover:text-accent transition-colors"
            >
              Affiliate Disclosure
            </Link>
            <span className="text-primary-foreground/30">•</span>
            <Link
              href="/contact"
              className="text-primary-foreground/70 hover:text-accent transition-colors"
            >
              Contact Us
            </Link>
          </nav>

          {/* Cookie Settings */}
          <div className="mb-6">
            <Button asChild variant="outline" size="sm" className="border-primary-foreground/20 hover:bg-primary-foreground/10 bg-transparent">
              <Link href="/cookie-settings">
                <Cookie className="h-4 w-4 mr-2" />
                Cookie Settings
              </Link>
            </Button>
          </div>

          {/* Copyright */}
          <p className="text-sm text-primary-foreground/70">
            © {currentYear} LaptopFinder AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
