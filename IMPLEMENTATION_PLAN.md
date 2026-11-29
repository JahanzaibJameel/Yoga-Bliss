# Implementation Plan - Remaining Pages for Yoga Bliss

**Date:** 2026-10-22  
**Goal:** Build all missing pages to finalize the project with production-ready, high-fidelity UI/UX

## Current State Analysis
- **Existing:** 6 main pages (home, classes, instructors, dashboard, booking, community), error/loading/not-found
- **Missing:** Many pages referenced in README (AI Coach, VR Yoga, Achievements, Gamification, Wellness, Schedule, Nutrition, Profile, Login/Signup) - but need to prioritize based on actual user flows
- **Design System:** Well-established with Tailwind CSS 4, shadcn-like components, dark mode, Framer Motion

## Priority Missing Pages

### High Priority (Core User Flows)
1. **`/profile`** - User profile management, settings, preferences
2. **`/auth/login`** - Authentication login page
3. **`/auth/signup`** - User registration
4. **`/achievements`** - Gamification badges, progress, leaderboards
5. **`/schedule`** - Calendar/schedule view for classes

### Medium Priority (Enhanced Features)
6. **`/wellness`** - Health tracking, mood, goals
7. **`/nutrition`** - Recipes, meal plans, nutrition tracking
8. **`/ai-coach`** - AI chat interface
9. **`/gamification`** - Points, challenges, rewards

### Low Priority (Advanced)
10. **`/vr-yoga`** - VR experience landing/info page

## Implementation Standards
- **Responsive:** Mobile-first, works on sm/md/lg/xl/2xl
- **Accessibility:** Semantic HTML, ARIA where needed, keyboard navigation
- **Performance:** Optimized images, lazy loading, minimal animations
- **TypeScript:** Fully typed, no `any` where avoidable
- **Components:** Reuse existing UI components
- **Consistency:** Follow existing design patterns
- **Dark Mode:** Support all themes

## Page Specifications

### 1. Profile Page (`/profile`)
**Sections:**
- Profile header (avatar, name, level, stats)
- Personal info form
- Preferences (theme, notifications)
- Privacy & security
- Subscription/billing (if applicable)
- Achievements preview
- Activity history

### 2. Auth Pages (`/auth/login`, `/auth/signup`)
**Login:**
- Email/password form
- Social login buttons (Google, Apple)
- "Remember me", "Forgot password"
- Link to signup
- Form validation UI

**Signup:**
- Name, email, password fields
- Terms & conditions checkbox
- Password strength indicator
- Link to login

### 3. Achievements Page (`/achievements`)
**Sections:**
- Overview stats (total points, badges earned)
- Badge grid with categories (Beginner, Streak, Master)
- Progress tracking
- Leaderboard preview
- Recent achievements

### 4. Schedule Page (`/schedule`)
**Features:**
- Calendar view (month/week/day)
- Upcoming classes list
- Book/cancel functionality
- Filter by instructor/type
- Time slots

### 5. Wellness Page (`/wellness`)
**Sections:**
- Daily check-in (mood, energy, stress)
- Wellness metrics dashboard
- Tips & recommendations
- Goal tracking
- History/charts

### 6. Nutrition Page (`/nutrition`)
**Sections:**
- Recipe grid with filters
- Meal planner
- Nutrition tracker
- Favorites
- Categories

### 7. AI Coach Page (`/ai-coach`)
**Features:**
- Chat interface
- Suggested prompts
- Session history
- Personalized recommendations
- Voice input UI (placeholder)

### 8. Gamification Page (`/gamification`)
**Sections:**
- Points dashboard
- Challenges (daily/weekly)
- Rewards marketplace
- Leaderboard
- Progress bars

### 9. VR Yoga Page (`/vr-yoga`)
**Sections:**
- Hero with VR info
- Available experiences
- Requirements (headset compatibility)
- How it works
- Get started CTA

## Implementation Order
1. Auth pages (login/signup) - needed for user flows
2. Profile page - user management
3. Achievements - gamification
4. Schedule - calendar functionality
5. Wellness & Nutrition - wellness features
6. AI Coach & Gamification - advanced features
7. VR Yoga - info page

## Files to Create
All pages in `src/app/[route]/page.tsx` with proper metadata, client components where needed.
