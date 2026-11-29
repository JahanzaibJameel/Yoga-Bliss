# Deployment Guide

## Prerequisites
- Node.js 18+
- npm 11+
- A hosting provider that supports Next.js 16 (Vercel, Netlify, Railway, etc.)

## Environment Setup
Create environment variables in your deployment platform:

```env
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_API_URL=https://your-api-domain.com
```

## Build & Deploy

### Vercel (Recommended)
1. Import the repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `.next` (automatic)
4. Add environment variables
5. Deploy

### Manual Deployment
```bash
npm ci
npm run build
npm start
```

## Post-Deployment Checklist
- [ ] Verify CSP headers are present
- [ ] Test all routes load correctly
- [ ] Check security headers
- [ ] Run Lighthouse audit
- [ ] Verify no console errors
- [ ] Test on mobile devices

## Security Considerations
- The application uses a vendored patched `braces` package for DoS protection
- CSP is configured in `src/middleware.ts`
- Ensure environment variables are not exposed in client-side code
- Keep dependencies updated with `npm audit`
