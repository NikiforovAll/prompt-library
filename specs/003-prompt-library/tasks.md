---

description: "Task list for AI Prompt Management Library feature"

---

# Tasks: AI Prompt Management Library

**Feature**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Data Model**: [data-model.md](./data-model.md) | **Research**: [research.md](./research.md)

**Tests**: Tests are OPTIONAL - tests NOT requested in the feature specification. Manual testing only via quickstart.md.

**Organization**: Tasks are grouped by user story (P1, P2) to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story?] Description with file path`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure for the Next.js web application

- [ ] T001 Create TypeScript types in src/lib/types.ts with Prompt, Tag, AppState interfaces
- [ ] T002 [P] Create seed data with 15-20 IT professional prompts in src/lib/seed-data.ts
- [ ] T003 [P] Create localStorage helper functions in src/lib/storage.ts
- [ ] T004 [P] Create custom hooks directory and usePrompts hook in src/lib/hooks.ts

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core UI components and layout infrastructure that enables all user stories

**⚠️ CRITICAL**: The foundational UI components must be complete before user stories can be fully tested

- [ ] T005 [P] Create Shadcn Button component in src/components/ui/button.tsx (install from Shadcn)
- [ ] T006 [P] Create Shadcn Dialog component in src/components/ui/dialog.tsx (install from Shadcn)
- [ ] T007 [P] Create Shadcn Card component in src/components/ui/card.tsx (install from Shadcn)
- [ ] T008 [P] Create Shadcn Input component in src/components/ui/input.tsx (install from Shadcn)
- [ ] T009 [P] Create Shadcn Badge component in src/components/ui/badge.tsx (install from Shadcn)
- [ ] T010 Create root layout with Tailwind CSS in src/app/layout.tsx
- [ ] T011 Create global styles with Tailwind configuration in src/app/globals.css

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Search Prompts by Keyword (Priority: P1) 🎯 MVP

**Goal**: Allow users to type keywords into a search bar and see matching prompts in real-time as they type

**Independent Test**:
- Type "meeting" in search bar → only prompts with "meeting" in title/description/tags appear
- Clear search → all prompts appear again
- Type "xyz123notfound" → "no results found" message displays
- Type additional characters → results update in real-time without page reload

### Implementation for User Story 1

- [ ] T012 [P] [US1] Create SearchBar component in src/components/search-bar.tsx accepting value and onChange props
- [ ] T013 [P] [US1] Create PromptCard component in src/components/prompt-card.tsx showing title, description, and tags
- [ ] T014 [US1] Create PromptList component in src/components/prompt-list.tsx that combines SearchBar, TagFilter (placeholder), and card grid
- [ ] T015 [US1] Implement search filtering logic in src/lib/hooks.ts (substring match on title/description/tags)
- [ ] T016 [US1] Update main page in src/app/page.tsx to use usePrompts hook and display PromptList
- [ ] T017 [US1] Add "no results found" message in PromptList when filteredPrompts is empty after search

**Checkpoint**: User Story 1 complete - search functionality fully testable and working with seeded data

---

## Phase 4: User Story 2 - Filter by Tags (Priority: P1)

**Goal**: Allow users to click tag buttons to filter prompts by category, with multiple tags applying AND logic

**Independent Test**:
- Click "documentation" tag → only prompts with that tag appear
- Click second tag → only prompts with both tags appear
- Click same tag again → tag deselected and all prompts appear
- Multiple selected tags with no matching prompts → "no prompts match selected tags" message displays

### Implementation for User Story 2

- [ ] T018 [P] [US2] Create TagFilter component in src/components/tag-filter.tsx with toggleable tag buttons
- [ ] T019 [US2] Integrate TagFilter into PromptList in src/components/prompt-list.tsx
- [ ] T020 [US2] Implement tag filtering logic in src/lib/hooks.ts (AND logic - all selected tags must match)
- [ ] T021 [US2] Update PromptList to display appropriate message when tags filter matches no prompts
- [ ] T022 [US2] Update main page in src/app/page.tsx to wire tag filter toggle callbacks

**Checkpoint**: User Stories 1 AND 2 both work independently - search and tag filters functional with AND logic

---

## Phase 5: User Story 3 - View Prompt Details (Priority: P2)

**Goal**: Allow users to click a prompt card to open a modal showing full prompt content, title, description, and tags for copying

**Independent Test**:
- Click prompt card → detail modal opens showing full content
- Click close/back button → return to main page with search/filter state preserved
- Select and copy prompt text → text copied to clipboard successfully

### Implementation for User Story 3

- [ ] T023 [P] [US3] Create PromptDetailModal component in src/components/prompt-detail-modal.tsx using Shadcn Dialog
- [ ] T024 [US3] Add openDetail and closeDetail actions to usePrompts hook in src/lib/hooks.ts
- [ ] T025 [US3] Integrate PromptDetailModal into main page in src/app/page.tsx
- [ ] T026 [US3] Wire click handlers on PromptCard to call openDetail in src/components/prompt-card.tsx
- [ ] T027 [US3] Add copy-to-clipboard functionality in PromptDetailModal using navigator.clipboard API
- [ ] T028 [US3] Add toast/success message feedback for copy action (use alert or simple message display)
- [ ] T029 [US3] Verify search/filter state is preserved when detail modal closes

**Checkpoint**: All user stories complete - full prompt library with search, filter, and detail view working

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements and finalization affecting the overall application

- [ ] T030 [P] Add error boundary error handling for localStorage quota exceeded in src/lib/hooks.ts
- [ ] T031 [P] Add responsive design with Tailwind breakpoints for tablet/mobile (md, lg breakpoints in components)
- [ ] T032 [P] Add keyboard navigation support (Tab through filter buttons, Enter to select, Escape to close modal)
- [ ] T033 Add loading state spinner during initialization in src/app/page.tsx
- [ ] T034 Test responsive layout on tablet viewport (max-width: 1024px)
- [ ] T035 Validate performance: search results appear within 300ms (SC-003)
- [ ] T036 Validate performance: tag filtering completes in under 1 second (SC-002)
- [ ] T037 Manual testing of all 4 search scenarios from US1 acceptance criteria
- [ ] T038 Manual testing of all 4 tag filter scenarios from US2 acceptance criteria
- [ ] T039 Manual testing of all 3 detail view scenarios from US3 acceptance criteria
- [ ] T040 Verify seeded data loads successfully with 15-20 prompts (SC-005)
- [ ] T041 Run full browser testing: search, filter, detail modal, copy functionality
- [ ] T042 Verify localStorage persistence: reload page and confirm state is restored
- [ ] T043 Test with 100+ prompts loaded to verify responsive performance (SC-006, SC-007)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS user story work
- **User Story 1 (Phase 3, P1)**: Depends on Foundational completion
- **User Story 2 (Phase 4, P1)**: Depends on Foundational completion, can run parallel with US1
- **User Story 3 (Phase 5, P2)**: Depends on Foundational completion, can run parallel with US1/US2
- **Polish (Phase 6)**: Depends on all user stories being complete

### Within User Stories

- Search bar component before search integration into PromptList
- Tag filter component before tag filter integration into PromptList
- Detail modal component before integration into main page
- Core implementation (search, tag filter) before integration

### Parallel Opportunities

**Setup Phase (T001-T004)**: All Setup tasks can run in parallel (different files)
- T002, T003, T004 all parallelizable (marked [P])

**Foundational Phase (T005-T011)**: Shadcn UI component installations (T005-T009) can run in parallel
- T005-T009 all parallelizable (marked [P])
- T010-T011 sequential (layout depends on components)

**User Story 1 (T012-T017)**:
- T012, T013 can run in parallel (SearchBar and PromptCard components)
- T014+ must sequence after components

**User Story 2 (T018-T022)**:
- T018 can run independently (TagFilter component)
- Can run in parallel with User Story 1 (different components)

**User Story 3 (T023-T029)**:
- T023 can start independently (PromptDetailModal component)
- Can run in parallel with User Stories 1 and 2

**Polish Phase (T030-T043)**:
- T030, T031, T032 can run in parallel (different concerns)
- Remaining tasks are sequential testing/validation

---

## Parallel Example: Fast Track (With 2 Developers)

**Developer A**:
1. Complete Setup Phase (T001-T004)
2. Complete Foundational Phase (T005-T011)
3. Complete User Story 1 (T012-T017)

**Developer B**:
1. Wait for Foundational Phase completion
2. Start User Story 2 (T018-T022) in parallel with Dev A's US1 work
3. Start User Story 3 (T023-T029) once US2 components are done

**Result**: All stories complete faster through parallelization within foundational constraints

---

## Implementation Strategy

### MVP First (User Story 1 Only) ⚠️ Recommended for POC validation

1. Complete Phase 1: Setup (T001-T004) - ~30 mins
2. Complete Phase 2: Foundational (T005-T011) - ~1 hour
3. Complete Phase 3: User Story 1 (T012-T017) - ~2 hours
4. **STOP and VALIDATE**: Test US1 independently against acceptance criteria
5. Demo/Deploy MVP (search functionality)

**Why**: User Story 1 (search) alone delivers core value. Validate with users before adding complexity.

### Incremental Delivery

1. **Iteration 1**: Setup + Foundational + US1 (Search) → Test independently → Deploy
2. **Iteration 2**: Add US2 (Tag Filter) → Test independently → Deploy
3. **Iteration 3**: Add US3 (Detail View) → Test independently → Deploy
4. **Iteration 4**: Polish + Optimization → Deploy final version

Each iteration adds features without breaking previous functionality.

### Parallel Team Strategy (3+ developers)

1. **Phase 1 & 2** (Shared): All developers complete Setup + Foundational together (~90 mins)
2. **Phase 3+ (Parallel)**:
   - Developer A: User Story 1 (Search) - complete independently
   - Developer B: User Story 2 (Tag Filter) - complete independently
   - Developer C: User Story 3 (Detail View) - complete independently
3. **Phase 6 (Integration)**: Team completes Polish + validation together

---

## Success Criteria Coverage

Each task maps to measurable outcomes from spec.md:

| Task | Covers | SC# |
|------|--------|-----|
| T012-T017 | Search implementation | SC-001, SC-003, SC-009 |
| T018-T022 | Tag filter implementation | SC-002, SC-007, SC-009 |
| T023-T029 | Detail view implementation | SC-004, SC-009 |
| T002 | Seed data loading | SC-005 |
| T031 | Responsive design | SC-006, SC-007 |
| T035-T036, T043 | Performance validation | SC-003, SC-002, SC-006, SC-007 |

---

## Notes

- [P] tasks = different files/components, no dependencies - can run in parallel
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- No backend required - all client-side with localStorage
- Tests NOT included per spec (manual testing only via acceptance scenarios)
- localStorage integration happens within hooks - each phase builds on previous
- Performance targets (300ms search, sub-1s filter) achievable with in-memory filtering
- Commit after each user story phase completion (after T017, T022, T029)
- Consider MVP stop point after T017 to validate search functionality independently

---

**Generated**: 2025-11-24
**Task Count**: 43 total tasks
**By Story**: US1 (Search) = 6 tasks, US2 (Tag Filter) = 5 tasks, US3 (Detail View) = 7 tasks
**Setup**: 4 tasks | Foundational: 7 tasks | Polish: 14 tasks
**Parallel Opportunities**: 15 tasks marked [P]