# Research & Design Decisions: AI Prompt Management Library

**Feature**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Data Model**: [data-model.md](./data-model.md)

## Overview

This document consolidates technical research and design decisions for the prompt library implementation. All decisions prioritize POC simplicity while meeting the feature requirements and success criteria.

## 1. State Management: React Hooks vs Complex Libraries

**Decision**: Use React hooks (`useState`, `useEffect`) only. NO Redux, Zustand, or other state libraries.

**Rationale**:
- Constitution mandates client-first simplicity
- For single-feature POC with <20 data items, built-in hooks are sufficient
- Avoids build complexity and learning curve
- Easy to understand and debug

**Alternatives Considered**:
- Redux: Overkill for POC scope, adds boilerplate and build config
- Zustand: Lighter than Redux but still unnecessary complexity
- Context API: Could work but hooks with localStorage sync is simpler

**Implementation**:
- Custom `usePrompts()` hook returns all state and actions
- Components receive state via hook in top-level page
- Prop drilling acceptable for this scope (max 3 levels)

## 2. Data Storage: localStorage vs Databases

**Decision**: Use browser localStorage API only. NO backend database.

**Rationale**:
- Constitution forbids backend infrastructure
- localStorage is built-in, requires no setup or deployment
- 15-20 prompts require <100KB storage (well under quota)
- Perfect for POC validation without infrastructure overhead

**Alternatives Considered**:
- PostgreSQL/MongoDB: Requires backend, deployment, maintenance - violates constitution
- IndexedDB: More complex API, not necessary for data volume
- File-based (Node.js): Would require backend, violates constraints

**Constraints Addressed**:
- localStorage quota: ~5-10MB per origin, current data ~50KB ✓
- Quota handling: Wrap `setItem` in try/catch, show user error
- Data synchronization: Single-tab assumption (acceptable for POC)
- Persistence: Automatic on every state change via useEffect

## 3. UI Component Library: Shadcn vs Tailwind-only vs Material-UI

**Decision**: Use Shadcn + Tailwind CSS 4.x (already in project).

**Rationale**:
- Constitution mandates Shadcn + Tailwind
- Shadcn provides accessible, composable components
- Tailwind utility-first eliminates need for custom CSS
- Modern, professional appearance with minimal setup

**Component Choices**:
- Dialog: For detail modal (accessible, keyboard support)
- Button: For tag toggles and modal controls
- Card: For prompt cards
- Input: For search bar
- Badge: For tag display in detail view

**Styling Strategy**:
- Use Tailwind utility classes in all components
- No custom CSS files (only globals.css for typography)
- Responsive design: Tailwind breakpoints (md, lg for tablet/desktop)
- Spacing scale: Tailwind defaults (4px units)

## 4. Search Implementation: Fuzzy vs Substring Match

**Decision**: Simple substring matching (case-insensitive).

**Rationale**:
- Requirement: Filter by title, description, or tag content
- Substring match is simple, predictable, sufficient for 15-20 items
- Meets 300ms performance target (in-memory array filter)
- No external library needed

**Alternatives Considered**:
- Fuzzy search (fuse.js): Overkill for POC, adds dependency
- Full-text search backend: Violates client-first architecture
- Regex: More complex, security concerns with user input

**Implementation**:
```typescript
const matches = prompt.title.toLowerCase().includes(searchTerm.toLowerCase());
```

## 5. Tag Filtering: OR vs AND Logic

**Decision**: AND logic (all selected tags must be present).

**Rationale**:
- Spec explicitly requires AND: "show only prompts with both tags"
- More restrictive, helps users narrow results
- Natural expectation for multi-select filters

**Implementation**:
```typescript
const matchesTags = selectedTagIds.every(tagId => prompt.tags.includes(tagId));
```

## 6. Detail View: Modal vs New Page vs Sidebar

**Decision**: Modal (Shadcn Dialog component).

**Rationale**:
- Preserves context: Search and filter state visible behind modal
- Spec requirement: "preserve search and filter state"
- Less navigation complexity than separate page
- Clear visual separation for detail content

**Alternatives Considered**:
- New page route: Would lose search/filter state context
- Sidebar panel: Requires more complex layout, mobile unfriendly
- Inline expansion: Takes too much space on list view

**Implementation**:
- Use Shadcn Dialog (accessible, keyboard-dismissible)
- Display full prompt content with scrollable body
- Copy button for prompt text (future enhancement)

## 8. Data Initialization: Seed on First Load vs Pre-populated

