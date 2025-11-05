# Research & Technical Decisions: AI Prompt Management Library

**Date**: 2025-11-05 | **Phase**: 0 (Research & Technical Foundation)

---

## Executive Summary

This project uses an **existing, pre-configured technology stack** established by the repository setup. All major technical decisions have been made and validated through working Next.js 15 configuration. **No research unknowns - ready to proceed to implementation.**

---

## Technology Stack (Confirmed)

### Framework & Runtime
- **Next.js**: 15.5.3
- **React**: 19.1.0
- **TypeScript**: 5.x (strict mode)
- **Node.js**: 18+ (inferred from Next.js 15 requirement)

### UI & Styling
- **CSS Framework**: Tailwind CSS 4
- **Component Library**: shadcn/ui (Tailwind-based, headless)
- **Icons**: Lucide React (consistent, lightweight icon set)
- **Utility**: clsx + tailwind-merge (conditional styling)

### Build & Development
- **Build Tool**: Turbopack (native to Next.js 15, fast rebuilds)
- **Package Manager**: npm (from package-lock.json) or pnpm (from pnpm-lock.yaml)
- **Dev Server**: Next.js dev server with hot reload

### Testing & Quality
- **E2E Testing**: Playwright 1.55.0 (already configured)
- **Linting**: ESLint 9.x with Next.js config
- **Code Formatting**: Prettier (via ESLint config)

### Data & Storage
- **Storage**: Browser localStorage API (no backend, client-side only)
- **Data Format**: JSON serialization
- **No Database**: POC scope - all state in memory/localStorage

---

## Decision Rationale

### Why Next.js 15?
✓ **Already configured** - eliminates setup time
✓ **App Router** - modern file-based routing, Server Components for efficiency
✓ **Turbopack** - faster than Webpack, faster iterations
✓ **React 19** - latest React features, best performance
✓ **Built-in optimizations** - image optimization, code splitting, etc.
✓ **TypeScript support** - first-class, strict mode ready

### Why Tailwind CSS + shadcn/ui?
✓ **Already installed** - Tailwind CSS 4 in package.json
✓ **Rapid development** - utility-first approach for quick UI building
✓ **shadcn/ui configured** - pre-built accessible components (components.json present)
✓ **Minimal CSS** - focus developer effort on business logic
✓ **Responsive by default** - works across all modern browsers

### Why React Hooks + localStorage?
✓ **No external state library needed** - useState/useEffect sufficient for POC scope
✓ **Custom hooks** - encapsulate logic (usePrompts, useFilters)
✓ **localStorage** - simple persistence, no backend required
✓ **Lightweight** - minimal bundle impact
✓ **Proven pattern** - well-documented, widely used

### Why Playwright for Testing?
✓ **Already configured** - playwright.config.ts present, no setup needed
✓ **E2E focus** - tests real browser interactions
✓ **Modern** - supports modern web features (copy-to-clipboard, localStorage)
✓ **Cross-browser** - test in Chrome, Firefox, Safari, Edge

---

## Architecture Decisions

### Client-Side Only (No Backend)
**Decision**: Single-page app with browser storage

**Rationale**:
- POC scope: 15-20 prompts, single user
- localStorage can handle 5-10MB easily
- No server infrastructure needed for POC
- Easier iteration and faster development
- Can add backend later if scaling post-POC

**Trade-offs**:
- Data not synced across devices
- No real-time collaboration (acceptable for POC)
- Browser privacy mode loses data (acceptable for POC)

### React Server Components + Client Components
**Decision**: Use Next.js App Router with mixed SSR/Client rendering

**Rationale**:
- Layouts rendered as Server Components (efficient)
- Interactive features as Client Components (use 'use client')
- Minimal JavaScript shipped to browser
- Better SEO than full SPA

**Components as Client Components** (use 'use client'):
- PromptLibrary (main container, state management)
- SearchBar (real-time input handling)
- TagFilter (click handlers)
- PromptList (conditional rendering)

**Components as Server Components**:
- Root layout (static HTML structure)
- Static metadata/head tags

### Custom React Hooks for State
**Decision**: usePrompts() and useFilters() custom hooks

