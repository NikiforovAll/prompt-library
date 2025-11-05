# Data Model & Entities: AI Prompt Management Library

**Date**: 2025-11-05 | **Phase**: 1 (Design)

---

## Core Data Entities

### 1. Prompt Entity

**Purpose**: Represents a single AI prompt template stored in the library.

**Definition**:
```typescript
interface Prompt {
  id: string                    // UUID v4, unique identifier
  title: string                 // Required, max 200 chars, must not be empty
  description: string           // Summary of prompt purpose, max 500 chars
  content: string               // Full prompt text/template, no length limit
  tags: string[]                // Array of tag names (zero or more)
  createdAt: string             // ISO 8601 timestamp (creation time)
  updatedAt: string             // ISO 8601 timestamp (last modification)
}
```

**Attributes**:

| Field | Type | Required | Constraints | Notes |
|-------|------|----------|-------------|-------|
| id | string (UUID) | Yes | Must be unique, immutable | Generated on creation, never modified |
| title | string | Yes | Max 200 chars, non-empty | User-facing name for search/display |
| description | string | No | Max 500 chars | Brief summary of what prompt does |
| content | string | No | No limit (reasonable: <50KB) | The actual prompt text to use |
| tags | string[] | No | Each tag max 50 chars | Category labels, can be empty array |
| createdAt | ISO 8601 | Yes | Immutable | Set once at creation |
| updatedAt | ISO 8601 | Yes | Mutable | Updated each time prompt changes |

**Validation Rules**:
- `title`: Required, cannot be empty or whitespace only
- `tags`: Duplicate tags not allowed on same prompt
- `tags`: Tag names are case-insensitive for display but stored as provided
- `createdAt`/`updatedAt`: Must be valid ISO 8601 format
- `tags`: If prompt is deleted, its tags remain if other prompts use them

**Behavior**:
- Creating a prompt: auto-generates `id`, `createdAt`, `updatedAt` to current time
- Updating a prompt: `id` and `createdAt` never change; `updatedAt` updates to current time
- Deleting a prompt: physically remove from storage
- Tags: When last prompt with a tag is deleted, the tag disappears from UI

---

### 2. Tag Entity

**Purpose**: Represents a category label derived from prompts (not a separate entity in storage).

**Definition**:
```typescript
interface Tag {
  name: string                  // Unique identifier and display name
  usageCount: number            // Number of prompts with this tag (derived)
}
```

**Attributes**:

| Field | Type | Notes |
|-------|------|-------|
| name | string | Unique key, max 50 chars, case-sensitive in storage |
| usageCount | number | Derived by counting prompts with this tag |

**Behavior**:
- Tags are NOT stored separately; they're extracted from prompts
- Tag list in filter bar: derived from all unique tag names in all prompts
- Tag creation: implicit when added to a prompt
- Tag deletion: implicit when no prompts have that tag anymore
- Tag "usage count": computed on-the-fly, not stored

---

## Relationships

### Prompt ↔ Tag (Many-to-Many)

```
One Prompt can have → Multiple Tags
One Tag can be on → Multiple Prompts
```

**Example**:
```
Prompt 1: "Code Review Template"
  tags: ["code-review", "development", "quality"]

Prompt 2: "Bug Report Format"
  tags: ["bugs", "testing", "documentation"]

Prompt 3: "API Documentation Template"
  tags: ["api", "documentation", "development"]

// Unique tags in system:
// ["code-review", "development", "quality", "bugs", "testing",
//  "documentation", "api"]

// Tag "documentation" appears in: Prompt 2, Prompt 3 (usageCount: 2)
```

---

## Storage Format (localStorage)

**Root Object Structure**:
```typescript
interface PromptLibraryStorage {
  version: number               // Schema version (currently: 1)
  prompts: Prompt[]             // Array of all prompts
  lastSync: string              // ISO 8601 timestamp of last modification
}
```

**localStorage Key**: `"prompt-library"`

**Example JSON**:
```json
{
  "version": 1,
  "prompts": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "title": "Code Review Checklist",
      "description": "Comprehensive checklist for reviewing code changes",
      "content": "1. Does the code follow project conventions?...",
      "tags": ["code-review", "development", "quality"],
      "createdAt": "2025-11-05T10:30:00Z",
      "updatedAt": "2025-11-05T10:30:00Z"
    },
    {
      "id": "550e8400-e29b-41d4-a716-446655440002",
      "title": "Bug Report Template",
      "description": "Standard format for reporting bugs",
      "content": "## Summary\n## Steps to Reproduce\n...",
      "tags": ["bugs", "testing", "documentation"],
      "createdAt": "2025-11-05T10:35:00Z",
      "updatedAt": "2025-11-05T10:35:00Z"
    }
  ],
  "lastSync": "2025-11-05T10:35:00Z"
}
```

**Size Estimate**:
- Average prompt: ~2KB (depending on content length)
- 20 prompts: ~40KB
- Well within localStorage limit (~5-10MB available)

---

## Seed Data

**Pre-seeded Prompts**: 15-20 IT professional templates

