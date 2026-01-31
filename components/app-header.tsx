'use client'

import { Laptop, Menu, X, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'

export function AppHeader() {
  const [isOpen, setIsOpen] = useState(false)

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'All Laptops', href: '/laptops' },
    { name: 'For Students', href: '/laptops-for-students' },
    { name: 'For Gaming', href: '/laptops-for-gaming' },
    { name: 'For Business', href: '/laptops-for-business' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 sm:h-16 items-center justify-between px-4 gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg hover:opacity-80 transition-opacity flex-shrink-0">
          <Laptop className="h-6 w-6 text-accent" />
          <span className="text-foreground hidden sm:inline">LaptopFinder AI</span>
          <span className="text-foreground sm:hidden">LFAI</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-accent transition-colors whitespace-nowrap"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* AI Finder Button - Desktop */}
        <Button 
          asChild 
          size="sm"
          className="hidden md:flex bg-accent hover:bg-accent/90 text-accent-foreground shadow-md hover:shadow-[var(--shadow-glow)] transition-all"
        >
          <a href="https://laptopfinderai.com" target="_blank" rel="noopener noreferrer">
            <Sparkles className="h-4 w-4 mr-2" />
            Find with AI
          </a>
        </Button>

        {/* AI Finder Button - Mobile Icon */}
        <Button 
          asChild 
          size="icon"
          className="md:hidden bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          <a href="https://laptopfinderai.com" target="_blank" rel="noopener noreferrer">
            <Sparkles className="h-5 w-5" />
          </a>
        </Button>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon">
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-64">
            <nav className="flex flex-col gap-4 mt-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-medium text-foreground hover:text-accent transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-border">
                <Button 
                  asChild 
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  <a href="https://laptopfinderai.com" target="_blank" rel="noopener noreferrer">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Find Laptop with AI
                  </a>
                </Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
