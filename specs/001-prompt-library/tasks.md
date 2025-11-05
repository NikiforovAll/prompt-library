# Implementation Tasks: AI Prompt Management Library

**Branch**: `001-prompt-library` | **Date**: 2025-11-05
**Spec**: [spec.md](spec.md) | **Plan**: [plan.md](plan.md) | **Data Model**: [data-model.md](data-model.md)

---

## Overview

This document breaks down the AI Prompt Management Library into independently executable tasks organized by user story priority. Each task is specific enough for implementation without additional context.

**Total Tasks**: 28 tasks across 5 phases
**MVP Scope**: User Stories 1 & 2 (Phase 3 & 4) - Search & Tag Filtering
**POC Scope**: All 3 user stories (Phase 3, 4, & 5)

---

## Execution Strategy

### MVP-First Approach
1. **Phase 1**: Setup (foundational)
2. **Phase 2**: Foundational (data + hooks)
3. **Phase 3**: User Story 1 (Search) - **SHIP HERE FOR MVP**
4. **Phase 4**: User Story 2 (Tag Filtering) - **Completes core functionality**
5. **Phase 5**: User Story 3 (View Details) - Enhancement

### Parallel Opportunities
- **Within Phase 2**: T004-T007 can be parallelized (different files, no dependencies)
- **Within Phase 3**: T009-T012 can be parallelized (independent components)
- **Within Phase 4**: T015-T018 can be parallelized (independent components)
- **Within Phase 5**: T022-T025 can be parallelized (independent components)

### Dependencies

```
Phase 1: Setup
    ↓
Phase 2: Foundational (usePrompts hook, useFilters hook, seed data)
    ↓
Phase 3: User Story 1 (Search) [P1]
    ↓
Phase 4: User Story 2 (Tag Filtering) [P1] (depends on Phase 3)
    ↓
Phase 5: User Story 3 (View Details) [P2] (independent from P1/P2)
    ↓
Phase 6: E2E Testing & Polish
```

---

## Phase 1: Setup & Infrastructure

**Goal**: Initialize project structure and configuration
**Estimated Time**: 0.5 hours
**Status**: Ready to start

### Setup Tasks

- [X] T001 Create `src/app/page.tsx` as root page component returning PromptLibrary container

- [X] T002 Create `src/app/layout.tsx` with root layout including Tailwind setup and metadata

- [X] T003 Update `src/app/globals.css` to include Tailwind CSS directives

---

## Phase 2: Foundational Data & State Management

**Goal**: Implement core data layer and state management hooks
**Estimated Time**: 3 hours
**Status**: Blocked by Phase 1
**Note**: All Phase 2 tasks can be parallelized (different files, no inter-dependencies)

### Types & Interfaces

- [X] T004 [P] Create `src/types/index.ts` with Prompt, Tag, and storage types from contracts

### Seed Data

- [X] T005 [P] Create `src/lib/seedData.ts` with 15-20 IT-focused prompt templates (code review, bug reports, architecture, API docs, retrospectives, incidents, database, devops, security, etc.)

### Storage Service

- [X] T006 [P] Create `src/lib/storage.ts` implementing localStorage service with methods: `loadPrompts()`, `savePrompts()`, `clearStorage()`, `hasData()`

### Business Logic

- [X] T007 [P] Create `src/lib/prompts.ts` implementing filtering logic: `filterBySearch()`, `filterByTag()`, `filterPrompts()`, `extractTags()`, `validatePrompt()`, `createPrompt()`, `updatePrompt()`

### Custom Hooks

- [X] T008 Create `src/hooks/usePrompts.ts` custom hook that:
  - Manages prompt state (useState)
  - Loads from localStorage on mount or initializes with seed data (useEffect)
  - Syncs to localStorage on changes (useEffect)
  - Exports: prompts, loading, error, addPrompt, updatePrompt, deletePrompt, initializeDefaults
  - Handles validation and error states

- [X] T009 Create `src/hooks/useFilters.ts` custom hook that:
  - Manages searchTerm and activeTag state (useState)
  - Exports: searchTerm, activeTag, setSearchTerm, setActiveTag, clearFilters
  - Implements toggle logic for tag (clicking same tag deselects it)

### Utilities

- [X] T010 Create `src/lib/utils.ts` with helper functions: UUID generation, timestamp formatting, validation helpers

---

## Phase 3: User Story 1 - Search Prompts by Keywords (P1)

**Goal**: Users can search prompts by typing keywords; results filter in real-time
**Acceptance Criteria**:
- Search bar displays and accepts input
- Results update as user types (within 200ms)
- Search matches title and description (case-insensitive)
- Clearing search shows all prompts
- No results shows empty state
- Results maintain original order

**Independent Test**: Load page with seed data → type "retrospective" → verify only retrospective prompts appear

**Estimated Time**: 2.5 hours
**Status**: Blocked by Phase 2

### Components (Can parallelize T011-T014)

