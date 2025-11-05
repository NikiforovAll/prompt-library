# Implementation Plan: AI Prompt Management Library

**Branch**: `001-prompt-library` | **Date**: 2025-11-05 | **Spec**: [../spec.md](../spec.md)
**Input**: Feature specification from `/specs/001-prompt-library/spec.md`

## Summary

A web-based prompt management application for IT professionals to organize and discover AI prompt templates using keyword search and tag-based filtering. The POC comes pre-seeded with 15-20 IT-focused prompt templates and uses browser localStorage for persistence. Built on existing Next.js 15 + React 19 + Tailwind CSS + shadcn/ui stack. Core functionality includes real-time keyword search, tag filtering, and prompt viewing with copy-to-clipboard capability.

## Technical Context

**Language/Version**: TypeScript 5 with React 19.1.0
**Primary Framework**: Next.js 15.5.3 (App Router with Turbopack)
**UI Framework**: Tailwind CSS 4 with shadcn/ui components
**Icons**: Lucide React
**Storage**: Browser localStorage (client-side only, no backend)
**Testing**: Playwright 1.55.0 (E2E tests)
**Target Platform**: Modern web browsers (Chrome, Firefox, Safari, Edge)
**Build Tool**: Turbopack (built-in to Next.js 15)
**Performance Goals**: Search/filter results within 200ms, UI responsive at 60 fps
**Constraints**: Optimize for Core Web Vitals, offline capable
**Scale/Scope**: POC with 15-20 pre-seeded prompts, single-user, ~5 routes/pages

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

No constitution file exists yet - this is the first feature. Baseline technical decisions already made by existing repo setup (Next.js 15 selected). No violations.

## Project Structure

### Documentation (this feature)

```text
specs/001-prompt-library/
├── spec.md              # Feature specification (completed)
├── plan.md              # This file (/speckit.plan output)
├── research.md          # Phase 0: Tech decisions (completed, no research needed)
├── data-model.md        # Phase 1: Data entities and contracts
├── quickstart.md        # Phase 1: Setup and development guide
├── contracts/           # Phase 1: Data structures and interfaces
├── checklists/
│   └── requirements.md  # Spec validation checklist
└── tasks.md             # Phase 2: Implementation tasks (/speckit.tasks output)
```

### Source Code (existing Next.js 15 structure)

```text
src/
├── app/
│   ├── layout.tsx                    # Root layout with Tailwind setup
│   ├── page.tsx                      # Main library page (homepage)
│   ├── globals.css                   # Global Tailwind styles
│   └── favicon.ico
│
├── components/
│   ├── PromptLibrary.tsx             # Main container (Client Component)
│   ├── SearchBar.tsx                 # Real-time search input
│   ├── TagFilter.tsx                 # Tag button filter bar
│   ├── PromptList.tsx                # Filtered prompt list display
│   ├── PromptCard.tsx                # Individual prompt card
│   ├── PromptDetail.tsx              # Full prompt view modal/page
│   └── ui/                           # shadcn/ui components (generated)
│
├── lib/
│   ├── storage.ts                    # localStorage service functions
│   ├── prompts.ts                    # Search/filter business logic
│   ├── seedData.ts                   # 15-20 pre-seeded IT prompts
│   └── utils.ts                      # Helper functions
│
├── hooks/
│   ├── usePrompts.ts                 # Custom hook: prompt state + localStorage sync
│   └── useFilters.ts                 # Custom hook: search/tag filter state
│
└── types/
    └── index.ts                      # TypeScript types (Prompt, Tag)

tests/
├── e2e/
│   ├── library.spec.ts               # Main feature tests
│   └── search.spec.ts                # Search functionality
│   └── filters.spec.ts               # Tag filtering tests

public/
├── favicon.ico
└── (next.js public assets)

Configuration Files (root):
├── package.json                      # Dependencies and scripts
├── next.config.ts                    # Next.js configuration
├── tsconfig.json                     # TypeScript configuration
├── tailwind.config.ts                # Tailwind CSS configuration
├── postcss.config.mjs                # PostCSS configuration
├── playwright.config.ts              # Playwright E2E test configuration
├── eslint.config.mjs                 # ESLint configuration
└── components.json                   # shadcn/ui configuration
```

**Structure Decision**: Leverage existing Next.js 15 App Router setup. Use React Server Components for layout efficiency (page.tsx), Client Components (use 'use client') for interactive UI. All state managed with custom React hooks + localStorage. shadcn/ui provides pre-styled accessible components. No backend API needed for POC - data lives in browser.

## Complexity Tracking

No violations - straightforward POC scope with clear boundaries.

---

## Phase 0: Technical Decisions (Complete)

### Tech Stack Confirmed from Repository

All technology choices are established and ready:

1. ✓ **Framework**: Next.js 15.5.3 with App Router
2. ✓ **React**: Version 19.1.0 with modern hooks
3. ✓ **Language**: TypeScript 5 (strict mode)
4. ✓ **UI**: Tailwind CSS 4 + shadcn/ui components
5. ✓ **Icons**: Lucide React for consistent icon set
6. ✓ **Build**: Turbopack (fast rebuilds in dev)
7. ✓ **Testing**: Playwright configured for E2E tests
8. ✓ **Storage**: localStorage API (no external dependencies)

### No Research Needed

- Technology stack is finalized (not a blocker)
- All decisions documented in package.json and config files
- Development environment is ready

---

## Phase 1: Design & Contracts

### To Be Generated

1. **data-model.md**: Entity definitions for Prompt and Tag
2. **contracts/**: Data structures and interfaces
3. **quickstart.md**: Development setup and local testing guide
4. Agent context update with Next.js 15 stack specifics

### Data Model Preview

**Prompt Entity**:
- `id` (uuid): Unique identifier
- `title` (string, required): Prompt name
- `description` (string): Summary of what prompt does
- `content` (string): Full prompt text/template
- `tags` (string[]): Category labels
- `createdAt` (ISO string): Creation timestamp
- `updatedAt` (ISO string): Last modified timestamp

**Tag Entity**:
- `name` (string): Unique tag identifier
- `usageCount` (number, derived): Number of prompts with this tag

### Contracts Preview

localStorage format:
```typescript
interface PromptLibraryState {
  version: 1,
  prompts: Prompt[],
  lastSync: ISO8601Timestamp
}
```

Custom React hooks will provide:
```typescript
usePrompts() → { prompts, loading, error }
useFilters() → { searchTerm, activeTag, setSearchTerm, setActiveTag }
filterPrompts(prompts, search, tag) → Prompt[]
```

---

## Next Steps

1. ✓ Phase 0: Complete (no unknowns, tech stack ready)
2. → Phase 1: Run design phase to generate data-model.md, contracts/, quickstart.md
3. → Phase 2: Run `/speckit.tasks` to generate detailed implementation tasks

**Ready to proceed to Phase 1 data model and contracts definition.**
