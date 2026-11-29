# Project Summary

## Current State
Yoga Bliss is a full-featured Next.js 16 application for yoga practice, classes, community, and wellness tracking. The project has been upgraded to Next.js 16.4.2 with React 19.2.0.

## Tech Stack
- **Framework**: Next.js 16.4.2 (App Router, Turbopack)
- **Language**: TypeScript 5.9
- **Styling**: Tailwind CSS 4
- **State**: Zustand 5.0, React Context
- **Animations**: Framer Motion 12
- **Testing**: Jest 30, React Testing Library
- **Security**: Custom middleware with CSP

## Recent Changes
- Upgraded Next.js and eslint-config-next to 16.4.2
- Added npm workspaces support for local packages
- Vendored and patched `braces@3.0.4` to mitigate CVE-2026-93687 (stack overflow via deep nesting)
- Hardened CSP in middleware with nonce-based scripts (dev-only unsafe-eval)
- All tests passing (7/7), build successful, lint clean, `npm audit` shows 0 vulnerabilities

## Key Features
- AI Yoga Coach, VR Yoga experiences
- Class booking and scheduling
- Community hub and gamification
- Wellness tracking and nutrition
- Instructor profiles and dashboard

## Development
```bash
npm install
npm run dev
npm run build
npm run lint
npm test
```