- [X] T011 [P] [US1] Create `src/components/SearchBar.tsx` component:
  - Input field with placeholder "Search prompts..."
  - onChange handler calls setSearchTerm from useFilters hook
  - Clear button that resets search
  - Styling with Tailwind (flex, gap, padding, border, rounded)

- [X] T012 [P] [US1] Create `src/components/PromptList.tsx` component:
  - Receives prompts array and filtered results
  - Maps over filtered prompts rendering PromptCard for each
  - Shows "No prompts found" message when empty
  - Handles onClick to show prompt details

- [X] T013 [P] [US1] Create `src/components/PromptCard.tsx` component:
  - Displays prompt title, description excerpt, and tag list
  - onClick handler to show full details
  - Hover state with cursor pointer and shadow
  - Truncate description to 100 chars with ellipsis

- [X] T014 [P] [US1] Create `src/components/PromptLibrary.tsx` main container component:
  - Uses usePrompts and useFilters hooks
  - Renders: SearchBar → PromptList with filterPrompts(prompts, searchTerm, null)
  - 'use client' directive (interactive component)
  - Tailwind styling: flex column, gap-4, p-4

### Integration for US1

- [X] T015 [US1] Update `src/app/page.tsx` to import and render PromptLibrary component

- [X] T016 [US1] Test search functionality manually in browser:
  - Type keyword in search bar → verify prompts filter
  - Type no-match keyword → verify empty state
  - Clear search → verify all prompts reappear
  - Verify search is case-insensitive

---

## Phase 4: User Story 2 - Filter Prompts by Tags (P1)

**Goal**: Users can click tag buttons to filter prompts by category; only one tag active at time
**Acceptance Criteria**:
- Tag buttons display for all unique tags in prompts
- Clicking tag filters to prompts with that tag
- Active tag button shows selected state
- Clicking same tag again deselects it
- Tag filtering works independently from search

**Independent Test**: Load page → click "documentation" tag → verify only doc prompts appear → click same tag → verify all prompts show

**Estimated Time**: 2.5 hours
**Status**: Blocked by Phase 3

### Components (Can parallelize T017-T019)

- [X] T017 [P] [US2] Create `src/components/TagFilter.tsx` component:
  - Receives tags array and activeTag
  - Maps over tags rendering button for each
  - Button shows tag name and usage count
  - onClick handler calls setActiveTag(tag === activeTag ? null : tag)
  - Active tag button styled with bg-blue-600, inactive with bg-gray-200
  - Tailwind: flex wrap, gap-2, p-4

- [X] T018 [P] [US2] Create `src/components/TagDisplay.tsx` component (for prompt cards):
  - Receives tags array
  - Maps over tags rendering badge for each tag
  - Styling with Tailwind: inline-block, bg-gray-100, px-2, py-1, rounded-full, text-sm
  - Gray background, no click handler (display only)

### Integration for US2

- [X] T019 [US2] Update `src/components/PromptLibrary.tsx` to:
  - Extract tags from prompts using extractTags() function
  - Render TagFilter component
  - Pass filtered results to PromptList: filterPrompts(prompts, searchTerm, activeTag)
  - Combine search AND tag filtering

- [X] T020 [US2] Update `src/app/page.tsx` layout to display:
  - SearchBar at top
  - TagFilter below search bar
  - PromptList below tags
  - Vertical stack with gaps

- [X] T021 [US2] Test tag filtering manually:
  - Click tag button → verify only prompts with tag appear
  - Click same tag → verify deselects and all prompts show
  - Click different tag → verify filter switches
  - Verify combined search + tag filtering (search for "code" AND click "development" tag)

---

## Phase 5: User Story 3 - View Prompt Details (P2)

**Goal**: Users click prompt card to see full content; can copy prompt; close to return to list
**Acceptance Criteria**:
- Clicking prompt card opens detail view with full info
- Detail view shows: title, description, content, tags
- Copy button copies content to clipboard
- Close/back button returns to list
- Content displays in scrollable area if lengthy

**Independent Test**: Click prompt card → verify detail view opens → verify content visible → click copy → verify copied → click close → verify back at list

**Estimated Time**: 2 hours
**Status**: Blocked by Phase 4 (for full integration, but component can be built independently)

### Components (Can parallelize T022-T024)

- [X] T022 [P] [US3] Create `src/components/PromptDetail.tsx` component:
  - Receives selected prompt and onClose callback
  - Displays: title (heading), description (text), content (scrollable div with max-height-400), tags (TagDisplay component)
  - Copy button copies prompt.content to clipboard using navigator.clipboard.writeText()
  - Close/Back button calls onClose()
  - Modal or full-page overlay with backdrop
  - Tailwind: bg-white, rounded, shadow-lg, p-6, max-w-2xl

- [X] T023 [P] [US3] Create modal or detail view styling:
  - If modal: overlay with fixed positioning, centered content
  - If page: separate route /prompt/[id]
  - Recommendation: Modal overlay (simpler for POC)
  - Close on backdrop click or ESC key

