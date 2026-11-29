# Frontend Architecture & Design Patterns

> **Last updated:** 2026-10-21  
> **Stack:** Next.js 16.4.2 (App Router) · React 19.2.0 · TypeScript 5.9 · Tailwind CSS 4

## 1) Architecture Overview

```
src/
├── app/                    # App Router (pages, layouts, routes)
│   ├── layout.tsx         # Root layout, fonts, metadata, theme script
│   ├── page.tsx           # Homepage
│   ├── (routes)/          # Feature routes
│   └── error/loading/not-found
├── components/            # Reusable UI components
│   ├── layout/           # App shell (Header, Footer, LayoutWrapper)
│   └── ui/               # Design system primitives & patterns
├── hooks/                # Custom React hooks
├── lib/                  # Utilities, store, helpers
└── middleware.ts         # Edge middleware (CSP, headers)
```

**Principles:**
- **Server Components by default** - Client components only where interactivity needed
- **Component composition** - Small, focused, reusable components
- **Type safety** - Strict TypeScript throughout
- **Mobile-first** - Responsive design with Tailwind breakpoints
- **Performance-first** - Optimized fonts, lazy loading, minimal JS

## 2) Component Design System

### Design Tokens (globals.css)
| Token Category | Usage |
| --- | --- |
| **Colors** | CSS variables for light/dark themes, semantic color system |
| **Typography** | Inter font family, responsive scale |
| **Spacing** | Consistent spacing scale via Tailwind |
| **Borders/Radii** | Rounded corners, consistent border styles |
| **Shadows** | Elevation system for cards/modals |
| **Transitions** | Smooth animations and micro-interactions |

### Component Patterns

#### Button Component
```tsx
// Variants: primary, secondary, outline, ghost, destructive
// Sizes: sm, md, lg, icon
// Features: loading states, disabled states, asChild support
```

#### Card Component
- Consistent padding, border radius, shadows
- Hover effects for interactive cards
- Flexible composition (CardHeader, CardContent, CardFooter)

#### Form Primitives
- `Input` with focus states and accessibility
- Consistent styling across forms
- Error state support

#### Feedback Components
- `Toast` for notifications
- `Modal` for dialogs/overlays
- `Alert` patterns via cards/badges
- `Skeleton` for loading states
- `EmptyState` for zero-data scenarios

## 3) State Management

### Zustand Store (`lib/store.ts`)
```typescript
// Global app state management
// Theme persistence
// UI state (modals, sidebars, etc.)
// User preferences
```

**Pattern:** Minimal global state, prefer local state where possible. Use Zustand for cross-component state that doesn't belong in URL or server state.

### React Context
- `ThemeProvider` - Theme context for dark/light/system
- `ErrorBoundary` - Error context for graceful failures

### Custom Hooks
| Hook | Purpose | Usage |
| --- | --- | --- |
| `useTheme()` | Access and toggle theme | Theme-aware components |
| `useIsClient()` | Prevent hydration mismatches | Client-only rendering |

## 4) Routing & Data Flow

### App Router Structure
- **Layout nesting** - Shared UI via `layout.tsx`
- **Loading states** - `loading.tsx` for route transitions
- **Error handling** - `error.tsx` for route-level errors
- **Not found** - `not-found.tsx` for 404s

### Navigation
- **Header** - Primary navigation with active states
- **Footer** - Secondary navigation and links
- **Programmatic navigation** - `useRouter()` where needed

## 5) Performance Optimizations

| Optimization | Implementation |
| --- | --- |
| **Font Loading** | `next/font/google` with Inter, optimized loading |
| **Code Splitting** | Automatic route-based splitting via App Router |
| **Image Optimization** | Next.js Image component ready |
| **CSS** | Tailwind CSS with purging, minimal CSS bundle |
| **Animations** | Framer Motion with performance-conscious animations |
| **Bundle Size** | Tree-shaking, minimal dependencies |
| **Turbopack** | Fast dev builds and HMR |

## 6) Accessibility (a11y)

| Feature | Status | Notes |
| --- | --- | --- |
| **Semantic HTML** | ✅ | Proper heading hierarchy, landmarks |
| **Keyboard Navigation** | ✅ | Focusable elements, keyboard-accessible modals/dropdowns |
| **ARIA Attributes** | Partial | Can be enhanced for complex components |
| **Color Contrast** | ✅ | Theme-aware with sufficient contrast |
| **Focus Management** | Partial | Modal focus trap can be improved |
| **Screen Reader** | Partial | Add more ARIA labels where needed |

## 7) Responsive Design

### Breakpoints (Tailwind defaults)
| Breakpoint | Min Width | Usage |
| --- | --- | --- |
| `sm` | 640px | Mobile landscape, small tablets |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops, desktops |
| `xl` | 1280px | Large desktops |
| `2xl` | 1536px | Extra large screens |

**Approach:** Mobile-first, responsive grids, flexible layouts, touch-friendly targets.

## 8) TypeScript Patterns

```typescript
// Component props with proper typing
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

// Type-safe store
interface AppState {
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: AppState['theme']) => void;
}
```

## 9) Development Workflow

```bash
# Development
npm run dev          # Start dev server with Turbopack

# Quality checks
npm run lint         # ESLint
npm run type-check   # TypeScript check (implicit in build)

# Testing
npm test             # Jest unit tests
npm run test:watch   # Watch mode
npm run test:coverage # Coverage report

# Production
npm run build        # Build for production
npm start            # Start production server
```

## 10) Future Enhancements (Frontend)

### High Priority
- [ ] **Form Validation** - React Hook Form + Zod integration
- [ ] **Data Fetching** - TanStack Query for client-side data fetching
- [ ] **Authentication UI** - Login/signup forms, protected routes
- [ ] **Image Optimization** - Use next/image throughout
- [ ] **Accessibility Audit** - Improve ARIA, focus management, keyboard nav

### Medium Priority
- [ ] **Animation Library** - More sophisticated animations
- [ ] **Component Storybook** - Component documentation and testing
- [ ] **Internationalization** - i18n support (next-intl)
- [ ] **PWA Support** - Service worker, offline capabilities
- [ ] **Advanced Theming** - Custom color palettes

### Nice to Have
- [ ] **3D/VR UI** - Enhanced VR yoga interface components
- [ ] **Real-time Features** - WebSocket integration for community
- [ ] **Charts/Analytics** - Data visualization for dashboard
- [ ] **Calendar Component** - Enhanced scheduling UI
- [ ] **Payment UI** - Stripe Elements integration