**Categories**:
1. Code Review (3 templates)
2. Bug Reporting (2 templates)
3. Architecture Decisions (2 templates)
4. API Documentation (2 templates)
5. Sprint Retrospectives (2 templates)
6. Incident Reports (2 templates)
7. Database Optimization (2 templates)
8. DevOps Deployment (2 templates)
9. Security Assessment (2 templates)
10. General IT (varies)

**Seeding Logic**:
- On first app load: check if `prompt-library` key exists in localStorage
- If NOT present: initialize with seed data
- If present: use existing data (user's data takes precedence)
- Seed data stored in `src/lib/seedData.ts`

---

## State Management

### React Hooks for State

#### usePrompts Hook
**Manages**: Prompt data and persistence

```typescript
interface UsePromptsReturn {
  prompts: Prompt[]              // Current prompts in memory
  loading: boolean               // Initial load state
  error: string | null           // Error message if any

  // Operations
  addPrompt: (prompt: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt'>) => void
  updatePrompt: (id: string, updates: Partial<Prompt>) => void
  deletePrompt: (id: string) => void
  initializeDefaults: () => void // Load seed data if empty
}
```

**Behavior**:
- On mount: load from localStorage (or seed if first time)
- On every change: persist to localStorage
- Handles: parsing, validation, error handling

#### useFilters Hook
**Manages**: Search term and tag filter state

```typescript
interface UseFiltersReturn {
  searchTerm: string             // Current search keyword
  activeTag: string | null       // Currently selected tag (or null)

  // Operations
  setSearchTerm: (term: string) => void
  setActiveTag: (tag: string | null) => void
  clearFilters: () => void       // Reset both filters
}
```

**Behavior**:
- Search updates in real-time as user types
- One tag active at a time (clicking same tag deactivates it)
- Clearing filters resets both search and tag

#### filterPrompts Utility Function
**Implements**: Filtering logic

```typescript
function filterPrompts(
  prompts: Prompt[],
  searchTerm: string,
  activeTag: string | null
): Prompt[]
```

**Logic**:
1. If no filters: return all prompts
2. If search term: filter prompts where title or description contains search term (case-insensitive)
3. If active tag: filter prompts that have that tag
4. If both: apply both filters with AND logic (return prompts matching search AND having tag)
5. Return results in original order

**Example**:
```
Input: 20 prompts, search="review", activeTag="quality"
1. Filter by search: 8 prompts mention "review"
2. Filter by tag: 5 of those also have "quality" tag
3. Return: 5 prompts
```

---

## Query Patterns

### Common Operations

**Get all prompts**:
```typescript
const allPrompts = usePrompts().prompts
```

**Get filtered prompts**:
```typescript
const { prompts } = usePrompts()
const { searchTerm, activeTag } = useFilters()
const filtered = filterPrompts(prompts, searchTerm, activeTag)
```

**Get all unique tags**:
```typescript
const tags = Array.from(
  new Set(prompts.flatMap(p => p.tags))
).sort()
```

**Get tag usage count**:
```typescript
const usageCount = prompts.filter(p => p.tags.includes(tagName)).length
```

**Search by keyword**:
```typescript
const results = prompts.filter(p =>
  p.title.toLowerCase().includes(search.toLowerCase()) ||
  p.description.toLowerCase().includes(search.toLowerCase())
)
```

---

## Constraints & Limitations (POC)

- **No concurrent edits**: Single user, no conflict resolution
- **No backup/version control**: Direct localStorage modification, no history
- **No encryption**: Data stored in plain text in localStorage
- **No sync**: Data not synced across browsers or devices
- **No deletion recovery**: Deleted data gone forever
- **Single browser storage**: Each browser has its own copy of data

**Future Considerations** (post-POC):
- Backend database for multi-device sync
- User accounts and authentication
- Collaborative editing with conflict resolution
- Export/import backup functionality
- Data encryption at rest

---

## Validation Rules

### Prompt Validation
| Field | Rules |
|-------|-------|
| title | Not empty, max 200 chars, trim whitespace |
| description | Max 500 chars, optional |
| content | Optional but recommended |
| tags | No duplicates, each max 50 chars |
| id | Must be valid UUID v4 format |

### Saving Rules
- Cannot save prompt with empty title
- Empty tags array is valid
- Empty description is valid
- Empty content is valid (but unusual)
- All timestamps must be valid ISO 8601

### Deletion Rules
- Can delete any prompt
- Deleting last prompt with a tag removes tag from filter list
- No "undo" for POC

---

## Data Migration (Schema Versions)

**Current Version**: 1

**Version 1 Structure**:
```json
{
  "version": 1,
  "prompts": [...],
  "lastSync": "ISO-8601"
}
```

**Future Migration Path** (if schema changes post-POC):
- Check `version` field on load
- If version mismatch, run migration function
- Update version after successful migration
- Maintain backward compatibility if possible

---

## Summary

✓ Two core entities: Prompt (stored), Tag (derived)
✓ Many-to-many relationship (Prompt ↔ Tag)
✓ localStorage as single source of truth
✓ Custom React hooks for state management
✓ Efficient filtering with combined search + tag logic
✓ Ready for implementation
