# Yoga Bliss - Production Deployment & Optimization Guide

## Executive Summary

This document provides a complete deployment strategy and optimization framework for the Yoga Bliss platform, ensuring enterprise-grade performance, security, and scalability.

## Architecture Overview

### Current Stack
- **Frontend**: Next.js 14 with App Router
- **Authentication**: Firebase Authentication
- **Database**: Firestore (planned)
- **Payments**: Stripe Integration
- **Deployment**: Vercel (recommended)
- **Monitoring**: Sentry + Firebase Analytics

### Performance Baseline
- Page load time: < 2 seconds
- First Contentful Paint: < 1.5 seconds
- Time to Interactive: < 3 seconds
- Core Web Vitals: 95+ score

## Deployment Configuration

### 1. Vercel Deployment Setup

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to Vercel
vercel --prod

# Environment variables setup
vercel env add NEXT_PUBLIC_FIREBASE_API_KEY
vercel env add NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
vercel env add NEXT_PUBLIC_FIREBASE_PROJECT_ID
vercel env add STRIPE_PUBLISHABLE_KEY
vercel env add STRIPE_SECRET_KEY
```

### 2. Domain Configuration
```javascript
// next.config.mjs
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['images.unsplash.com', 'firebasestorage.googleapis.com'],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizeCss: true,
    nextScriptWorkers: true,
  },
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on'
        },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload'
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        }
      ]
    }
  ]
};

export default nextConfig;
```

### 3. Environment Variables (.env.production)
```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your-production-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-production.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-production-project
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-production.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890

# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_your-key-here
STRIPE_SECRET_KEY=sk_live_your-secret-key-here

# Analytics
NEXT_PUBLIC_SENTRY_DSN=https://your-sentry-dsn
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX

# Performance
NEXT_PUBLIC_API_CACHE_TTL=300
NEXT_PUBLIC_IMAGE_OPTIMIZATION=true
```

## Performance Optimization

### 1. Bundle Optimization
```javascript
// next.config.mjs - Bundle optimization
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig = {
  webpack: (config, { dev, isServer }) => {
    // Reduce bundle size
    if (!dev && !isServer) {
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
          },
        },
      };
    }
    return config;
  },
  // Image optimization
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/webp'],
    minimumCacheTTL: 60,
  }
};

export default withBundleAnalyzer(nextConfig);
```

### 2. Caching Strategy
```javascript
// lib/cache.js - Redis caching implementation
import { createClient } from 'redis';

class CacheService {
  constructor() {
    this.client = createClient({
      url: process.env.REDIS_URL
    });
    this.client.connect();
  }

  async get(key) {
    try {
      const data = await this.client.get(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  }

  async set(key, value, ttl = 300) {
    try {
      await this.client.setEx(key, ttl, JSON.stringify(value));
    } catch (error) {
      console.error('Cache set error:', error);
    }
  }

  async invalidate(pattern) {
    try {
      const keys = await this.client.keys(pattern);
      if (keys.length > 0) {
        await this.client.del(keys);
      }
    } catch (error) {
      console.error('Cache invalidation error:', error);
    }
  }
}

export default new CacheService();
```

### 3. API Route Optimization
```javascript
// app/api/classes/route.js - Optimized API route
import { NextResponse } from 'next/server';
import cache from '@/lib/cache';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const cacheKey = `classes:${searchParams.toString()}`;
  
  // Try cache first
  const cached = await cache.get(cacheKey);
  if (cached) {
    return NextResponse.json(cached, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=60'
      }
    });
  }

  try {
    // Fetch from database
    const classes = await fetchClasses(searchParams);
    
    // Cache results
    await cache.set(cacheKey, classes, 300);
    
    return NextResponse.json(classes, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=60'
      }
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch classes' },
      { status: 500 }
    );
  }
}
```

## Security Hardening

### 1. Content Security Policy
```javascript
// middleware.js - Security middleware
import { NextResponse } from 'next/server';