**Rationale**:
- Encapsulates business logic (search, filtering, persistence)
- Reusable across components
- Easier testing than component state scattered everywhere
- localStorage sync handled in one place

**Hook Structure**:
```typescript
// usePrompts: manages prompt data + localStorage sync
const { prompts, addPrompt, updatePrompt, deletePrompt, initializeDefaults } = usePrompts()

// useFilters: manages search + tag filter state
const { searchTerm, activeTag, setSearchTerm, setActiveTag, clearFilters } = useFilters()

// Utility: pure function for filtering
const filtered = filterPrompts(prompts, searchTerm, activeTag)
```

---

## Data Model Overview

### Prompt Entity
```typescript
interface Prompt {
  id: string                    // UUID v4
  title: string                 // Required, must not be empty
  description: string           // Summary of prompt
  content: string               // Full prompt text
  tags: string[]                // Category labels (zero or more)
  createdAt: string             // ISO 8601 timestamp
  updatedAt: string             // ISO 8601 timestamp
}
```

### Tag Entity
```typescript
interface Tag {
  name: string                  // Unique tag identifier
  usageCount: number            // Derived: count of prompts with this tag
}
```

### Relationships
- One prompt has many tags (zero or more)
- Tags are shared across prompts
- Tags are derived from prompts (no separate tag creation workflow)

---

## Performance & Constraints

### Performance Targets (from spec)
- ✓ Search/filter: <200ms per keystroke (easily met with <20 items)
- ✓ Tag filtering: instant (in-memory operation)
- ✓ Full workflow: <2 minutes (simple UI, no complex workflows)

### Bundle Size Target
- Next.js App: ~50KB (optimized)
- React 19: ~42KB
- Tailwind CSS: ~50KB (production)
- shadcn/ui components: ~20KB (used components only)
- Application code: ~100KB
- **Total: ~260KB gzipped** (well under any reasonable budget)

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- All support: ES2020, localStorage, fetch API, AbortController

### Offline Capability
- localStorage persists data across sessions
- No network calls required for core functionality
- Works fully offline (except no new seed data injection)

---

## Development Environment

### Local Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run E2E tests
npx playwright test

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Files to Create
```
src/
├── app/
│   ├── page.tsx              # Main library page
│   ├── layout.tsx            # Update root layout
│   └── globals.css           # Update global styles
├── components/
│   ├── PromptLibrary.tsx     # Main container
│   ├── SearchBar.tsx
│   ├── TagFilter.tsx
│   ├── PromptList.tsx
│   ├── PromptCard.tsx
│   └── PromptDetail.tsx
├── lib/
│   ├── storage.ts            # localStorage service
│   ├── prompts.ts            # Business logic
│   ├── seedData.ts           # Pre-seeded data
│   └── utils.ts
├── hooks/
│   ├── usePrompts.ts
│   └── useFilters.ts
└── types/
    └── index.ts              # TypeScript types

tests/
└── e2e/
    ├── library.spec.ts
    ├── search.spec.ts
    └── filters.spec.ts
```

---

## Testing Strategy

### Unit Testing (Deferred - not in POC scope)
- Business logic tests (search, filter, validation)
- Can be added post-POC if needed

### Integration Testing (Deferred - not in POC scope)
- Component interaction tests
- Can be added post-POC if needed

### E2E Testing (Playwright - in scope)
**Test Coverage**:
1. **Search Functionality**
   - Type keyword, verify results filter
   - Clear search, verify all prompts reappear
   - No results for invalid search

2. **Tag Filtering**
   - Click tag, verify filtering
   - Click same tag, verify filter clears
   - Switch tags, verify filter updates

3. **Prompt Viewing**
   - Click prompt card, verify detail view opens
   - Copy button works
   - Close detail, return to list

4. **Data Persistence**
   - Refresh page, verify data persists
   - Update prompt, refresh, verify update persists

---

## All Research Complete

✓ No unknowns remaining
✓ Tech stack fully defined and ready
✓ Data model outlined
✓ Architecture decisions documented
✓ Development environment prepared
✓ Testing strategy established

**Ready for Phase 1: Data Model & Contracts Definition**