**Decision**: Check localStorage on mount; if empty, load seed data.

**Rationale**:
- Simplest approach: No migrations, no version management
- Seed data provides immediate value (requirement)
- On subsequent loads, user's localStorage takes precedence

**Implementation Steps**:
1. Component mounts (useEffect)
2. Try to load from localStorage
3. If empty or error, load SEED_PROMPTS
4. Save to localStorage
5. Compute tags from prompts
6. Restore UI state (search, filters)

**Reset Strategy**:
- For testing: `localStorage.clear()` → reload page
- Acceptable for POC (no persistent user data concern)

## 9. Tag Management: Implicit vs Explicit Creation

**Decision**: Tags are created implicitly when added to prompts (seed-data only for POC).

**Rationale**:
- Spec doesn't require tag CRUD (edit/manage features are P3+)
- Seed data includes all tags
- Simplifies implementation
- Future enhancement: Add tag creation UI if needed

**Tag Lifecycle**:
- Tags exist in seed data with IDs
- Prompts reference tag IDs in their `tags` array
- On app load, compute unique tags from prompt references
- Tags displayed alphabetically in filter buttons

## 10. Performance Optimization: Virtual Scrolling

**Decision**: Defer until 100+ prompts actually needed.

**Rationale**:
- Current scope: 15-20 prompts
- Virtual scrolling adds complexity
- Success criterion (SC-007) tests 100 prompts - that's the trigger
- React handles rendering of 100 items efficiently without optimization

**Trigger for Implementation**:
- If SC-007 not met with 100 items, implement virtual scrolling (react-window)
- Measure first, optimize based on data

## 11. Copy to Clipboard: Native API vs Library

**Decision**: Use native Clipboard API (navigator.clipboard).

**Rationale**:
- Modern browsers (99%+ coverage) support it
- No dependency required
- Simple, one-liner implementation
- Async API requires minimal handling

**Implementation**:
```typescript
navigator.clipboard.writeText(prompt.content)
  .then(() => showToast("Copied!"))
  .catch(() => showToast("Copy failed"));
```

## 12. Error Handling Strategy

**Decision**: Graceful degradation with user-visible messages.

**Rationale**:
- localStorage quota exceeded: Show error, allow read-only mode
- Missing seed data: Fall back to empty state, show message
- Modal errors: Show in banner, don't crash app

**Implementation**:
```typescript
try {
  // operation
} catch (e) {
  setState(prev => ({
    ...prev,
    error: "User-friendly error message",
  }));
}
```

## 15. Type Safety: TypeScript Strict Mode

**Decision**: Enabled strict TypeScript checking.

**Rationale**:
- Catches errors at compile time
- Makes components more maintainable
- Better IDE support and autocomplete
- Essential for team collaboration

**Configuration**: `tsconfig.json` with `"strict": true`

---

## Deferred Decisions (P2+ Features)

These are architectural decisions that are intentionally deferred to future iterations:

1. **Prompt Editing**: FR-008+ features (edit content, manage tags)
   - Requires form state management
   - Deferred until user validation of P1 features

2. **Delete Functionality**: Removing prompts from library
   - Deferred until feature usage patterns understood

3. **Tag Creation UI**: User-defined new tags
   - Deferred until tag organization patterns validated

4. **Search Highlighting**: Highlighting matched terms in results
   - Enhancement, not core functionality
   - Deferred to polish phase

5. **Sorting/Ordering**: Sort by date, relevance, custom order
   - Enhancement, not core
   - Deferred pending user feedback

6. **Bulk Operations**: Multi-select, batch actions
   - Not in spec, clearly out of scope

## Technology Stack Summary

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Runtime | Node.js 18+ | Standard development environment |
| Framework | Next.js 15.5.3 | App Router, zero-config, modern |
| UI Framework | React 19.1.0 | Component model, hooks |
| Components | Shadcn 3.x | Accessible, Tailwind-based |
| Styling | Tailwind CSS 4.x | Utility-first, no build config |
| Icons | lucide-react | Modern, tree-shakeable |
| Type Safety | TypeScript 5.x | Compile-time error catching |
| Storage | localStorage | Browser API, no backend |
| State Mgmt | React hooks | Built-in, sufficient for scope |
| Testing | Playwright (configured, optional) | E2E testing if validation needed |

---

**Research Complete**: 2025-11-24
**Constitutional Compliance**: ✅ All decisions align with Prompt Library Constitution v1.0.0