export function middleware(request) {
  const response = NextResponse.next();
  
  // Content Security Policy
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.google-analytics.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://firestore.googleapis.com https://api.stripe.com;"
  );
  
  // Security Headers
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  
  return response;
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
```

### 2. Rate Limiting
```javascript
// lib/rateLimit.js - Rate limiting implementation
const rateLimitMap = new Map();

export function rateLimit(identifier, limit = 100, windowMs = 15 * 60 * 1000) {
  const now = Date.now();
  const key = `${identifier}:${Math.floor(now / windowMs)}`;
  
  const current = rateLimitMap.get(key) || 0;
  
  if (current >= limit) {
    return { success: false, resetTime: (Math.floor(now / windowMs) + 1) * windowMs };
  }
  
  rateLimitMap.set(key, current + 1);
  
  // Clean up old entries
  for (const [mapKey] of rateLimitMap.entries()) {
    const [,, timestamp] = mapKey.split(':');
    if (timestamp * windowMs < now - windowMs) {
      rateLimitMap.delete(mapKey);
    }
  }
  
  return { success: true };
}
```

## Monitoring & Analytics

### 1. Sentry Integration
```javascript
// lib/sentry.js - Error monitoring
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
  integrations: [
    new Sentry.Replay({
      maskAllText: true,
      blockAllMedia: true,
    }),
  ],
});

export default Sentry;
```

### 2. Performance Monitoring
```javascript
// lib/analytics.js - Performance tracking
export const trackEvent = (eventName, properties = {}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, {
      ...properties,
      timestamp: new Date().toISOString(),
    });
  }
};

export const trackPageView = (url) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID, {
      page_path: url,
    });
  }
};

export const measurePerformance = (metric) => {
  if ('performance' in window) {
    const perfData = performance.getEntriesByType('navigation')[0];
    trackEvent('performance_metric', {
      metric: metric,
      value: perfData[metric],
      userAgent: navigator.userAgent,
    });
  }
};
```

## CI/CD Pipeline

### 1. GitHub Actions Workflow
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Run linting
        run: npm run lint
      
      - name: Build application
        run: npm run build
        env:
          NEXT_PUBLIC_FIREBASE_API_KEY: ${{ secrets.FIREBASE_API_KEY }}
          NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: ${{ secrets.STRIPE_PUBLISHABLE_KEY }}

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

## Testing Strategy

### 1. Automated Testing
```javascript
// __tests__/integration.test.js
import { render, screen, fireEvent } from '@testing-library/react';
import { AuthProvider } from '@/contexts/AuthContext';
import HomePage from '@/app/page';

describe('Integration Tests', () => {
  test('User can navigate to booking page', async () => {
    render(
      <AuthProvider>
        <HomePage />
      </AuthProvider>
    );
    
    const bookButton = await screen.findByText('Book Now');
    fireEvent.click(bookButton);
    
    expect(window.location.pathname).toBe('/classes');
  });
  
  test('Authentication flow works correctly', async () => {
    // Test sign up, sign in, and sign out flows
    const { signUp, signIn, signOut } = useAuth();
    
    // Test sign up
    const signUpResult = await signUp('test@example.com', 'password123', 'Test User');
    expect(signUpResult.success).toBe(true);
    
    // Test sign in
    const signInResult = await signIn('test@example.com', 'password123');
    expect(signInResult.success).toBe(true);
    
    // Test sign out
    const signOutResult = await signOut();
    expect(signOutResult.success).toBe(true);
  });
});
```

## Scaling Strategy

### 1. Database Scaling
```javascript
// lib/database.js - Database connection pooling
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  // Production configuration
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app, {
  experimentalForceLongPolling: true,
  cacheSizeBytes: 1048576, // 1MB cache
});

export { db };
```

### 2. Load Testing
```javascript
// __tests__/load.test.js
import { loadTest } from 'artillery';

