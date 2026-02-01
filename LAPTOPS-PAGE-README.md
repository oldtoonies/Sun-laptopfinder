# Laptops Listing & Detail Pages

This document describes the new public-facing laptop listing and detail pages added to the LaptopFinder AI application.

## Overview

Two new routes have been added:
- `/laptops` - Searchable, filterable, paginated laptop listing
- `/laptops/[slug]` - Individual laptop detail page with specs and Amazon affiliate link

## Features

### Laptop Listing Page (`/laptops`)

**Layout:**
- **Desktop**: Left sidebar with filters + main content area with laptop cards
- **Mobile**: Filters accessible via bottom sheet drawer

**Functionality:**
- Dynamic filter rendering based on API response (`GET /v1/filters`)
- Three filter types supported:
  - **SELECT**: Single-select (radio/dropdown)
  - **MULTISELECT**: Multiple checkboxes (e.g., ports, features)
  - **RANGE**: Min/max inputs (e.g., price, storage, screen size)
- Full-text search with 300ms debounce
- Sort options: newest, price (asc/desc), battery life, weight
- Pagination with page numbers and prev/next
- Active filter chips (removable)
- Results count display
- URL-driven state (all filters in query params for SEO)

**SEO:**
- Canonical URL set to `/laptops` for page 1
- Meta title: "All Laptops (Updated Daily) | LaptopFinder AI"
- Meta description emphasizes filtering and buying on Amazon
- Fully crawlable (server-side ready, client-side hydrated)

### Laptop Detail Page (`/laptops/[slug]`)

**Above the Fold:**
- Hero image (with additional image gallery if available)
- Brand, title, model, category badge
- Price display (if available)
- Primary CTA: "Buy on Amazon" button
  - Opens in new tab
  - Uses `rel="nofollow sponsored noopener noreferrer"`
  - Amazon orange color (#FF9900)
- Brief description

**Specifications Section:**
- Grid layout showing:
  - CPU, GPU, RAM, Storage
  - Screen size, Battery life, Weight
  - Operating System
- Icon + label + value format

**Ports & Features:**
- Available ports (USB-C, HDMI, etc.) as badges
- Key features as badges

**Related Laptops:**
- Grid of related laptop cards
- Links to their detail pages

**SEO:**
- Uses API `seo` payload (metaTitle, metaDescription, canonicalUrl)
- JSON-LD Product structured data
- Breadcrumbs: Home > Laptops > Category > Product
- OpenGraph meta tags
- Fast page loads with image optimization

**Monetization:**
- Clean, non-intrusive affiliate link placement
- Footer ad slot placeholder (for future expansion)
- No ads in main content grid

## File Structure

\`\`\`
/app/laptops/
  page.tsx                    # Listing page (SSR wrapper)
  laptops-content.tsx         # Client component with filters/search
  [slug]/
    page.tsx                  # Detail page (SSR with metadata)

/components/
  laptop-card.tsx             # Reusable laptop card component
  filter-sidebar.tsx          # Desktop filter panel
  filter-drawer.tsx           # Mobile filter drawer
  active-filter-chips.tsx     # Removable filter chips
  pagination.tsx              # Page navigation
  sort-select.tsx             # Sort dropdown

/lib/
  api.ts                      # API client (getFilters, getLaptops, getLaptop)
  query.ts                    # URL query param utilities
\`\`\`

## API Integration

### Environment Variable

Set `NEXT_PUBLIC_API_BASE_URL` in your environment (see `.env.example`):

\`\`\`bash
NEXT_PUBLIC_API_BASE_URL=https://api.laptopfinderai.com
\`\`\`

### Endpoints Used

1. **GET /v1/filters** - Load filter options (cached 10 min)
2. **GET /v1/laptops** - List laptops with filters (cached 3 min)
3. **GET /v1/laptops/{slug}** - Get laptop detail (cached 30 min)

### Query Parameters

All filters are passed as URL query params:
- `page`, `pageSize`, `sort`, `q` (search)
- Array params: `brand`, `category`, `cpuBrand`, `ramGb`, `ports`, etc.
  - Repeated: `?brand=Dell&brand=HP`
- Range params: `price_min`, `price_max`, `storageGb_min`, `storageGb_max`, etc.

See `/lib/api.ts` for full TypeScript types and query builder.

## Key Implementation Details

### URL-Driven State
All filter state lives in the URL query string:
- Enables shareable URLs
- Browser back/forward works correctly
- Crawlable by search engines
- Page refreshes preserve state

### Performance
- Skeleton loading states during data fetch
- Debounced search input (300ms)
- Optimized images with Next.js Image component
- API responses use Cache-Control headers
- Static paths can be pre-generated from sitemap API

### Error Handling
- 429 (Rate Limit): Friendly message to retry
- 404 (Not Found): Uses Next.js `notFound()` for detail page
- Network errors: Generic error message with retry option

### Accessibility
- Semantic HTML structure
- Proper heading hierarchy
- Alt text for all images
- ARIA labels on pagination buttons
- Keyboard navigation support

## Design System

The implementation uses the existing site design tokens from `/app/globals.css`:
- Primary color: Deep navy blue
- Accent color: Vibrant cyan
- Maintains consistent spacing, typography, and component styles
- Fully responsive (mobile-first design)
- Dark mode support via existing theme system

## Future Enhancements

Potential additions:
- Save/favorite laptops (requires auth)
- Compare laptops side-by-side
- Price history tracking
- User reviews and ratings
- AI-powered recommendations on listing page
- Advanced filters (e.g., touchscreen, 2-in-1, etc.)
- Export results to CSV/PDF

## Testing Checklist

- [ ] Filters load correctly from API
- [ ] Search input works with debounce
- [ ] Sort dropdown updates results
- [ ] Pagination navigates correctly
- [ ] Active filter chips can be removed
- [ ] "Clear All" resets to default state
- [ ] Mobile filter drawer opens/closes
- [ ] Detail page loads with correct metadata
- [ ] Breadcrumbs link correctly
- [ ] Amazon affiliate button opens in new tab
- [ ] Related laptops display and link
- [ ] Images load with proper alt text
- [ ] 404 handling works for invalid slugs
- [ ] URL state persists on refresh
- [ ] Back/forward navigation works

## Notes

- No localStorage used - all state in URL for SEO
- No mock data - all data from API
- Production-ready with proper error handling
- Follows Next.js 16 best practices
- Compatible with existing app architecture