### Integration for US3

- [X] T024 [US3] Update `src/components/PromptLibrary.tsx` to:
  - Add selectedPrompt state (useState)
  - Pass onPromptClick handler to PromptList
  - Conditionally render PromptDetail when selectedPrompt is set
  - Close handler clears selectedPrompt

- [X] T025 [US3] Update PromptCard to accept onClick handler:
  - Already done in Phase 3 (T013), but verify integration

- [X] T026 [US3] Test viewing details manually:
  - Click prompt card → verify detail modal opens
  - Verify all info displayed (title, description, content, tags)
  - Click copy → verify toast notification or confirmation
  - Click close → verify modal closes and returns to list

---

## Phase 6: E2E Testing & Polish

**Goal**: Automate testing and refine UX
**Estimated Time**: 2 hours
**Status**: Blocked by Phase 5

### E2E Tests with Playwright

- [ ] T027 Create `tests/e2e/search.spec.ts` with tests:
  - Test search keyword matching
  - Test search clears correctly
  - Test empty results state
  - Test multiple results maintain order
  - Test case-insensitive search

- [ ] T028 Create `tests/e2e/filters.spec.ts` with tests:
  - Test tag button click filters correctly
  - Test tag button toggle (click again to deselect)
  - Test tag switch (click different tag)
  - Test combined search + tag filtering
  - Test tag usage count display

- [ ] T029 Create `tests/e2e/details.spec.ts` with tests:
  - Test clicking prompt card opens detail view
  - Test detail view displays all info
  - Test copy button copies to clipboard
  - Test close button returns to list

### Polish & Refinements

- [ ] T030 [P] Add empty state illustrations/messages:
  - "No prompts found" when search/filter returns nothing
  - "Start by searching..." when app first loads

- [ ] T031 [P] Add loading states:
  - Show skeleton or spinner during initial localStorage load
  - Brief transition when filtering (usually unnecessary for POC but good practice)

- [ ] T032 Add keyboard support:
  - ESC key closes detail view
  - Enter key in search bar (optional, not required)

- [ ] T033 Add accessibility:
  - aria-labels for buttons
  - role attributes for semantic HTML
  - Focus management (not required for POC but good practice)

- [ ] T034 Performance verification:
  - Verify search/filter completes within 200ms (should be instant with <20 prompts)
  - Check bundle size (target: <2MB)
  - Verify Lighthouse score (target: >90)

---

## Summary by Phase

| Phase | Title | Tasks | Time | Dependencies |
|-------|-------|-------|------|--------------|
| 1 | Setup | T001-T003 | 0.5h | None |
| 2 | Foundational | T004-T010 | 3h | Phase 1 |
| 3 | User Story 1 (Search) | T011-T016 | 2.5h | Phase 2 |
| 4 | User Story 2 (Tags) | T017-T021 | 2.5h | Phase 3 |
| 5 | User Story 3 (Details) | T022-T026 | 2h | Phase 4 (integration) |
| 6 | Testing & Polish | T027-T034 | 2h | Phase 5 |

**Total Estimated Time**: 12.5 hours

---

## MVP Scope

**For MVP (core search + tag filtering), complete through Phase 4**:
- Setup (Phase 1): 0.5h
- Foundational (Phase 2): 3h
- Search (Phase 3): 2.5h
- Tag Filtering (Phase 4): 2.5h
- **MVP Total**: 8.5 hours ✓ Can ship with search + filtering

**Enhancement (add viewing)**: Add Phase 5 (+2h)

**Polish (testing + refinements)**: Add Phase 6 (+2h)

---

## Parallel Execution Examples

### Scenario 1: Two Developers, Starting Phase 2

**Developer A** (in parallel with B):
- T004: Types and contracts
- T008: usePrompts hook

**Developer B** (in parallel with A):
- T005: Seed data
- T006: Storage service
- T007: Business logic
- T009: useFilters hook
- T010: Utils

**Sync Point**: End of Phase 2, proceed to Phase 3 together

### Scenario 2: Solo Developer, Fastest Path to MVP

1. Phase 1 (0.5h) → Phase 2 (3h) in sequence
2. In Phase 3, code in order: T011 → T012 → T013 → T014 → T015 → T016
3. In Phase 4, code in order: T017 → T018 → T019 → T020 → T021
4. **Ship at end of Phase 4** (8.5 hours total)

---

## Quality Gates

- [ ] All tasks completed
- [ ] Manual testing passes (search, tag filter, view details)
- [ ] localStorage persistence works (page refresh)
- [ ] E2E tests pass (Playwright)
- [ ] ESLint passes (`npm run lint`)
- [ ] TypeScript strict mode compiles without errors
- [ ] Lighthouse score >90

---

## Next Steps

1. Read [quickstart.md](quickstart.md) for local setup
2. Start Phase 1 setup tasks
3. Complete each phase sequentially
4. Test manually after each phase
5. Run E2E tests before shipping
