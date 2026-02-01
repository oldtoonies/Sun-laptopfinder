import { AppHeader } from '@/components/app-header'
import { AppFooter } from '@/components/app-footer'
import { Laptop, GraduationCap, Gamepad2, Briefcase, DollarSign, Sparkles, ArrowRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

const categories = [
  {
    icon: GraduationCap,
    title: 'Students & College',
    description: 'Find the perfect laptop for your academic journey with our expert recommendations',
    href: '/laptops-for-students',
    badge: 'Most Popular',
    color: 'text-accent',
  },
  {
    icon: Gamepad2,
    title: 'Gaming',
    description: 'High-performance gaming laptops for enthusiasts and competitive players',
    href: '/laptops-for-gaming',
    badge: 'New',
    color: 'text-accent',
  },
  {
    icon: Briefcase,
    title: 'Business & Professionals',
    description: 'Reliable, secure laptops built for productivity and enterprise use',
    href: '/laptops-for-business',
    badge: 'New',
    color: 'text-accent',
  },
  {
    icon: DollarSign,
    title: 'Budget & Affordable',
    description: 'Best budget laptops with great value—affordable picks that don\'t feel cheap',
    href: '/budget-laptops',
    badge: 'New',
    color: 'text-accent',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AppHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-background via-muted/30 to-background">
          {/* Animated blur circles */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse [animation-delay:1s]" />

          <div className="container mx-auto px-4 py-20 md:py-32 relative">
            <div className="max-w-4xl mx-auto text-center">
              <Badge variant="secondary" className="mb-6 rounded-full px-4 py-1.5 bg-accent/10 text-accent border-accent/20">
                <Sparkles className="h-3 w-3 mr-1.5 inline" />
                AI-Powered Recommendations
              </Badge>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
                Find Your Perfect{' '}
                <span className="text-accent">Laptop</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed text-pretty max-w-3xl mx-auto">
                Expert laptop recommendations powered by AI. Whether you're a student, gamer, or professional, 
                we'll help you discover the best laptop for your needs and budget.
              </p>

              <div className="flex flex-wrap gap-4 justify-center">
                <a href="https://laptopfinderai.com" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="shadow-lg hover:shadow-[var(--shadow-glow)] transition-all">
                    <Sparkles className="h-5 w-5 mr-2" />
                    Find Laptop With AI
                  </Button>
                </a>
                <Link href="/laptops">
                  <Button size="lg" variant="outline">
                    Browse All Laptops
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Browse by Category</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
                Tailored recommendations for every use case
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {categories.map((category) => {
                const Icon = category.icon
                return (
                  <Link key={category.title} href={category.href}>
                    <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300 h-full">
                      <CardHeader>
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center mb-4">
                          <Icon className={`h-7 w-7 ${category.color}`} />
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-xl">{category.title}</CardTitle>
                          {category.badge && (
                            <Badge variant="secondary" className="text-xs">
                              {category.badge}
                            </Badge>
                          )}
                        </div>
                        <CardDescription className="text-base leading-relaxed">
                          {category.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Button variant="ghost" size="sm" className="w-full justify-between">
                          Explore
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        {/* Featured Guide */}
        <section className="py-16 md:py-24 bg-muted/30 border-t border-b border-border">
          <div className="container mx-auto px-4 max-w-5xl">
            <Card className="border-border overflow-hidden">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="bg-gradient-to-br from-accent/10 to-accent/5 p-8 md:p-12 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-accent/20 rounded-full blur-3xl" />
                    <Laptop className="h-32 w-32 text-accent relative z-10" />
                  </div>
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <Badge variant="secondary" className="w-fit mb-4 bg-accent/10 text-accent border-accent/20">
                    Featured Guide
                  </Badge>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">
                    Best Laptops for Students
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Comprehensive guide to finding the perfect laptop for college students. Compare top-rated 
                    models, budget options, and specialized recommendations for different majors.
                  </p>
                  <Link href="/laptops-for-students">
                    <Button className="w-fit">
                      Read Full Guide
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Why LaptopFinder AI?</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
                We use AI to match you with the perfect laptop based on your specific needs
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-border text-center">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle>AI-Powered</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Our AI analyzes thousands of laptops to recommend the best options for your specific requirements
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border text-center">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle>Expert Reviews</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Detailed guides written by tech experts who understand what matters most in different use cases
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border text-center">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <Laptop className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle>Always Updated</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We continuously update our recommendations with the latest models and real-world testing data
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  )
}