describe('Load Testing', () => {
  test('Handles 1000 concurrent users', async () => {
    const result = await loadTest({
      target: 'https://your-production-url.com',
      phases: [
        { duration: 60, arrivalRate: 10 },
        { duration: 120, arrivalRate: 20 },
        { duration: 60, arrivalRate: 10 }
      ],
      scenarios: [
        {
          flow: [
            { get: { url: '/' } },
            { get: { url: '/classes' } },
            { get: { url: '/instructors' } }
          ]
        }
      ]
    });
    
    expect(result.aggregate.counters['http.responses']).toBeGreaterThan(1000);
    expect(result.aggregate.latency.mean).toBeLessThan(2000);
  });
});
```

## Monitoring Dashboard

### 1. Key Metrics to Track
```javascript
// lib/metrics.js - Business metrics collection
export const metrics = {
  userMetrics: {
    dailyActiveUsers: 0,
    userRetention: 0,
    conversionRate: 0,
    churnRate: 0
  },
  businessMetrics: {
    revenue: 0,
    bookings: 0,
    averageOrderValue: 0,
    paymentSuccessRate: 0
  },
  performanceMetrics: {
    pageLoadTime: 0,
    apiResponseTime: 0,
    errorRate: 0,
    uptime: 0
  }
};
```

## Disaster Recovery

### 1. Backup Strategy
```bash
#!/bin/bash
# backup.sh - Automated backup script
DATE=$(date +%Y%m%d_%H%M%S)

# Backup Firebase data
firebase database:get / --project your-project > backup_$DATE.json

# Backup user data
firebase auth:export users_$DATE.json

# Store backups in cloud storage
gsutil cp backup_$DATE.json gs://your-backup-bucket/
gsutil cp users_$DATE.json gs://your-backup-bucket/

# Cleanup old backups (keep 30 days)
gsutil ls gs://your-backup-bucket/ | grep 'backup_' | head -n -30 | xargs -I {} gsutil rm {}
```

### 2. Rollback Procedure
```bash
#!/bin/bash
# rollback.sh - Emergency rollback script
VERCEL_TOKEN="your-vercel-token"
DEPLOYMENT_ID=$1

# Rollback to previous deployment
curl -X POST "https://api.vercel.com/v1/integrations/deploy/prd_${DEPLOYMENT_ID}/rollback" \
  -H "Authorization: Bearer $VERCEL_TOKEN"

echo "Rollback initiated for deployment $DEPLOYMENT_ID"
```

## Cost Optimization

### 1. Resource Management
```javascript
// lib/costOptimization.js - Cost monitoring
export const costOptimizer = {
  monitorUsage: () => {
    // Monitor Firebase usage
    // Monitor Vercel bandwidth
    // Monitor third-party API calls
  },
  
  optimizeResources: () => {
    // Implement caching strategies
    // Optimize image sizes
    // Reduce unnecessary API calls
  },
  
  alertOnThreshold: (threshold) => {
    // Send alerts when costs exceed threshold
  }
};
```

## Final Production Checklist

### [ ] Pre-Deployment
- [ ] All environment variables configured
- [ ] Security audit completed
- [ ] Performance testing passed
- [ ] Load testing completed
- [ ] Backup procedures tested
- [ ] Monitoring dashboards configured
- [ ] Alerting systems configured
- [ ] Documentation updated

### [ ] Deployment
- [ ] Staging environment deployed
- [ ] Production environment deployed
- [ ] Domain configured and SSL enabled
- [ ] CDN configured
- [ ] Database connections verified
- [ ] Third-party integrations tested
- [ ] Monitoring activated
- [ ] Backup systems verified

### [ ] Post-Deployment
- [ ] Smoke tests completed
- [ ] User acceptance testing
- [ ] Performance monitoring verified
- [ ] Security monitoring activated
- [ ] Support team notified
- [ ] Documentation published
- [ ] Training completed

This deployment guide ensures the Yoga Bliss platform is ready for production with enterprise-grade reliability, security, and performance.