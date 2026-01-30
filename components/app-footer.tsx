import { Cookie } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function AppFooter() {
  const currentYear = new Date().getFullYear()

  const categories = [
    { name: 'Gaming Laptops', href: '/laptops-for-gaming' },
    { name: 'Student Laptops', href: '/laptops-for-students' },
    { name: 'Business Laptops', href: '/laptops-for-business' },
    { name: 'Budget Laptops', href: '/budget-laptops' },
  ]

  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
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

          {/* Cookie Settings */}
          <div className="mb-6">
            <Button variant="outline" size="sm" className="border-primary-foreground/20 hover:bg-primary-foreground/10 bg-transparent">
              <Cookie className="h-4 w-4 mr-2" />
              Cookie Settings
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
