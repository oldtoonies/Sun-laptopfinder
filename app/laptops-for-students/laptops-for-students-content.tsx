'use client'

import { AppHeader } from '@/components/app-header'
import { AppFooter } from '@/components/app-footer'
import { StructuredData } from '@/components/structured-data'
import {
  Laptop,
  GraduationCap,
  Cpu,
  HardDrive,
  Monitor,
  Battery,
  DollarSign,
  Sparkles,
  CheckCircle2,
  BookOpen,
  Video,
  Code,
  ArrowRight,
  ExternalLink,
  Star,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Link from 'next/link'
import Image from 'next/image'

const recommendedLaptops = [
  {
    rank: 1,
    brand: 'Apple',
    model: 'MacBook Air 13 M4',
    ram: '16GB',
    storage: '512GB SSD',
    screen: '13.6" 2560×1664 Liquid Retina',
    processor: 'Apple M4 (10-core)',
    processorSpeed: 'N/A',
    price: '$999',
    amazonLink: 'https://www.amazon.com/s?k=MacBook+Air+13+M4+16GB+512GB&tag=laptopfinder01-20',
    bestFor: 'Overall Excellence',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 2,
    brand: 'Acer',
    model: 'Swift 16 AI',
    ram: '16GB',
    storage: '1TB SSD',
    screen: '16" 2880×1800 OLED',
    processor: 'Intel Core 7 + Intel Arc',
    processorSpeed: 'Varies',
    price: '$939.99',
    amazonLink: 'https://www.amazon.com/s?k=Acer+Swift+16+AI+Core+7+16GB+1TB&tag=laptopfinder01-20',
    bestFor: 'Best Value',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 3,
    brand: 'Acer',
    model: 'Aspire Go 15 (2025)',
    ram: '16GB',
    storage: '512GB',
    screen: '15.6" 1080p',
    processor: 'Intel Core i3',
    processorSpeed: 'Varies',
    price: '$301–$329.99',
    amazonLink: 'https://www.amazon.com/s?k=Acer+Aspire+Go+15+2025+16GB+512GB&tag=laptopfinder01-20',
    bestFor: 'Budget Champion',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 4,
    brand: 'HP',
    model: 'OmniBook 5 14',
    ram: '32GB',
    storage: 'Not specified',
    screen: '14" 1200p OLED touch',
    processor: 'Snapdragon X Plus',
    processorSpeed: 'Varies',
    price: '$579.99',
    amazonLink: 'https://www.amazon.com/s?k=HP+OmniBook+5+14+Snapdragon+X+Plus+32GB&tag=laptopfinder01-20',
    bestFor: 'Touch Screen',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 5,
    brand: 'ASUS',
    model: 'Chromebook Plus CX34',
    ram: 'Varies',
    storage: 'Varies',
    screen: 'Varies',
    processor: 'ChromeOS',
    processorSpeed: 'Varies',
    price: '$139.99',
    amazonLink: 'https://www.amazon.com/s?k=ASUS+Chromebook+Plus+CX34&tag=laptopfinder01-20',
    bestFor: 'Ultra Budget',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 6,
    brand: 'Microsoft',
    model: 'Surface Pro (2025)',
    ram: 'Varies',
    storage: 'Varies',
    screen: 'Varies',
    processor: 'Varies',
    processorSpeed: 'Varies',
    price: '$599.99',
    amazonLink: 'https://www.amazon.com/s?k=Microsoft+Surface+Pro+2025&tag=laptopfinder01-20',
    bestFor: 'Versatility',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 7,
    brand: 'Acer',
    model: 'Nitro V 16 AI',
    ram: '16GB',
    storage: '512GB SSD',
    screen: '16" 1920×1200',
    processor: 'AMD Ryzen 5 240 + RTX 5050',
    processorSpeed: 'Varies',
    price: '$749.99',
    amazonLink: 'https://www.amazon.com/s?k=Acer+Nitro+V+16+AI+Ryzen+5+240+16GB+512GB+RTX&tag=laptopfinder01-20',
    bestFor: 'Gaming & Work',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 8,
    brand: 'Dell',
    model: '14 Plus',
    ram: 'From 16GB',
    storage: 'From 512GB',
    screen: '14" 2560×1600 (2K)',
    processor: 'Intel Core Ultra 7 256V',
    processorSpeed: 'Varies',
    price: '$699',
    amazonLink: 'https://www.amazon.com/s?k=Dell+14+Plus+Core+Ultra+7+256V&tag=laptopfinder01-20',
    bestFor: 'Performance',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 9,
    brand: 'Apple',
    model: 'MacBook Pro 14-inch (M4)',
    ram: '16–24GB',
    storage: '512GB–2TB',
    screen: '14.2" 3456×2244',
    processor: 'M4 (10-core CPU / 10-core GPU)',
    processorSpeed: 'N/A',
    price: '$1,599',
    amazonLink: 'https://www.amazon.com/s?k=MacBook+Pro+14+M4+16GB+512GB&tag=laptopfinder01-20',
    bestFor: 'Professional Work',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 10,
    brand: 'Dell',
    model: 'XPS 13',
    ram: '16GB',
    storage: '512GB',
    screen: '13.4" 2880×1800 OLED touch',
    processor: 'Intel Core Ultra 7',
    processorSpeed: 'Varies',
    price: '$999',
    amazonLink: 'https://www.amazon.com/s?k=Dell+XPS+13+Core+Ultra+7+16GB+512GB+OLED&tag=laptopfinder01-20',
    bestFor: 'Premium Windows',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 11,
    brand: 'ASUS',
    model: 'Zenbook 14 OLED (Q425)',
    ram: '16GB',
    storage: '1TB SSD',
    screen: '14" 2880×1800 OLED touch',
    processor: 'Intel Core Ultra 7 155H',
    processorSpeed: 'Varies',
    price: '$999',
    amazonLink: 'https://www.amazon.com/s?k=ASUS+Zenbook+14+OLED+Q425+Ultra+7+155H+16GB+1TB&tag=laptopfinder01-20',
    bestFor: 'OLED Display',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 12,
    brand: 'Lenovo',
    model: 'Yoga Slim 7x',
    ram: '16GB',
    storage: '512GB SSD',
    screen: '14.5" 2944×1840 OLED touch',
    processor: 'Snapdragon X Elite',
    processorSpeed: 'Varies',
    price: '$1,199',
    amazonLink: 'https://www.amazon.com/s?k=Lenovo+Yoga+Slim+7x+Snapdragon+X+Elite+16GB+512GB&tag=laptopfinder01-20',
    bestFor: 'ARM Performance',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 13,
    brand: 'Acer',
    model: 'Swift 14 AI',
    ram: '16GB',
    storage: '1TB SSD',
    screen: '14.5" 2560×1600 IPS touch',
    processor: 'Intel Core Ultra 7 258V',
    processorSpeed: 'Varies',
    price: '$1,199',
    amazonLink: 'https://www.amazon.com/s?k=Acer+Swift+14+AI+Ultra+7+258V+16GB+1TB&tag=laptopfinder01-20',
    bestFor: 'AI Features',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 14,
    brand: 'Lenovo',
    model: 'Chromebook Plus 14',
    ram: '16GB',
    storage: '256GB UFS',
    screen: '14" 1920×1200 OLED',
    processor: 'MediaTek Kompanio Ultra 910',
    processorSpeed: 'Varies',
    price: '$649',
    amazonLink: 'https://www.amazon.com/s?k=Lenovo+Chromebook+Plus+14+Kompanio+Ultra+910+16GB&tag=laptopfinder01-20',
    bestFor: 'ChromeOS Power',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 15,
    brand: 'Apple',
    model: 'MacBook Air 13-inch M3 (2024)',
    ram: '8GB',
    storage: '256GB',
    screen: '13.6" 2560×1664',
    processor: 'Apple M3',
    processorSpeed: 'N/A',
    price: '$1,002.96',
    amazonLink: 'https://www.amazon.com/s?k=MacBook+Air+13+M3+2024&tag=laptopfinder01-20',
    bestFor: 'Apple Ecosystem',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 16,
    brand: 'Acer',
    model: 'Chromebook Plus 514',
    ram: '8GB',
    storage: '128GB eMMC',
    screen: '14" 1920×1080',
    processor: 'Intel Core 3',
    processorSpeed: 'Varies',
    price: '$399.99',
    amazonLink: 'https://www.amazon.com/s?k=Acer+Chromebook+Plus+514+8GB+128GB&tag=laptopfinder01-20',
    bestFor: 'Basic Computing',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 17,
    brand: 'HP',
    model: 'Chromebook Plus 15a',
    ram: '8GB',
    storage: '128GB eMMC',
    screen: '15.6" 1920×1080',
    processor: 'Intel Core i3',
    processorSpeed: 'Varies',
    price: '$659.99',
    amazonLink: 'https://www.amazon.com/s?k=HP+Chromebook+Plus+15a+8GB+128GB&tag=laptopfinder01-20',
    bestFor: 'Large Screen',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 18,
    brand: 'ASUS',
    model: 'ROG Zephyrus G14 (2025)',
    ram: 'Up to 64GB',
    storage: 'Up to 2TB',
    screen: '14" 2880×1800 OLED 120Hz',
    processor: 'AMD Ryzen AI 9 HX 370',
    processorSpeed: 'Varies',
    price: 'Varies by config',
    amazonLink: 'https://www.amazon.com/s?k=ROG+Zephyrus+G14+2025+Ryzen+AI+9+HX+370&tag=laptopfinder01-20',
    bestFor: 'Gaming Premium',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 19,
    brand: 'Acer',
    model: 'Chromebook Spin 312',
    ram: 'Varies',
    storage: 'Varies',
    screen: 'Varies',
    processor: 'ChromeOS',
    processorSpeed: 'Varies',
    price: '~$450',
    amazonLink: 'https://www.amazon.com/s?k=Acer+Chromebook+Spin+312&tag=laptopfinder01-20',
    bestFor: '2-in-1 Design',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 20,
    brand: 'Dell',
    model: '14 Plus (DB14250)',
    ram: 'Varies',
    storage: 'Varies',
    screen: 'Varies',
    processor: 'Varies',
    processorSpeed: 'Varies',
    price: '$872',
    amazonLink: 'https://www.amazon.com/s?k=Dell+14+Plus+DB14250&tag=laptopfinder01-20',
    bestFor: 'Deal Listing',
    image: '/placeholder-laptop.jpg',
  },
]

const essentialSpecs = [
  {
    icon: Cpu,
    title: 'Processor (CPU)',
    description: 'Intel Core i5/i7 or AMD Ryzen 5/7 for smooth multitasking',
    importance: 'High',
  },
  {
    icon: HardDrive,
    title: 'RAM & Storage',
    description: 'Minimum 8GB RAM and 256GB SSD for fast boot times',
    importance: 'High',
  },
  {
    icon: Battery,
    title: 'Battery Life',
    description: 'At least 8-10 hours for all-day classes',
    importance: 'Critical',
  },
  {
    icon: Monitor,
    title: 'Display',
    description: '13-15 inch Full HD (1920x1080) for comfortable viewing',
    importance: 'Medium',
  },
]

const studentTypes = [
  {
    icon: GraduationCap,
    title: 'College Students',
    description: 'Need reliable laptops for essays, research, presentations, and group projects',
    features: ['Long battery life', 'Lightweight design', 'Microsoft Office compatible', 'Video conferencing ready'],
  },
  {
    icon: Video,
    title: 'Online Classes',
    description: 'Require excellent webcam and microphone for virtual learning',
    features: ['HD webcam', 'Clear audio', 'Stable Wi-Fi connectivity', 'Screen sharing capable'],
  },
  {
    icon: DollarSign,
    title: 'Budget-Conscious',
    description: 'Great laptops under $700 without compromising essential features',
    features: ['Under $700', 'Essential performance', 'Reliable brands', 'Good warranty'],
  },
  {
    icon: Code,
    title: 'STEM Students',
    description: 'More powerful machines for coding, CAD, and data analysis',
    features: ['16GB+ RAM', 'Dedicated GPU', 'Fast processor', 'Ample storage'],
    link: '/laptops-for-it-students',
  },
]

export function LaptopsForStudentsContent() {
  return (
    <>
      <StructuredData
        type="article"
        data={{
          headline: 'Best Laptops for Students & College Students 2026',
          description:
            'Discover the best laptops for students and college students. Expert recommendations for online classes, budget-friendly options, and top-rated notebooks perfect for academic success.',
          author: {
            '@type': 'Organization',
            name: 'LaptopFinder AI',
          },
          publisher: {
            '@type': 'Organization',
            name: 'LaptopFinder AI',
            logo: {
              '@type': 'ImageObject',
              url: 'https://laptop.laptopfinderai.com/logo.png',
            },
          },
          datePublished: '2026-01-30',
          dateModified: '2026-01-30',
        }}
      />
      <StructuredData
        type="breadcrumb"
        data={{
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://laptop.laptopfinderai.com',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Laptops for Students',
              item: 'https://laptop.laptopfinderai.com/laptops-for-students',
            },
          ],
        }}
      />

      <div className="min-h-screen bg-background flex flex-col">
        <AppHeader />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-background via-muted/30 to-background">
            {/* Animated blur circles */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse [animation-delay:1s]" />

            <div className="container mx-auto px-4 py-16 md:py-24 relative">
              <div className="max-w-4xl mx-auto text-center">
                <Badge variant="secondary" className="mb-6 rounded-full px-4 py-1.5 bg-accent/10 text-accent border-accent/20">
                  <Sparkles className="h-3 w-3 mr-1.5 inline" />
                  2026 Student Guide
                </Badge>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
                  Best Laptops for <span className="text-accent">Students</span> & <span className="text-accent">College</span>
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed text-pretty max-w-3xl mx-auto">
                  Finding the perfect laptop for your studies doesn't have to be overwhelming. Whether you're looking for the best
                  laptop for college students, a budget-friendly option, or a top-rated notebook for online classes, we've got expert
                  recommendations to help you succeed.
                </p>

                <div className="flex flex-wrap gap-4 justify-center">
                  <Button
                    size="lg"
                    className="shadow-lg hover:shadow-[var(--shadow-glow)] transition-all"
                    onClick={() => document.getElementById('laptop-recommendations')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    <Laptop className="h-5 w-5 mr-2" />
                    View Recommendations
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => document.getElementById('laptop-recommendations')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Compare Laptops
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Introduction */}
          <section className="py-12 md:py-16 border-b border-border">
            <div className="container mx-auto px-4 max-w-4xl">
              <div className="prose prose-lg max-w-none">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">How to Choose the Right Laptop for Students</h2>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  Choosing a great laptop for students requires balancing performance, portability, and price. The best laptops for
                  college students need to handle everything from note-taking and essay writing to video calls and presentations. When
                  searching for good laptops for students, consider how you'll use it daily: Will you carry it to multiple classes? Do
                  you need it for specialized software? What's your realistic budget?
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  Our recommended laptops for students have been carefully selected based on real-world student needs. We've tested
                  dozens of top-rated laptops for students to find options that excel in battery life, durability, and value. Whether
                  you're looking for the best notebook for students or exploring various laptops for college, this guide covers
                  everything you need to make an informed decision.
                </p>
              </div>
            </div>
          </section>

          {/* Essential Specs */}
          <section className="py-12 md:py-16 bg-muted/30">
            <div className="container mx-auto px-4 max-w-6xl">
              <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Essential Specs for Student Laptops</h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
                  These are the key specifications every good laptop for students should have
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {essentialSpecs.map((spec) => {
                  const Icon = spec.icon
                  return (
                    <Card key={spec.title} className="border-border hover:shadow-lg transition-all duration-300">
                      <CardHeader>
                        <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                          <Icon className="h-6 w-6 text-accent" />
                        </div>
                        <CardTitle className="text-lg">{spec.title}</CardTitle>
                        <Badge variant="outline" className="w-fit mt-2">
                          {spec.importance}
                        </Badge>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground leading-relaxed">{spec.description}</p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Student Types */}
          <section className="py-12 md:py-16 border-b border-border">
            <div className="container mx-auto px-4 max-w-6xl">
              <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Find Your Perfect Match</h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
                  Different students have different needs. Here's how to find the best laptop for your situation.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {studentTypes.map((type) => {
                  const Icon = type.icon
                  return (
                    <Card key={type.title} className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                      <CardHeader>
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center mb-4">
                          <Icon className="h-7 w-7 text-accent" />
                        </div>
                        <CardTitle className="text-xl">{type.title}</CardTitle>
                        <CardDescription className="text-base leading-relaxed">{type.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2 mb-4">
                          {type.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2 text-sm">
                              <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                              <span className="text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                        {type.link && (
                          <Link href={type.link}>
                            <Button variant="outline" className="w-full bg-transparent" size="sm">
                              Learn More
                              <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                          </Link>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Recommended Laptops Table */}
          <section id="laptop-recommendations" className="py-12 md:py-16 bg-muted/30">
            <div className="container mx-auto px-4 max-w-6xl">
              <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Top Recommended Laptops for Students</h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
                  Our carefully curated list of the best laptops for college students in 2026
                </p>
              </div>

              <Tabs defaultValue="cards" className="w-full">
                <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
                  <TabsTrigger value="cards">View All Laptops</TabsTrigger>
                  <TabsTrigger value="table">Compare Table</TabsTrigger>
                </TabsList>

                <TabsContent value="cards">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recommendedLaptops.map((laptop) => (
                      <Card key={laptop.rank} className="border-border hover:shadow-lg hover:scale-[1.02] transition-all duration-300 group">
                        <CardHeader className="pb-3">
                          {/* Rank Badge */}
                          <div className="absolute top-4 left-4 z-10">
                            <Badge className="bg-accent text-accent-foreground font-bold shadow-md">#{laptop.rank}</Badge>
                          </div>

                          {/* Laptop Image */}
                          <div className="relative w-full h-48 mb-4 bg-muted/30 rounded-lg overflow-hidden">
                            <Image src={laptop.image || "/placeholder.svg"} alt={`${laptop.brand} ${laptop.model}`} fill className="object-contain p-4" />
                          </div>

                          {/* Brand and Model */}
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <div className="text-sm font-semibold text-accent">{laptop.brand}</div>
                              <CardTitle className="text-base leading-tight">{laptop.model}</CardTitle>
                            </div>
                          </div>

                          {/* Best For Badge */}
                          <Badge variant="secondary" className="w-fit bg-accent/10 text-accent border-accent/20">
                            {laptop.bestFor}
                          </Badge>
                        </CardHeader>

                        <CardContent>
                          {/* Specs */}
                          <div className="space-y-2.5 mb-4">
                            <div className="flex items-center gap-2 text-sm">
                              <Cpu className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                              <span className="text-muted-foreground text-xs leading-tight">{laptop.processor}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <HardDrive className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                              <span className="text-muted-foreground text-xs">
                                {laptop.ram} RAM | {laptop.storage}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Monitor className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                              <span className="text-muted-foreground text-xs leading-tight">{laptop.screen}</span>
                            </div>
                          </div>

                          {/* Price */}
                          <div className="mb-4 pt-3 border-t border-border">
                            <div className="flex items-baseline gap-2">
                              <span className="text-2xl font-bold text-accent">{laptop.price}</span>
                              <span className="text-xs text-muted-foreground">USD</span>
                            </div>
                          </div>

                          {/* Amazon Button */}
                          <Button className="w-full shadow-md hover:shadow-[var(--shadow-glow)] transition-all" size="lg" asChild>
                            <a href={laptop.amazonLink} target="_blank" rel="noopener noreferrer nofollow">
                              <ExternalLink className="h-4 w-4 mr-2" />
                              Check on Amazon
                            </a>
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="table">
                  <Card className="overflow-hidden">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="font-semibold">#</TableHead>
                            <TableHead className="font-semibold">Brand / Model</TableHead>
                            <TableHead className="font-semibold">RAM</TableHead>
                            <TableHead className="font-semibold">Storage</TableHead>
                            <TableHead className="font-semibold">Screen</TableHead>
                            <TableHead className="font-semibold">Processor</TableHead>
                            <TableHead className="font-semibold">Price</TableHead>
                            <TableHead className="font-semibold">Action</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {recommendedLaptops.map((laptop) => (
                            <TableRow key={laptop.rank} className="hover:bg-muted/50">
                              <TableCell className="font-bold text-accent">{laptop.rank}</TableCell>
                              <TableCell>
                                <div className="font-medium">{laptop.brand}</div>
                                <div className="text-sm text-muted-foreground">{laptop.model}</div>
                              </TableCell>
                              <TableCell>{laptop.ram}</TableCell>
                              <TableCell>{laptop.storage}</TableCell>
                              <TableCell className="text-sm">{laptop.screen}</TableCell>
                              <TableCell className="text-sm">{laptop.processor}</TableCell>
                              <TableCell className="text-accent font-semibold">{laptop.price}</TableCell>
                              <TableCell>
                                <Button size="sm" asChild className="whitespace-nowrap">
                                  <a href={laptop.amazonLink} target="_blank" rel="noopener noreferrer nofollow">
                                    <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                                    Amazon
                                  </a>
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </section>

          {/* College-Specific Section */}
          <section className="py-12 md:py-16 border-b border-border">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Best Laptops for College Students</h2>

              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed mb-6">
                  College life demands a laptop that can keep up with your busy schedule. The best laptop for college students needs
                  to be portable enough to carry between classes, powerful enough to handle assignments, and have battery life that
                  lasts through marathon study sessions. When evaluating laptops for college, prioritize models that weigh under 4
                  pounds and offer at least 10 hours of battery life.
                </p>

                <div className="grid md:grid-cols-2 gap-6 my-8">
                  <Card className="border-border">
                    <CardHeader>
                      <BookOpen className="h-8 w-8 text-accent mb-3" />
                      <CardTitle>Liberal Arts & Humanities</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        For essay writing, research, and presentations, a mid-range laptop with excellent keyboard and long battery
                        life is ideal.
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">MacBook Air M3 or Dell XPS 13</span>
                        </li>
                        <li className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">8GB RAM minimum</span>
                        </li>
                        <li className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">Comfortable keyboard for long typing sessions</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-border">
                    <CardHeader>
                      <Code className="h-8 w-8 text-accent mb-3" />
                      <CardTitle>STEM & Engineering</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        More demanding software requires higher-end hardware. Consider dedicated laptops for IT students with powerful
                        processors and dedicated graphics.
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">16GB+ RAM for multitasking</span>
                        </li>
                        <li className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">Dedicated GPU for CAD/3D work</span>
                        </li>
                        <li className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">Fast SSD storage</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </section>

          {/* Online Classes Section */}
          <section className="py-12 md:py-16 bg-muted/30">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Best Laptops for Online Classes</h2>

              <p className="text-muted-foreground leading-relaxed mb-8">
                Online learning has unique requirements. The top-rated laptops for online classes need reliable webcams, clear
                microphones, and stable connectivity. Whether you're attending Zoom lectures or participating in virtual group
                projects, your laptop should make remote learning seamless.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Video className="h-5 w-5 text-accent" />
                      Video Quality
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Look for laptops with 1080p webcams and good low-light performance</p>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Monitor className="h-5 w-5 text-accent" />
                      Display Size
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">14-15 inch screens provide comfortable viewing for extended lectures</p>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Battery className="h-5 w-5 text-accent" />
                      Battery Life
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Minimum 8+ hours to last through full day of classes</p>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent" />
                      Connectivity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">WiFi 6 support for stable connections during live sessions</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Budget Section */}
          <section className="py-12 md:py-16 border-b border-border">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Budget-Friendly Laptops for Students</h2>

              <p className="text-muted-foreground leading-relaxed mb-8">
                You don't need to spend $1000+ to get a great laptop for students. Many excellent budget options under $500-700 can
                handle all your coursework. When shopping for good laptops for students on a budget, focus on essential features
                rather than premium extras.
              </p>

              <Card className="border-border mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-6 w-6 text-accent" />
                    Budget Buying Tips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-foreground">Prioritize SSD over HDD:</span>
                        <span className="text-muted-foreground text-sm">
                          {' '}
                          Even a smaller SSD (256GB) will feel faster than a larger hard drive
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-foreground">8GB RAM is sufficient:</span>
                        <span className="text-muted-foreground text-sm">
                          {' '}
                          For most students, 8GB handles multitasking adequately
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-foreground">Consider refurbished:</span>
                        <span className="text-muted-foreground text-sm">
                          {' '}
                          Certified refurbished laptops from reputable sellers offer great value
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-foreground">Watch for student discounts:</span>
                        <span className="text-muted-foreground text-sm">
                          {' '}
                          Many manufacturers offer education pricing with .edu email addresses
                        </span>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-12 md:py-16 bg-muted/30">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>

              <div className="grid gap-6">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">What is the best laptop for students overall?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      The MacBook Air M3 consistently ranks as the best laptop for college students due to its exceptional battery
                      life (15-18 hours), lightweight design, and powerful performance. For Windows users, the Dell XPS 13 offers
                      similar quality with more configuration options.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">Mac vs Windows: Which is better for students?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Both are excellent choices. MacBooks offer superior battery life and build quality but cost more. Windows
                      laptops provide more variety and better value, especially in the budget range. Choose based on your major's
                      software requirements and personal preference.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">Do I need a laptop with a dedicated graphics card?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Most college students don't need a dedicated GPU. Integrated graphics handle video calls, streaming, and basic
                      tasks perfectly. STEM students working with CAD, video editing, or game development should consider models with
                      discrete GPUs.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">What's more important: RAM or storage?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      For good laptops for students, aim for at least 8GB RAM (16GB is better) and 256GB SSD storage minimum. RAM
                      affects multitasking performance and cannot be easily upgraded in most modern laptops. Storage can often be
                      supplemented with external drives or cloud services.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">Should I get an extended warranty?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      For laptops used daily in demanding environments like college campuses, an extended warranty or accidental
                      damage protection is often worth the investment. Check if your school offers laptop insurance programs at
                      discounted rates.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Related Links / CTA */}
          <section className="py-12 md:py-16 border-t border-border">
            <div className="container mx-auto px-4 max-w-4xl text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Explore More Laptop Guides</h2>
              <p className="text-muted-foreground text-lg mb-8 text-pretty">
                Find specialized recommendations for your specific needs
              </p>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                <Link href="/laptops-for-it-students">
                  <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300 h-full">
                    <CardHeader>
                      <Code className="h-8 w-8 text-accent mx-auto mb-2" />
                      <CardTitle className="text-base">IT & Programming Students</CardTitle>
                    </CardHeader>
                  </Card>
                </Link>

                <Link href="/laptops-for-gaming">
                  <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300 h-full">
                    <CardHeader>
                      <Laptop className="h-8 w-8 text-accent mx-auto mb-2" />
                      <CardTitle className="text-base">Gaming Laptops</CardTitle>
                    </CardHeader>
                  </Card>
                </Link>

                <Link href="/budget-laptops">
                  <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300 h-full">
                    <CardHeader>
                      <DollarSign className="h-8 w-8 text-accent mx-auto mb-2" />
                      <CardTitle className="text-base">Budget Options</CardTitle>
                    </CardHeader>
                  </Card>
                </Link>
              </div>
            </div>
          </section>
        </main>

        <AppFooter />
      </div>
    </>
  )
}
