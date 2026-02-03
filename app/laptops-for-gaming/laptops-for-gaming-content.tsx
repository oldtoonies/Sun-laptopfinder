'use client'

import { AppHeader } from '@/components/app-header'
import { AppFooter } from '@/components/app-footer'
import { StructuredData } from '@/components/structured-data'
import {
  Laptop,
  Gamepad2,
  Cpu,
  HardDrive,
  Monitor,
  Zap,
  Thermometer,
  DollarSign,
  Sparkles,
  CheckCircle2,
  Trophy,
  Target,
  Flame,
  ArrowRight,
  ExternalLink,
  Star,
  Gauge,
  Wind,
  Battery,
  GraduationCap,
  Code,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import Link from 'next/link'
import Image from 'next/image'

const gamingLaptops = [
  {
    rank: 1,
    brand: 'Razer',
    model: 'Blade 18 (2025)',
    processor: 'Intel Ultra 9 HX',
    gpu: 'RTX 5090',
    ram: '32-64GB',
    storage: '2TB',
    screen: '18" 240Hz',
    price: '$4,000–$6,500',
    amazonLink: 'https://www.amazon.com/s?k=Razer+Blade+18+2025+RTX+5090&tag=laptopfinder01-20',
    bestFor: 'Ultra Premium',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 2,
    brand: 'ASUS',
    model: 'ROG Strix SCAR 18 (2025)',
    processor: 'Intel Ultra 9 HX',
    gpu: 'RTX 5090',
    ram: '32-64GB',
    storage: '2TB',
    screen: '18" 240Hz',
    price: '$3,800–$6,000',
    amazonLink: 'https://www.amazon.com/s?k=ASUS+ROG+Strix+SCAR+18+2025+RTX+5090&tag=laptopfinder01-20',
    bestFor: 'Pro Esports',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 3,
    brand: 'MSI',
    model: 'Titan 18 HX AI',
    processor: 'Intel Ultra 9 HX',
    gpu: 'RTX 5090',
    ram: '64-96GB',
    storage: '2-4TB',
    screen: '18"',
    price: '$4,500–$6,500',
    amazonLink: 'https://www.amazon.com/s?k=MSI+Titan+18+HX+AI+RTX+5090&tag=laptopfinder01-20',
    bestFor: 'Maximum Power',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 4,
    brand: 'Acer',
    model: 'Predator Helios 18 AI',
    processor: 'Intel Ultra 9 HX',
    gpu: 'RTX 5090',
    ram: '32-64GB',
    storage: '2TB',
    screen: '18"',
    price: '$3,500–$5,500',
    amazonLink: 'https://www.amazon.com/s?k=Acer+Predator+Helios+18+AI+RTX+5090&tag=laptopfinder01-20',
    bestFor: 'Value Flagship',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 5,
    brand: 'HP',
    model: 'OMEN MAX 16 (2025)',
    processor: 'Intel Ultra 9',
    gpu: 'RTX 5090',
    ram: '32-64GB',
    storage: '1-2TB',
    screen: '16"',
    price: '$3,200–$5,000',
    amazonLink: 'https://www.amazon.com/s?k=HP+OMEN+MAX+16+2025+RTX+5090&tag=laptopfinder01-20',
    bestFor: 'HP Premium',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 6,
    brand: 'Alienware',
    model: '16 Area-51',
    processor: 'Intel Ultra 9 HX',
    gpu: 'RTX 5080-5090',
    ram: '32GB',
    storage: '1-2TB',
    screen: '16"',
    price: '$2,800–$5,500',
    amazonLink: 'https://www.amazon.com/s?k=Alienware+16+Area-51+gaming+laptop&tag=laptopfinder01-20',
    bestFor: 'Alien Design',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 7,
    brand: 'Lenovo',
    model: 'Legion 7i Pro (RTX 5090)',
    processor: 'Intel Ultra 9 HX',
    gpu: 'RTX 5090',
    ram: '32-64GB',
    storage: '1-2TB',
    screen: '16" 240Hz',
    price: '$3,200–$5,200',
    amazonLink: 'https://www.amazon.com/s?k=Lenovo+Legion+7i+Pro+RTX+5090&tag=laptopfinder01-20',
    bestFor: 'Legion Flagship',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 8,
    brand: 'Razer',
    model: 'Blade 16 (2025)',
    processor: 'AMD Ryzen AI 9',
    gpu: 'RTX 5080-5090',
    ram: '32GB',
    storage: '1-2TB',
    screen: '16" OLED',
    price: '$3,200–$5,800',
    amazonLink: 'https://www.amazon.com/s?k=Razer+Blade+16+2025+RTX+5090&tag=laptopfinder01-20',
    bestFor: 'OLED Gaming',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 9,
    brand: 'ASUS',
    model: 'ROG Zephyrus G16 (2025)',
    processor: 'Intel Ultra 9',
    gpu: 'RTX 5080',
    ram: '32GB',
    storage: '1-2TB',
    screen: '16"',
    price: '$2,400–$4,200',
    amazonLink: 'https://www.amazon.com/s?k=ASUS+ROG+Zephyrus+G16+2025+RTX+5080&tag=laptopfinder01-20',
    bestFor: 'Slim Powerhouse',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 10,
    brand: 'ASUS',
    model: 'ROG Zephyrus G14 (2025)',
    processor: 'AMD Ryzen AI 9',
    gpu: 'RTX 5070 Ti',
    ram: '32GB',
    storage: '1-2TB',
    screen: '14" OLED',
    price: '$1,900–$3,200',
    amazonLink: 'https://www.amazon.com/s?k=ASUS+ROG+Zephyrus+G14+2025+RTX+5070+Ti&tag=laptopfinder01-20',
    bestFor: 'Portable Gaming',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 11,
    brand: 'Acer',
    model: 'Predator Triton 14 AI',
    processor: 'Intel Core Ultra',
    gpu: 'RTX 5070',
    ram: '32GB',
    storage: '1-2TB',
    screen: '14.5" OLED',
    price: '$1,700–$2,900',
    amazonLink: 'https://www.amazon.com/s?k=Acer+Predator+Triton+14+AI+RTX+5070&tag=laptopfinder01-20',
    bestFor: 'Compact Pro',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 12,
    brand: 'ASUS',
    model: 'TUF Gaming A14 (2025)',
    processor: 'AMD Ryzen AI 7',
    gpu: 'RTX 5060',
    ram: '16-32GB',
    storage: '1TB',
    screen: '14"',
    price: '$1,100–$1,900',
    amazonLink: 'https://www.amazon.com/s?k=ASUS+TUF+Gaming+A14+2025+RTX+5060&tag=laptopfinder01-20',
    bestFor: 'Budget Gaming',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 13,
    brand: 'MSI',
    model: 'Katana 15 HX',
    processor: 'Intel i7 HX',
    gpu: 'RTX 5050',
    ram: '16GB',
    storage: '1TB',
    screen: '15.6"',
    price: '$900–$1,400',
    amazonLink: 'https://www.amazon.com/s?k=MSI+Katana+15+HX+RTX+5050&tag=laptopfinder01-20',
    bestFor: 'Entry Gaming',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 14,
    brand: 'Gigabyte',
    model: 'AORUS 16X',
    processor: 'Intel i7 HX',
    gpu: 'RTX 4070',
    ram: '32GB',
    storage: '1TB',
    screen: '16" 1600p',
    price: '$1,300–$2,100',
    amazonLink: 'https://www.amazon.com/s?k=Gigabyte+AORUS+16X+RTX+4070&tag=laptopfinder01-20',
    bestFor: 'High Refresh',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 15,
    brand: 'Razer',
    model: 'Blade 14 (2025)',
    processor: 'AMD Ryzen AI 9',
    gpu: 'RTX 5070',
    ram: '32-64GB',
    storage: '1-2TB',
    screen: '14" OLED',
    price: '$2,000–$3,700',
    amazonLink: 'https://www.amazon.com/s?k=Razer+Blade+14+2025+RTX+5070&tag=laptopfinder01-20',
    bestFor: 'Premium Compact',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 16,
    brand: 'Dell',
    model: 'G16 (7630)',
    processor: 'Intel i9/i7 HX',
    gpu: 'RTX 4070',
    ram: '16-32GB',
    storage: '1TB',
    screen: '16"',
    price: '$1,250–$2,200',
    amazonLink: 'https://www.amazon.com/s?k=Dell+G16+7630+RTX+4070&tag=laptopfinder01-20',
    bestFor: 'Dell Gaming',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 17,
    brand: 'HP',
    model: 'OMEN Transcend 14',
    processor: 'Intel Core Ultra',
    gpu: 'RTX 4070',
    ram: 'up to 32GB',
    storage: '1-2TB',
    screen: '14"',
    price: '$1,500–$2,700',
    amazonLink: 'https://www.amazon.com/s?k=HP+OMEN+Transcend+14+RTX+4070&tag=laptopfinder01-20',
    bestFor: 'OMEN Slim',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 18,
    brand: 'Lenovo',
    model: 'Legion Slim 5 (16")',
    processor: 'Intel i7/Ryzen 7',
    gpu: 'RTX 4070',
    ram: '16-32GB',
    storage: '1TB',
    screen: '16"',
    price: '$1,300–$2,300',
    amazonLink: 'https://www.amazon.com/s?k=Lenovo+Legion+Slim+5+RTX+4070&tag=laptopfinder01-20',
    bestFor: 'Slim Legion',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 19,
    brand: 'Acer',
    model: 'Nitro V 15',
    processor: 'Intel i7/i9',
    gpu: 'RTX 4060',
    ram: '16GB',
    storage: '512GB-1TB',
    screen: '15.6"',
    price: '$850–$1,500',
    amazonLink: 'https://www.amazon.com/s?k=Acer+Nitro+V+15+RTX+4060&tag=laptopfinder01-20',
    bestFor: 'Budget Winner',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 20,
    brand: 'ASUS',
    model: 'ROG Strix G16 (2025)',
    processor: 'AMD Ryzen 9/Ultra 9',
    gpu: 'RTX 5070 Ti',
    ram: '16-32GB',
    storage: '1TB',
    screen: '16"',
    price: '$1,800–$3,200',
    amazonLink: 'https://www.amazon.com/s?k=ASUS+ROG+Strix+G16+2025+RTX+5070+Ti&tag=laptopfinder01-20',
    bestFor: 'Strix Value',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 21,
    brand: 'ASUS',
    model: 'ROG Strix SCAR 16 (2025)',
    processor: 'Intel Ultra 9 HX',
    gpu: 'RTX 5090',
    ram: '32-64GB',
    storage: '2TB',
    screen: '16"',
    price: '$3,500–$5,800',
    amazonLink: 'https://www.amazon.com/s?k=ASUS+ROG+Strix+SCAR+16+2025+RTX+5090&tag=laptopfinder01-20',
    bestFor: 'SCAR Edition',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 22,
    brand: 'Lenovo',
    model: 'Legion Pro 5i Gen 10',
    processor: 'Intel Ultra 9 HX',
    gpu: 'RTX 5070 Ti',
    ram: '32GB',
    storage: '1-2TB',
    screen: '16"',
    price: '$1,900–$3,200',
    amazonLink: 'https://www.amazon.com/s?k=Lenovo+Legion+Pro+5i+Gen+10+RTX+5070+Ti&tag=laptopfinder01-20',
    bestFor: 'Legion Pro',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 23,
    brand: 'Alienware',
    model: '16X Aurora',
    processor: 'Intel Ultra 9',
    gpu: 'RTX 5070',
    ram: '32GB',
    storage: '1TB',
    screen: '16" 240Hz',
    price: '$1,700–$2,800',
    amazonLink: 'https://www.amazon.com/s?k=Alienware+16X+Aurora+RTX+5070+32GB+1TB&tag=laptopfinder01-20',
    bestFor: 'Alienware Mid',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 24,
    brand: 'MSI',
    model: 'Raider 18 HX AI',
    processor: 'Intel Ultra 9 HX',
    gpu: 'RTX 5080-5090',
    ram: '32-64GB',
    storage: '2TB',
    screen: '18"',
    price: '$3,800–$6,200',
    amazonLink: 'https://www.amazon.com/s?k=MSI+Raider+18+HX+AI+RTX+5090&tag=laptopfinder01-20',
    bestFor: 'MSI Flagship',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 25,
    brand: 'MSI',
    model: 'Stealth 16 AI',
    processor: 'Intel Core Ultra',
    gpu: 'RTX 5070',
    ram: '32GB',
    storage: '1-2TB',
    screen: '16"',
    price: '$1,800–$3,200',
    amazonLink: 'https://www.amazon.com/s?k=MSI+Stealth+16+AI+RTX+5070&tag=laptopfinder01-20',
    bestFor: 'Stealth Gaming',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 26,
    brand: 'MSI',
    model: 'Stealth 16 AI+ (B3W)',
    processor: 'Intel Core Ultra',
    gpu: 'RTX 5080',
    ram: '32GB',
    storage: '1-2TB',
    screen: '16" OLED',
    price: '$2,500–$4,500',
    amazonLink: 'https://www.amazon.com/s?k=MSI+Stealth+16+AI%2B+RTX+5080&tag=laptopfinder01-20',
    bestFor: 'Stealth OLED',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 27,
    brand: 'MSI',
    model: 'Stealth A16 AI+',
    processor: 'AMD Ryzen AI 9',
    gpu: 'RTX 5090',
    ram: '32-64GB',
    storage: '2TB',
    screen: '16"',
    price: '$3,200–$5,800',
    amazonLink: 'https://www.amazon.com/s?k=MSI+Stealth+A16+AI%2B+RTX+5090&tag=laptopfinder01-20',
    bestFor: 'AMD Stealth',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 28,
    brand: 'Acer',
    model: 'Predator Helios Neo 16 AI',
    processor: 'Intel Core Ultra',
    gpu: 'RTX 5070 Ti',
    ram: '32GB',
    storage: '1TB',
    screen: '16"',
    price: '$1,800–$3,100',
    amazonLink: 'https://www.amazon.com/s?k=Acer+Predator+Helios+Neo+16+AI+RTX+5070+Ti&tag=laptopfinder01-20',
    bestFor: 'Neo Series',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 29,
    brand: 'Acer',
    model: 'Predator Helios Neo 16S AI',
    processor: 'Intel Core Ultra',
    gpu: 'RTX 5070',
    ram: '32GB',
    storage: '1TB',
    screen: '16" OLED',
    price: '$1,700–$2,900',
    amazonLink: 'https://www.amazon.com/s?k=Acer+Predator+Helios+Neo+16S+AI+RTX+5070&tag=laptopfinder01-20',
    bestFor: 'Neo OLED',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 30,
    brand: 'Acer',
    model: 'Nitro 18 AI (AMD)',
    processor: 'AMD Ryzen AI',
    gpu: 'RTX 5070 Ti',
    ram: '16-32GB',
    storage: '1TB',
    screen: '18"',
    price: '$1,700–$3,000',
    amazonLink: 'https://www.amazon.com/s?k=Acer+Nitro+18+AI+RTX+5070+Ti&tag=laptopfinder01-20',
    bestFor: 'Large Nitro',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 31,
    brand: 'Alienware',
    model: 'm18 R2',
    processor: 'Intel i9 HX',
    gpu: 'RTX 4080-4090',
    ram: '32GB',
    storage: '1-2TB',
    screen: '18"',
    price: '$2,300–$4,500',
    amazonLink: 'https://www.amazon.com/s?k=Alienware+m18+R2+gaming+laptop&tag=laptopfinder01-20',
    bestFor: 'Alien Beast',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 32,
    brand: 'ASUS',
    model: 'ProArt P16',
    processor: 'AMD Ryzen AI 9',
    gpu: 'RTX 5090',
    ram: '32-64GB',
    storage: '2-4TB',
    screen: '16" 4K OLED',
    price: '$3,000–$5,500',
    amazonLink: 'https://www.amazon.com/s?k=ASUS+ProArt+P16+RTX+5090&tag=laptopfinder01-20',
    bestFor: 'Creative Pro',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 33,
    brand: 'ASUS',
    model: 'TUF Gaming A16 Advantage',
    processor: 'AMD Ryzen 7',
    gpu: 'AMD RX 7700S',
    ram: '16GB',
    storage: '1TB',
    screen: '16"',
    price: '$900–$1,500',
    amazonLink: 'https://www.amazon.com/s?k=ASUS+TUF+Gaming+A16+Advantage+Edition+RX+7700S&tag=laptopfinder01-20',
    bestFor: 'AMD Budget',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 34,
    brand: 'MSI',
    model: 'Vector 16 HX',
    processor: 'Intel i9/i7 HX',
    gpu: 'RTX 4080/4070',
    ram: '32GB',
    storage: '1TB',
    screen: '16"',
    price: '$1,700–$3,600',
    amazonLink: 'https://www.amazon.com/s?k=MSI+Vector+16+HX+RTX+4080&tag=laptopfinder01-20',
    bestFor: 'Vector Line',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 35,
    brand: 'MSI',
    model: 'Crosshair 16 / 17',
    processor: 'Intel i7',
    gpu: 'RTX 4070',
    ram: '16-32GB',
    storage: '1TB',
    screen: '16-17"',
    price: '$1,200–$2,200',
    amazonLink: 'https://www.amazon.com/s?k=MSI+Crosshair+16+RTX+4070&tag=laptopfinder01-20',
    bestFor: 'MSI Value',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 36,
    brand: 'Lenovo',
    model: 'LOQ 15 / 16',
    processor: 'AMD Ryzen 7/Intel i7',
    gpu: 'RTX 4060',
    ram: '16GB',
    storage: '1TB',
    screen: '15-16"',
    price: '$850–$1,500',
    amazonLink: 'https://www.amazon.com/s?k=Lenovo+LOQ+16+RTX+4060&tag=laptopfinder01-20',
    bestFor: 'Legion Lite',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 37,
    brand: 'HP',
    model: 'Victus 16',
    processor: 'Intel i7/Ryzen 7',
    gpu: 'RTX 4060',
    ram: '16GB',
    storage: '1TB',
    screen: '16"',
    price: '$800–$1,400',
    amazonLink: 'https://www.amazon.com/s?k=HP+Victus+16+RTX+4060&tag=laptopfinder01-20',
    bestFor: 'HP Budget',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 38,
    brand: 'Dell',
    model: 'G15',
    processor: 'Intel i7/Ryzen 7',
    gpu: 'RTX 4060',
    ram: '16GB',
    storage: '512GB-1TB',
    screen: '15.6"',
    price: '$800–$1,400',
    amazonLink: 'https://www.amazon.com/s?k=Dell+G15+RTX+4060&tag=laptopfinder01-20',
    bestFor: 'Dell Budget',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 39,
    brand: 'Gigabyte',
    model: 'AORUS 17',
    processor: 'Intel i9/i7 HX',
    gpu: 'RTX 4080',
    ram: '32GB',
    storage: '1TB',
    screen: '17.3"',
    price: '$2,000–$4,000',
    amazonLink: 'https://www.amazon.com/s?k=Gigabyte+AORUS+17+RTX+4080&tag=laptopfinder01-20',
    bestFor: 'Large Display',
    image: '/placeholder-laptop.jpg',
  },
  {
    rank: 40,
    brand: 'ASUS',
    model: 'ROG Strix G18',
    processor: 'Intel Ultra 9',
    gpu: 'RTX 5080',
    ram: '32GB',
    storage: '1-2TB',
    screen: '18" 240Hz',
    price: '$2,600–$4,600',
    amazonLink: 'https://www.amazon.com/s?k=ASUS+ROG+Strix+G18+RTX+5080&tag=laptopfinder01-20',
    bestFor: 'Large ROG',
    image: '/placeholder-laptop.jpg',
  },
]

export function LaptopsForGamingContent() {
  return (
    <>
      <StructuredData
        type="article"
        data={{
          headline: 'Best Gaming Laptop 2026 – AI Gaming Laptop Recommendations',
          description:
            'Find the best gaming laptop for your budget. Compare GPU tiers, displays, thermals, and top models like Nitro 5, Zephyrus G14, Legion, Omen, and Alienware.',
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
          datePublished: '2026-01-31',
          dateModified: '2026-01-31',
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
              name: 'Gaming Laptops',
              item: 'https://laptop.laptopfinderai.com/laptops-for-gaming',
            },
          ],
        }}
      />
      <StructuredData
        type="faq"
        data={{
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What specs do I need for gaming on a laptop?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'For smooth 1080p gaming, aim for at least an RTX 4060 GPU, Intel i5 or Ryzen 5 CPU, 16GB RAM, and a 512GB SSD. For 1440p or higher settings, upgrade to RTX 5070 or better with 32GB RAM. Always prioritize GPU performance first.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is 8GB RAM enough for gaming?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No, 8GB RAM is not enough for modern gaming in 2026. Most AAA games require 12-16GB minimum, and many benefit from 32GB. Operating systems and background apps also consume RAM. Always get 16GB minimum for a gaming laptop.',
              },
            },
            {
              '@type': 'Question',
              name: '144Hz vs 240Hz display: What is better?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'For most gamers, 144Hz is perfect. It is smooth, affordable, and your GPU can actually push 144+ FPS in many games. 240Hz is ideal for competitive esports (CS2, Valorant, League) where every millisecond matters, but you need a very powerful GPU to sustain those frame rates.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does laptop GPU wattage really matter?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, absolutely. A 100W RTX 5070 will perform significantly worse than a 140W RTX 5070. Manufacturers often hide this spec. Always check reviews for TGP (Total Graphics Power) and actual gaming benchmarks before buying. Higher wattage means better performance but also more heat.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the best gaming laptop for students?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'For students who game, look for laptops under 5 lbs with good battery life (4+ hours) and RTX 4060-4070 GPUs. The ASUS ROG Zephyrus G14, Lenovo Legion Slim 5, or HP OMEN Transcend 14 balance portability and gaming power.',
              },
            },
            {
              '@type': 'Question',
              name: 'Are gaming laptops good for programming or video editing?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes! Gaming laptops excel at both. The powerful GPU helps with video rendering, 3D work, and AI tasks. High RAM and fast CPUs benefit compilation and multitasking. However, gaming laptops tend to be heavier and have shorter battery life than ultrabooks.',
              },
            },
          ],
        }}
      />

      <div className="min-h-screen bg-background flex flex-col">
        <AppHeader />

        <main className="flex-1">
          {/* Hero Section with Gradient */}
          <section className="relative py-16 md:py-20 overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-accent/20">
            {/* Animated blur circles */}
            <div className="absolute top-10 right-10 w-64 h-64 bg-accent/30 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary/40 rounded-full blur-3xl animate-pulse delay-700" />

            <div className="container mx-auto px-4 max-w-4xl relative z-10">
              <div className="text-center space-y-6">
                <Badge className="bg-accent/20 text-accent border-accent/30 backdrop-blur-sm">
                  <Sparkles className="h-3 w-3 mr-1.5" />
                  AI-Powered Gaming Laptop Finder
                </Badge>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
                  Best Gaming Laptops 2026: Find the Right{' '}
                  <span className="text-accent">GPU for Your Games</span>
                </h1>

                <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
                  Compare FPS performance, thermals, display refresh rates, and budgets. From budget-friendly RTX 4060
                  machines to flagship RTX 5090 powerhouses.
                </p>

                <div className="flex flex-wrap gap-4 justify-center">
                  <Button
                    size="lg"
                    className="shadow-lg hover:shadow-[var(--shadow-glow)] transition-all bg-accent text-accent-foreground hover:bg-accent/90"
                    onClick={() => document.getElementById('gaming-laptops')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    <Gamepad2 className="h-5 w-5 mr-2" />
                    Find My Gaming Laptop
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                    onClick={() => document.getElementById('gaming-laptops')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Compare Models
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </div>

                <p className="text-sm text-primary-foreground/80">
                  Free Forever • 30 Second Results • No Sign-up Required
                </p>
              </div>
            </div>
          </section>

          {/* Problem Section */}
          <section className="py-12 md:py-16 bg-muted/30">
            <div className="container mx-auto px-4 max-w-4xl">
              <div className="text-center mb-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Why Choosing a Gaming Laptop is Hard</h2>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">
                  GPU naming schemes are confusing. A laptop RTX 5070 isn't the same as a desktop 5070. Wattage matters
                  more than the model number. Then there's thermal throttling, screen refresh rates, portability vs
                  power trade-offs, and wildly different price-to-performance ratios.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-border hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <Flame className="h-8 w-8 text-accent mb-2" />
                    <CardTitle className="text-lg">GPU Confusion</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      An RTX 5080 in one laptop can perform like an RTX 5070 in another due to power limits and
                      cooling.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <Thermometer className="h-8 w-8 text-accent mb-2" />
                    <CardTitle className="text-lg">Thermal Throttling</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      Thin laptops look sleek but often can't sustain max performance without overheating or loud fans.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <Monitor className="h-8 w-8 text-accent mb-2" />
                    <CardTitle className="text-lg">Display Refresh Rates</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      Do you need 240Hz for esports or is 144Hz enough? Does your GPU even push enough frames?
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <DollarSign className="h-8 w-8 text-accent mb-2" />
                    <CardTitle className="text-lg">Confusing Pricing</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      Gaming laptops range from $800 to $6,500. What's the sweet spot for your games and budget?
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* What Matters Section */}
          <section className="py-12 md:py-16 bg-background">
            <div className="container mx-auto px-4 max-w-6xl">
              <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">What to Look for in a Gaming Laptop</h2>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">
                  Focus on these specs to ensure you get smooth gameplay at your target resolution and settings.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <Gauge className="h-6 w-6 text-accent mb-2" />
                    <CardTitle className="text-base">GPU Tier</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      RTX 5050-5060 for 1080p, 5070-5080 for 1440p, 5090 for 4K gaming
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <Cpu className="h-6 w-6 text-accent mb-2" />
                    <CardTitle className="text-base">CPU Power</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      i5/i7 or Ryzen 5/7 minimum; i9/Ryzen 9 for streaming or multitasking
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <HardDrive className="h-6 w-6 text-accent mb-2" />
                    <CardTitle className="text-base">RAM & Storage</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">16GB RAM ideal; 32GB for AAA titles. 512GB SSD minimum</p>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <Monitor className="h-6 w-6 text-accent mb-2" />
                    <CardTitle className="text-base">Display</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      144Hz+ for smooth gameplay; OLED for stunning visuals
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <Wind className="h-6 w-6 text-accent mb-2" />
                    <CardTitle className="text-base">Cooling System</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Good thermals prevent throttling and extend component life
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <Zap className="h-6 w-6 text-accent mb-2" />
                    <CardTitle className="text-base">GPU Wattage</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Higher TGP means better performance from the same GPU model
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <Battery className="h-6 w-6 text-accent mb-2" />
                    <CardTitle className="text-base">Battery Life</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Expect 2-4 hours gaming unplugged; some models better for productivity
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <CheckCircle2 className="h-6 w-6 text-accent mb-2" />
                    <CardTitle className="text-base">Build Quality</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Solid chassis, good keyboard, and reliable trackpad matter for daily use
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Budget Picks Section */}
          <section className="py-12 md:py-16 bg-muted/30">
            <div className="container mx-auto px-4 max-w-6xl">
              <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Best Gaming Laptops by Budget</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Find the right gaming laptop for your price range and performance needs.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <Badge className="w-fit bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
                      $800-$1,500
                    </Badge>
                    <CardTitle className="text-xl mt-3">Budget Gaming</CardTitle>
                    <CardDescription>Entry-level 1080p gaming</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">RTX 4050 to 4060 GPU</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">i5/Ryzen 5 processor</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">16GB RAM, 512GB SSD</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">144Hz display ideal</span>
                    </div>
                    <p className="text-sm text-muted-foreground pt-2 border-t border-border">
                      Perfect for esports titles, indie games, and AAA games on medium settings at 1080p.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-accent hover:shadow-[var(--shadow-glow)] hover:scale-105 transition-all duration-300 ring-2 ring-accent/50">
                  <CardHeader>
                    <Badge className="w-fit bg-accent/10 text-accent border-accent/20">$1,500-$3,000</Badge>
                    <CardTitle className="text-xl mt-3">
                      Mid-Range Gaming
                      <Sparkles className="inline h-5 w-5 ml-2 text-accent" />
                    </CardTitle>
                    <CardDescription>High settings at 1080p/1440p</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">RTX 4070 to 5070 Ti GPU</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">i7/Ryzen 7 processor</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">16-32GB RAM, 1TB SSD</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">165Hz+ or OLED display</span>
                    </div>
                    <p className="text-sm text-muted-foreground pt-2 border-t border-border">
                      The sweet spot for most gamers. High-ultra settings in AAA titles with great frame rates.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <Badge className="w-fit bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20">
                      $3,000-$6,500
                    </Badge>
                    <CardTitle className="text-xl mt-3">High-End Premium</CardTitle>
                    <CardDescription>Maximum performance, 4K capable</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">RTX 5080 to 5090 GPU</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">i9/Ryzen 9 HX processor</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">32-64GB RAM, 2TB+ SSD</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">240Hz or 4K OLED display</span>
                    </div>
                    <p className="text-sm text-muted-foreground pt-2 border-t border-border">
                      For esports pros, content creators, and those who demand the absolute best performance.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Popular Models Section */}
          <section className="py-12 md:py-16 bg-background">
            <div className="container mx-auto px-4 max-w-6xl">
              <div className="text-center mb-12">
                <Badge className="bg-accent/10 text-accent border-accent/20 mb-4">
                  <Trophy className="h-3 w-3 mr-1.5" />
                  Popular Picks
                </Badge>
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Popular Gaming Laptop Models People Search For
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  These are the gaming laptop models most gamers are researching right now.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Acer Nitro 5 */}
                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-lg">Acer Nitro 5</CardTitle>
                    <CardDescription>Budget gaming champion</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      The Nitro 5 series offers excellent value with RTX 4050-4060 GPUs, solid build quality, and
                      aggressive pricing. Great for first-time gaming laptop buyers.
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Target className="h-3.5 w-3.5 text-accent" />
                      <span>Best for: Budget gamers</span>
                    </div>
                    <Button size="sm" variant="outline" className="w-full mt-2 bg-transparent">
                      See Similar Options
                      <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                    </Button>
                  </CardContent>
                </Card>

                {/* ASUS ROG Zephyrus G14 */}
                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-lg">ASUS ROG Zephyrus G14</CardTitle>
                    <CardDescription>Portable powerhouse</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      The Zephyrus G14 combines desktop-class performance in a compact 14-inch chassis. Perfect for
                      gamers who travel or want portability without sacrificing power.
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Target className="h-3.5 w-3.5 text-accent" />
                      <span>Best for: Portable gaming</span>
                    </div>
                    <Button size="sm" variant="outline" className="w-full mt-2 bg-transparent">
                      See Similar Options
                      <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                    </Button>
                  </CardContent>
                </Card>

                {/* Lenovo Legion */}
                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-lg">Lenovo Legion Series</CardTitle>
                    <CardDescription>Balanced performance</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Lenovo Legion laptops offer excellent cooling, competitive pricing, and clean designs. The Legion
                      5 and 7 lines are reliable choices across multiple price points.
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Target className="h-3.5 w-3.5 text-accent" />
                      <span>Best for: All-around gaming</span>
                    </div>
                    <Button size="sm" variant="outline" className="w-full mt-2 bg-transparent">
                      See Similar Options
                      <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                    </Button>
                  </CardContent>
                </Card>

                {/* HP OMEN */}
                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-lg">HP OMEN</CardTitle>
                    <CardDescription>Premium gaming experience</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      HP OMEN laptops deliver premium build quality, excellent displays, and powerful configurations.
                      The OMEN MAX 16 and Transcend 14 are standouts in 2025.
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Target className="h-3.5 w-3.5 text-accent" />
                      <span>Best for: Premium seekers</span>
                    </div>
                    <Button size="sm" variant="outline" className="w-full mt-2 bg-transparent">
                      See Similar Options
                      <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                    </Button>
                  </CardContent>
                </Card>

                {/* Alienware */}
                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-lg">Alienware Laptops</CardTitle>
                    <CardDescription>Iconic gaming brand</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Dell's Alienware brand is synonymous with gaming laptops. Known for unique designs, RGB lighting,
                      and high-end specs. The m16 and m18 series lead their lineup.
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Target className="h-3.5 w-3.5 text-accent" />
                      <span>Best for: Brand prestige</span>
                    </div>
                    <Button size="sm" variant="outline" className="w-full mt-2 bg-transparent">
                      See Similar Options
                      <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                    </Button>
                  </CardContent>
                </Card>

                {/* Framework Laptops */}
                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-lg">Framework Laptops</CardTitle>
                    <CardDescription>Modular and repairable</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Framework laptops are user-repairable and modular. While not traditional gaming laptops, they can
                      handle light to medium gaming with integrated graphics. Great for eco-conscious users.
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Target className="h-3.5 w-3.5 text-accent" />
                      <span>Best for: Sustainability</span>
                    </div>
                    <Button size="sm" variant="outline" className="w-full mt-2 bg-transparent">
                      See Similar Options
                      <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Gaming Laptop Brands Section */}
          <section className="py-12 md:py-16 bg-muted/30">
            <div className="container mx-auto px-4 max-w-6xl">
              <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Gaming Laptop Brands: What They're Best At</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Each brand has its own strengths, design philosophy, and target audience.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* MSI */}
                <Card className="border-border hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <Laptop className="h-8 w-8 text-accent mb-2" />
                    <CardTitle className="text-lg">MSI Laptops</CardTitle>
                    <CardDescription>Performance specialists</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      MSI notebooks excel at raw performance and aggressive cooling. The Titan, Raider, and Stealth lines
                      offer cutting-edge specs and gamer aesthetics.
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      Known for: High TGP GPUs
                    </Badge>
                  </CardContent>
                </Card>

                {/* ASUS ROG */}
                <Card className="border-border hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <Trophy className="h-8 w-8 text-accent mb-2" />
                    <CardTitle className="text-lg">ASUS Gaming Laptops</CardTitle>
                    <CardDescription>Republic of Gamers (ROG)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      ASUS Republic of Gamers laptops lead in innovation. The ROG Zephyrus line combines portability with
                      power, while ROG Strix and SCAR models target hardcore gamers.
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      Known for: Innovation & OLED displays
                    </Badge>
                  </CardContent>
                </Card>

                {/* Lenovo Legion */}
                <Card className="border-border hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <CheckCircle2 className="h-8 w-8 text-accent mb-2" />
                    <CardTitle className="text-lg">Lenovo Legion</CardTitle>
                    <CardDescription>Reliable gaming workhorses</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Lenovo Legion laptops offer excellent value, clean designs, and reliable performance. Legion 5 and 7
                      series balance price and power effectively.
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      Known for: Value & cooling
                    </Badge>
                  </CardContent>
                </Card>

                {/* HP OMEN */}
                <Card className="border-border hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <Flame className="h-8 w-8 text-accent mb-2" />
                    <CardTitle className="text-lg">HP OMEN</CardTitle>
                    <CardDescription>Premium gaming brand</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      HP OMEN laptops target premium gamers with excellent build quality, vibrant displays, and strong
                      performance. OMEN MAX 16 is their flagship.
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      Known for: Premium quality
                    </Badge>
                  </CardContent>
                </Card>

                {/* Alienware */}
                <Card className="border-border hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <Sparkles className="h-8 w-8 text-accent mb-2" />
                    <CardTitle className="text-lg">Alienware</CardTitle>
                    <CardDescription>Iconic gaming heritage</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Dell's Alienware is the most recognizable gaming laptop brand. Known for unique designs, RGB
                      lighting, and premium pricing. The m-series leads their lineup.
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      Known for: Brand prestige & design
                    </Badge>
                  </CardContent>
                </Card>

                {/* Framework */}
                <Card className="border-border hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <CheckCircle2 className="h-8 w-8 text-accent mb-2" />
                    <CardTitle className="text-lg">Framework Laptops</CardTitle>
                    <CardDescription>Modular and sustainable</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Framework laptops prioritize repairability and modularity. While not traditional gaming machines,
                      they handle light gaming and appeal to eco-conscious users.
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      Known for: Sustainability & repair
                    </Badge>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Gaming Laptop Deals Section */}
          <section className="py-12 md:py-16 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
              <div className="text-center mb-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Gaming Laptop Deals: How to Spot a Real Bargain</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Not all gaming laptop deals are created equal. Here's what to watch for when hunting for the best
                  prices.
                </p>
              </div>

              <div className="space-y-6">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-accent" />
                      Compare Price to GPU Tier
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      An RTX 4060 laptop for $1,500 isn't a deal. Focus on the GPU tier relative to the total price. Check
                      historical pricing on Amazon or price-tracking tools.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Zap className="h-5 w-5 text-accent" />
                      Check GPU Wattage (TGP)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      A low-wattage RTX 5070 may perform worse than a high-wattage RTX 5060. Always check reviews for
                      actual TGP and gaming benchmarks before buying on sale.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Monitor className="h-5 w-5 text-accent" />
                      Display Quality Matters
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      A cheap price might mean a poor display. Check for color accuracy, brightness (300+ nits), and refresh
                      rate. OLED displays add value.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent" />
                      Return Policy & Warranty
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Always buy from retailers with solid return policies. Gaming laptops can have thermal issues or dead
                      pixels. Check warranty coverage for gaming-specific wear.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* All Gaming Laptops Section */}
          <section id="gaming-laptops" className="py-12 md:py-16 bg-muted/30">
            <div className="container mx-auto px-4 max-w-7xl">
              <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Top 40 Gaming Laptops 2026</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Compare specs, prices, and GPUs from budget RTX 4060 machines to flagship RTX 5090 powerhouses.
                </p>
              </div>

              <Tabs defaultValue="cards" className="w-full">
                <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
                  <TabsTrigger value="cards">View All Laptops</TabsTrigger>
                  <TabsTrigger value="table">Compare Table</TabsTrigger>
                </TabsList>

                <TabsContent value="cards">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {gamingLaptops.map((laptop) => (
                      <Card
                        key={laptop.rank}
                        className="border-border hover:shadow-lg hover:scale-[1.02] transition-all duration-300 group"
                      >
                        <CardHeader className="pb-3">
                          <div className="absolute top-4 left-4 z-10">
                            <Badge className="bg-accent text-accent-foreground font-bold shadow-md">#{laptop.rank}</Badge>
                          </div>

                          <div className="relative w-full h-40 mb-4 bg-muted/30 rounded-lg overflow-hidden">
                            <Image
                              src={laptop.image || "/placeholder.svg"}
                              alt={`${laptop.brand} ${laptop.model}`}
                              fill
                              className="object-contain p-4"
                            />
                          </div>

                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <div className="text-sm font-semibold text-accent">{laptop.brand}</div>
                              <CardTitle className="text-sm leading-tight line-clamp-2">{laptop.model}</CardTitle>
                            </div>
                          </div>

                          <Badge variant="secondary" className="w-fit bg-accent/10 text-accent border-accent/20 text-xs">
                            {laptop.bestFor}
                          </Badge>
                        </CardHeader>

                        <CardContent>
                          <div className="space-y-2 mb-4">
                            <div className="flex items-center gap-2 text-xs">
                              <Gauge className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                              <span className="text-muted-foreground">{laptop.gpu}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              <Cpu className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                              <span className="text-muted-foreground truncate">{laptop.processor}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              <HardDrive className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                              <span className="text-muted-foreground">
                                {laptop.ram} | {laptop.storage}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              <Monitor className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                              <span className="text-muted-foreground">{laptop.screen}</span>
                            </div>
                          </div>

                          <div className="mb-4 pt-3 border-t border-border">
                            <div className="flex items-baseline gap-2">
                              <span className="text-lg font-bold text-accent">{laptop.price}</span>
                            </div>
                          </div>

                          <Button className="w-full shadow-md hover:shadow-[var(--shadow-glow)] transition-all" asChild>
                            <a href={laptop.amazonLink} target="_blank" rel="noopener noreferrer nofollow">
                              <ExternalLink className="h-3.5 w-3.5 mr-2" />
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
                            <TableHead className="font-semibold">GPU</TableHead>
                            <TableHead className="font-semibold">Processor</TableHead>
                            <TableHead className="font-semibold">RAM</TableHead>
                            <TableHead className="font-semibold">Storage</TableHead>
                            <TableHead className="font-semibold">Screen</TableHead>
                            <TableHead className="font-semibold">Price</TableHead>
                            <TableHead className="font-semibold">Action</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {gamingLaptops.map((laptop) => (
                            <TableRow key={laptop.rank} className="hover:bg-muted/50">
                              <TableCell className="font-bold text-accent">{laptop.rank}</TableCell>
                              <TableCell>
                                <div className="font-medium">{laptop.brand}</div>
                                <div className="text-sm text-muted-foreground">{laptop.model}</div>
                              </TableCell>
                              <TableCell className="font-semibold text-accent">{laptop.gpu}</TableCell>
                              <TableCell className="text-sm">{laptop.processor}</TableCell>
                              <TableCell>{laptop.ram}</TableCell>
                              <TableCell>{laptop.storage}</TableCell>
                              <TableCell className="text-sm">{laptop.screen}</TableCell>
                              <TableCell className="text-accent font-semibold whitespace-nowrap">{laptop.price}</TableCell>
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

          {/* FAQ Section */}
          <section className="py-12 md:py-16 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
              <div className="text-center mb-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Gaming Laptop FAQs</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Common questions about choosing and buying gaming laptops.
                </p>
              </div>

              <Accordion type="single" collapsible className="w-full space-y-2">
                <AccordionItem value="item-1" className="border border-border rounded-lg px-4">
                  <AccordionTrigger className="hover:no-underline">
                    What specs do I need for gaming on a laptop?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    For smooth 1080p gaming, aim for at least an RTX 4060 GPU, Intel i5 or Ryzen 5 CPU, 16GB RAM, and a 512GB
                    SSD. For 1440p or higher settings, upgrade to RTX 5070 or better with 32GB RAM. Always prioritize GPU
                    performance first.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2" className="border border-border rounded-lg px-4">
                  <AccordionTrigger className="hover:no-underline">Is 8GB RAM enough for gaming?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    No, 8GB RAM is not enough for modern gaming in 2026. Most AAA games require 12-16GB minimum, and many
                    benefit from 32GB. Operating systems and background apps also consume RAM. Always get 16GB minimum for a
                    gaming laptop.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3" className="border border-border rounded-lg px-4">
                  <AccordionTrigger className="hover:no-underline">144Hz vs 240Hz display: What's better?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    For most gamers, 144Hz is perfect. It's smooth, affordable, and your GPU can actually push 144+ FPS in
                    many games. 240Hz is ideal for competitive esports (CS2, Valorant, League) where every millisecond
                    matters, but you need a very powerful GPU to sustain those frame rates.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-4" className="border border-border rounded-lg px-4">
                  <AccordionTrigger className="hover:no-underline">
                    Does laptop GPU wattage really matter?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Yes, absolutely. A 100W RTX 5070 will perform significantly worse than a 140W RTX 5070. Manufacturers often
                    hide this spec. Always check reviews for TGP (Total Graphics Power) and actual gaming benchmarks before
                    buying. Higher wattage = better performance but also more heat.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-5" className="border border-border rounded-lg px-4">
                  <AccordionTrigger className="hover:no-underline">
                    Best gaming laptop for students?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    For students who game, look for laptops under 5 lbs with good battery life (4+ hours) and RTX 4060-4070
                    GPUs. The ASUS ROG Zephyrus G14, Lenovo Legion Slim 5, or HP OMEN Transcend 14 balance portability and
                    gaming power. Check out our{' '}
                    <Link href="/laptops-for-students" className="text-accent hover:underline">
                      laptops for students page
                    </Link>{' '}
                    for more options.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-6" className="border border-border rounded-lg px-4">
                  <AccordionTrigger className="hover:no-underline">
                    Are gaming laptops good for programming or video editing?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Yes! Gaming laptops excel at both. The powerful GPU helps with video rendering, 3D work, and AI tasks.
                    High RAM and fast CPUs benefit compilation and multitasking. However, gaming laptops tend to be heavier and
                    have shorter battery life than ultrabooks.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </section>

          {/* Explore More Section */}
          <section className="py-12 md:py-16 bg-muted/30">
            <div className="container mx-auto px-4 max-w-6xl">
              <div className="text-center mb-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Explore More Laptop Guides</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Find the perfect laptop for your specific needs.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <Link href="/laptops-for-students">
                  <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300 h-full cursor-pointer">
                    <CardHeader>
                      <GraduationCap className="h-8 w-8 text-accent mb-2" />
                      <CardTitle className="text-lg">Laptops for Students</CardTitle>
                      <CardDescription>Best laptops for college and online classes</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">
                        Find affordable, portable laptops perfect for note-taking, research, and studying.
                      </p>
                      <div className="flex items-center text-accent text-sm font-medium">
                        View Guide
                        <ArrowRight className="h-4 w-4 ml-1.5" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>

                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300 h-full opacity-60">
                  <CardHeader>
                    <Code className="h-8 w-8 text-muted-foreground mb-2" />
                    <CardTitle className="text-lg text-muted-foreground">Laptops for Programming</CardTitle>
                    <CardDescription>Coming soon</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Developer-focused laptops with powerful specs for coding, compilation, and virtualization.
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      Coming Soon
                    </Badge>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300 h-full opacity-60">
                  <CardHeader>
                    <DollarSign className="h-8 w-8 text-muted-foreground mb-2" />
                    <CardTitle className="text-lg text-muted-foreground">Budget Laptops</CardTitle>
                    <CardDescription>Coming soon</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Best laptops under $500 for basic computing, web browsing, and productivity tasks.
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      Coming Soon
                    </Badge>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Final CTA Section */}
          <section className="py-16 md:py-20 bg-gradient-to-br from-primary via-accent/10 to-primary relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/30 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 max-w-3xl relative z-10 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Ready to Find Your Gaming Laptop?
              </h2>
              <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed">
                Browse our complete lineup of 40 gaming laptops and find the perfect balance of performance, display
                quality, and price for your gaming needs.
              </p>
              <Button
                size="lg"
                className="shadow-lg hover:shadow-[var(--shadow-glow)] transition-all bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => document.getElementById('gaming-laptops')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Gamepad2 className="h-5 w-5 mr-2" />
                View All Gaming Laptops
              </Button>
              <p className="text-sm text-primary-foreground/80 mt-6">
                Free Forever • AI-Powered • Updated Daily
              </p>
            </div>
          </section>
        </main>

        <AppFooter />
      </div>
    </>
  )
}
