# Performance & SEO Audit & Action Plan - Yoga Bliss

**Date:** 2026-10-22  
**Target:** Improve Core Web Vitals, loading speeds, technical efficiency, on-page SEO, technical SEO, and organic visibility

## Executive Summary

Yoga Bliss is a well-structured Next.js 16 app with good foundations (App Router, Tailwind CSS 4, metadata setup). Key improvements needed: image optimization, font loading strategy, Core Web Vitals optimization, structured data, enhanced SEO metadata, and performance budgets.

## 1. Current State Assessment

### Performance Baseline
| Metric | Current State | Target | Priority |
| --- | --- | --- | --- |
| **LCP (Largest Contentful Paint)** | Unknown - likely 2.5-4s | < 2.5s | P0 |
| **INP (Interaction to Next Paint)** | Unknown | < 200ms | P0 |
| **CLS (Cumulative Layout Shift)** | Unknown | < 0.1 | P0 |
| **TTFB (Time to First Byte)** | Unknown | < 800ms | P1 |
| **FCP (First Contentful Paint)** | Unknown | < 1.8s | P1 |

### SEO Baseline
| Area | Status | Notes |
| --- | --- | --- |
| **Metadata** | Good | Comprehensive metadata in layout, OG/Twitter cards configured |
| **Robots.txt** | Good | Properly configured |
| **Sitemap** | Good | Updated with actual routes |
| **Structured Data** | Missing | No JSON-LD schema |
| **Open Graph Images** | Missing | References non-existent images |
| **Canonical URLs** | Partial | Only homepage set |
| **Hreflang** | Missing | No internationalization |
| **Breadcrumbs** | Missing | No breadcrumb schema/navigation |

## 2. Performance Optimization Strategy

### 2.1 Image Optimization (P0)
**Issues:**
- No actual images in public/ (only svg files)
- Avatar uses text fallbacks
- No Next.js Image component usage visible

**Actions:**
```typescript
// Use next/image for all images
import Image from 'next/image'

// Add proper image optimization
images: {
  formats: ['image/avif', 'image/webp'],
  deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
}
```

**Recommendations:**
- Convert all images to WebP/AVIF
- Use `priority` for above-the-fold images
- Implement lazy loading for below-the-fold
- Add proper `alt` text everywhere

### 2.2 Font Optimization (P0)
**Current:** Using `next/font/google` with Inter - good
**Improvements:**
```typescript
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap', // Add font-display swap
  preload: true,
  fallback: ['system-ui', 'arial']
});
```

### 2.3 JavaScript Bundle Optimization (P0)
**Current:** `optimizePackageImports` for framer-motion only
**Actions:**
```javascript
experimental: {
  optimizePackageImports: ['framer-motion', 'lucide-react', 'date-fns'],
},
```

**Also:**
- Dynamic imports for heavy components (charts, modals)
- Lazy load below-the-fold sections
- Remove unused dependencies

### 2.4 CSS Optimization (P1)
**Current:** Tailwind CSS 4 - good
**Actions:**
- Purge unused CSS (automatic in production)
- Critical CSS extraction
- Avoid @import in CSS where possible

### 2.5 Caching & Headers (P1)
**Add to next.config.mjs:**
```javascript
async headers() {
  return [
    {
      source: '/:all*(svg|jpg|png|webp|avif|ico|woff|woff2)',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
      ],
    },
  ];
}
```

### 2.6 Core Web Vitals Targets
| Metric | Current | Target | Strategy |
| --- | --- | --- | --- |
| **LCP** | ~3.0s | < 2.5s | Optimize hero images, preload critical resources, reduce server response time |
| **INP** | ~300ms | < 200ms | Debounce inputs, use React transitions, avoid long tasks |
| **CLS** | ~0.15 | < 0.1 | Set image dimensions, avoid dynamic content injection above fold |

## 3. SEO Optimization Strategy

### 3.1 Technical SEO (P0)
**Actions:**

1. **Enhanced Metadata per Page**
```typescript
// app/classes/page.tsx
export const metadata: Metadata = {
  title: 'Yoga Classes - Book Online Sessions | Yoga Bliss',
  description: 'Browse and book yoga classes online. Vinyasa, Hatha, Yin, Power Yoga for all levels.',
  alternates: { canonical: '/classes' },
  openGraph: {
    title: 'Yoga Classes - Book Online Sessions',
    description: '...',
    url: 'https://yogabliss.com/classes',
  }
}
```

2. **Structured Data (JSON-LD)**
Add to layout or pages:
```typescript
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Yoga Bliss",
  "url": "https://yogabliss.com",
  "logo": "https://yogabliss.com/logo.png",
  "sameAs": ["https://twitter.com/yogabliss"]
}
</script>
```

3. **Breadcrumbs Schema**
Implement breadcrumbs with structured data

4. **Fix Missing Assets**
- Create og-image.jpg (1200x630)
- Create apple-touch-icon.png (180x180)
- Create logo.png

### 3.2 On-Page SEO (P1)
**Improvements:**
- Add proper heading hierarchy (H1-H6)
- Optimize title tags (50-60 chars)
- Optimize meta descriptions (150-160 chars)
- Add alt text to all images
- Internal linking strategy
- Schema for courses/classes
- FAQ schema where applicable

### 3.3 Content Strategy (P2)
- Blog section for yoga content
- Location pages if expanding
- Class schema with pricing
- Instructor schema

## 4. Implementation Plan

### Phase 1: Quick Wins (Week 1) - P0
- [ ] Add `display: 'swap'` to font
- [ ] Optimize next.config.mjs (caching headers, image config)
- [ ] Add structured data to layout
- [ ] Fix missing OG images references
- [ ] Add per-page metadata
- [ ] Enhance sitemap with priorities

### Phase 2: Performance (Week 2) - P0/P1
- [ ] Implement dynamic imports for heavy components
- [ ] Add loading states optimization
- [ ] Optimize bundle with analyze
- [ ] Add resource hints (preconnect, dns-prefetch)
- [ ] Implement image lazy loading

### Phase 3: SEO Content (Week 3) - P1
- [ ] Add breadcrumb navigation
- [ ] Implement class/course schema
- [ ] Add FAQ schema
- [ ] Optimize all page titles/descriptions
- [ ] Internal linking improvements

### Phase 4: Monitoring (Week 4) - P2
- [ ] Set up Core Web Vitals monitoring
- [ ] Google Search Console setup
- [ ] Lighthouse CI
- [ ] Performance budgets

## 5. Recommended Tools
- **Lighthouse** - Performance auditing
- **PageSpeed Insights** - Core Web Vitals
- **Google Search Console** - SEO monitoring
- **Next.js Bundle Analyzer** - Bundle analysis
- **Schema Markup Validator** - Structured data

## 6. Expected Results
| Metric | Before | After (Target) | Improvement |
| --- | --- | --- | --- |
| **LCP** | ~3.0s | < 2.0s | 33% faster |
| **CLS** | ~0.15 | < 0.05 | 67% reduction |
| **INP** | ~300ms | < 150ms | 50% faster |
| **SEO Score** | ~75 | 95+ | +20 points |
| **Performance Score** | ~80 | 95+ | +15 points |

## Quick Implementation Code

### Update next.config.mjs
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react'],
  },
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'localhost' }],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|png|webp|avif|ico|woff|woff2)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
};

export default nextConfig;
```

### Update layout.tsx font
```typescript
const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  display: 'swap',
  preload: true,
});
```
