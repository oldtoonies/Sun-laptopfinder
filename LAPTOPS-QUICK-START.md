# Laptops Feature - Quick Start Guide

## Setup (Required)

1. **Set Environment Variable**
   \`\`\`bash
   # Add to your .env.local file
   NEXT_PUBLIC_API_BASE_URL=https://api.laptopfinderai.com
   \`\`\`

2. **Install Dependencies** (if not already installed)
   \`\`\`bash
   npm install
   # or
   pnpm install
   \`\`\`

3. **Run Development Server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Visit the Pages**
   - Listing: http://localhost:3000/laptops
   - Detail: http://localhost:3000/laptops/[any-slug]

## Key URLs

- `/laptops` - Main listing page
- `/laptops?brand=Dell&price_max=1500` - Filtered results
- `/laptops/dell-xps-15-9520` - Example detail page

## How It Works

### Data Flow

1. **Filters Load** → `GET /v1/filters` → Renders filter UI
2. **User Interacts** → Updates URL query params → `GET /v1/laptops?...`
3. **Results Display** → Cards render with pagination
4. **Click Detail** → Navigate to `/laptops/[slug]` → `GET /v1/laptops/{slug}`

### URL State Management

All filters are in the URL for SEO:
\`\`\`
/laptops?
  brand=Dell&
  brand=HP&
  price_min=500&
  price_max=1500&
  ramGb=16&
  sort=price_asc&
  page=2
\`\`\`

### Filter Types

**SELECT** (single choice):
\`\`\`typescript
// API Response
{ key: "brand", label: "Brand", type: "SELECT", values: [...] }

// URL Param
?brand=Dell
\`\`\`

**MULTISELECT** (multiple choices):
\`\`\`typescript
// API Response
{ key: "ports", label: "Ports", type: "MULTISELECT", values: [...] }

// URL Params (repeated)
?ports=USB-C&ports=HDMI
\`\`\`

**RANGE** (min/max):
\`\`\`typescript
// API Response
{ key: "price", label: "Price", type: "RANGE", min: 299, max: 2499 }

// URL Params
?price_min=500&price_max=1500
\`\`\`

## Component Overview

\`\`\`
LaptopsContent (client component)
├── FilterSidebar (desktop, sticky)
│   └── FilterSection × N
├── FilterDrawer (mobile, sheet)
│   └── FilterSidebar
├── Search Input (debounced)
├── SortSelect
├── ActiveFilterChips
├── LaptopCard Grid
└── Pagination
\`\`\`

## Common Tasks

### Add a New Filter Type

1. Update API response type in `/lib/api.ts`
2. Add handling in `FilterSection` component
3. Update query builder in `/lib/query.ts`

### Customize Styling

All styles use design tokens from `/app/globals.css`:
- `--primary` - Deep navy blue
- `--accent` - Vibrant cyan
- `--muted` - Light gray backgrounds

### Change Cache Duration

In `/lib/api.ts`:
\`\`\`typescript
// Filters: 10 min
next: { revalidate: 600 }

// Laptops list: 3 min
next: { revalidate: 180 }

// Detail: 30 min
next: { revalidate: 1800 }
\`\`\`

### Add More Sort Options

1. Update `LaptopsQuery['sort']` type in `/lib/api.ts`
2. Add option to `sortOptions` array in `/components/sort-select.tsx`

## Troubleshooting

### "Failed to load filters"
- Check `NEXT_PUBLIC_API_BASE_URL` is set
- Verify API is running and accessible
- Check browser console for CORS errors

### Filters not updating
- Verify URL query params are changing
- Check browser network tab for API calls
- Look for console errors in browser

### Images not loading
- API should return `primaryImageUrl` (always set)
- Check image URLs are accessible
- Verify Next.js Image component configuration

### 429 Rate Limit Error
- API returns 429 when rate limit exceeded
- Friendly error message shown to user
- Wait a moment and retry

## API Response Examples

### Filters
\`\`\`json
[
  {
    "key": "brand",
    "label": "Brand",
    "type": "SELECT",
    "values": [
      { "value": "Dell", "count": 12 },
      { "value": "HP", "count": 8 }
    ]
  },
  {
    "key": "price",
    "label": "Price",
    "type": "RANGE",
    "min": 299,
    "max": 2499
  }
]
\`\`\`

### Laptops List
\`\`\`json
{
  "items": [
    {
      "id": "uuid",
      "slug": "dell-xps-15",
      "brand": "Dell",
      "title": "XPS 15",
      "price": 1299.99,
      "primaryImageUrl": "https://...",
      ...
    }
  ],
  "pagination": {
    "total": 42,
    "page": 1,
    "pageSize": 24,
    "totalPages": 2
  },
  "appliedFilters": { ... }
}
\`\`\`

### Laptop Detail
\`\`\`json
{
  "id": "uuid",
  "slug": "dell-xps-15",
  "brand": "Dell",
  "title": "XPS 15",
  "description": "...",
  "price": 1299.99,
  "primaryImageUrl": "https://...",
  "additionalImages": [],
  "affiliateUrl": "https://amazon.com/...",
  "ports": ["USB-C", "HDMI"],
  "features": ["Backlit Keyboard"],
  "relatedLaptops": [...],
  "seo": {
    "metaTitle": "...",
    "metaDescription": "...",
    "canonicalUrl": "...",
    "structuredDataHints": {}
  },
  ...
}
\`\`\`

## Testing Commands

\`\`\`bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type check
npx tsc --noEmit

# Lint
npm run lint
\`\`\`

## Performance Tips

- Images are optimized via Next.js Image component
- API responses cached with revalidation
- Search input debounced (300ms)
- Skeleton loaders for perceived performance
- Minimal client-side JavaScript (most is SSR)

## SEO Best Practices Applied

✅ Canonical URLs set correctly  
✅ Meta titles and descriptions  
✅ OpenGraph tags for social sharing  
✅ JSON-LD structured data (Product schema)  
✅ Breadcrumbs for navigation  
✅ Clean, descriptive URLs  
✅ Image alt text  
✅ Fast page loads  
✅ Mobile-responsive  
✅ Crawlable filter state (in URL)  

## Need Help?

- Check `/LAPTOPS-PAGE-README.md` for detailed documentation
- Review API spec in `user_read_only_context/text_attachments/FRONTEND_API_SPEC-brDTD.md`
- Inspect browser console for client-side errors
- Check server logs for API errors
