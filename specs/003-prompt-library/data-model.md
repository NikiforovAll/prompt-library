# Data Model: AI Prompt Management Library

**Feature**: [../spec.md](../spec.md) | **Plan**: [../plan.md](../plan.md)

## Overview

This document defines the data entities, their relationships, validation rules, and state management strategy for the prompt management library. All data exists in browser memory and localStorage with no backend persistence.

## Core Entities

### Prompt

**Purpose**: Represents a reusable AI prompt template that users can discover, view, and eventually edit.

**Structure**:
```typescript
interface Prompt {
  id: string;                    // Unique identifier (UUID or simple incrementing ID)
  title: string;                 // Required, non-empty, max 200 chars
  description: string;           // Optional summary of the prompt, max 500 chars
  content: string;               // Full prompt text/template, required
  tags: string[];               // Array of tag IDs associated with this prompt
  createdAt: string;             // ISO 8601 timestamp (e.g., "2025-11-24T16:00:00Z")
  updatedAt: string;             // ISO 8601 timestamp, updated on any change
}
```

**Validation Rules**:
- `title`: Required, length 1-200 characters, non-whitespace-only
- `description`: Optional, max 500 characters
- `content`: Required, non-empty string
- `tags`: Array of valid tag IDs, no duplicates within array
- `id`: Unique across all prompts, immutable
- Timestamps: Valid ISO 8601 format

**Relationships**:
- Has many `Tag` relationships through `tags` array (FK references)
- Tags cannot be null, but array can be empty

### Tag

**Purpose**: Represents a category or classification label for organizing prompts.

**Structure**:
```typescript
interface Tag {
  id: string;                    // Unique identifier
  name: string;                  // Display name, required, unique (case-insensitive), max 100 chars
  createdAt: string;             // ISO 8601 timestamp
}
```

**Validation Rules**:
- `name`: Required, length 1-100 characters, unique (case-insensitive), non-whitespace-only
- `id`: Unique across all tags, immutable
- Tags are created implicitly when added to prompts

**Relationships**:
- Can be associated with zero or more `Prompt` entities
- If a tag is removed from all prompts, it may persist (no cascade delete)
- Tag display order is alphabetical by name

## State Shape (Application State)

```typescript
interface AppState {
  prompts: Prompt[];                     // All loaded prompts from seed or storage
  tags: Tag[];                           // All unique tags across all prompts
  selectedTagIds: string[];              // Currently selected tag filter buttons
  searchTerm: string;                    // Current search box value
  selectedPromptId: string | null;       // ID of prompt in detail modal (if open)
  isDetailModalOpen: boolean;            // Detail view modal visibility
  isLoading: boolean;                    // Data loading state (for initialization)
  error: string | null;                  // Error message if any
}
```

**State Transitions**:
- **Initialization**: Load from localStorage → if empty, load seed data → mark as loaded
- **Search**: Update `searchTerm` → recompute filtered prompts (derived state)
- **Tag Filter**: Toggle tag ID in `selectedTagIds` → recompute filtered prompts
- **Open Detail**: Set `selectedPromptId` and `isDetailModalOpen=true`
- **Close Detail**: Set `isDetailModalOpen=false`, preserve search/filter state

**Derived State** (computed, not stored):
```typescript
// Filtered prompts based on search + tags
const filteredPrompts = prompts.filter(prompt => {
  const matchesSearch = searchTerm === '' ||
    prompt.title.toLowerCase().includes(searchTerm) ||
    prompt.description.toLowerCase().includes(searchTerm) ||
    prompt.tags.some(tagId => tags.find(t => t.id === tagId)?.name.toLowerCase().includes(searchTerm));

  const matchesTags = selectedTagIds.length === 0 ||
    selectedTagIds.every(tagId => prompt.tags.includes(tagId));

  return matchesSearch && matchesTags;
});
```

## Storage Strategy

### localStorage Keys

```javascript
// Main data store
"prompts" → JSON.stringify(prompts[])       // Array of all Prompt objects

// Metadata (optional, for performance)
"tags" → JSON.stringify(tags[])             // Array of all Tag objects (computed from prompts, cached)
"lastSync" → timestamp                      // Timestamp of last data load (informational)

// UI state (optional, for UX)
"searchTerm" → string                       // Last search value (restored on reload)
"selectedTags" → JSON.stringify(tagIds[])   // Last selected filters
```

### Initialization Logic

```typescript
// On app load:
1. Try to load "prompts" from localStorage
2. If missing or empty, load SEED_DATA → store to localStorage
3. Recompute tags from prompts
4. Restore UI state (searchTerm, selectedTags) if available
5. Mark loading as complete
```

### Data Persistence

```typescript
// On any data change (future: prompt edit):
1. Update prompts array in memory
2. JSON.stringify() and save to localStorage
3. Recompute tags
4. If quota exceeded, show user-friendly error

// Error handling:
- localStorage.setItem() throws QuotaExceededError if quota exceeded
- Handle gracefully: show toast, prevent further saves, allow reads
```

## Seeded Data

**Quantity**: 15-20 prompts across diverse IT professional categories

**Required Categories** (from spec):
- Code review (tags: code-review, development, quality)
- Bug report (tags: bugs, testing, documentation)
- Architecture decision (tags: architecture, decisions, documentation)
- API documentation (tags: api, documentation, development)
- Sprint retrospective (tags: agile, meetings, team)
- Incident reports (tags: incidents, operations, postmortem)
- Database optimization (tags: database, performance, sql)
- DevOps deployment (tags: devops, deployment, operations)
- Security assessment (tags: security, assessment, compliance)

**Example Prompt** (structure reference):
```typescript
{
  id: "prompt-001",
  title: "Code Review Checklist",
  description: "Structured template for conducting thorough code reviews",
  content: "# Code Review Checklist\n\n## Functionality\n- [ ] Does the code work as intended?...",
  tags: ["tag-code-review", "tag-development", "tag-quality"],
  createdAt: "2025-01-01T00:00:00Z",
  updatedAt: "2025-01-01T00:00:00Z"
}
```

**Tag Usage**:
- Tags are pre-defined as part of seed data
- All seed prompts use existing tag IDs
- Future prompts can reference existing tags or create new ones
- Estimated 12-15 unique tags across 15-20 prompts

## Type Definitions (TypeScript)

Location: `src/lib/types.ts`

```typescript
// Core entities
export interface Prompt {
  id: string;
  title: string;
  description: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Tag {
  id: string;
  name: string;
  createdAt: string;
}

// Application state
export interface AppState {
  prompts: Prompt[];
  tags: Tag[];
  selectedTagIds: string[];
  searchTerm: string;
  selectedPromptId: string | null;
  isDetailModalOpen: boolean;
  isLoading: boolean;
  error: string | null;
}

// Component props (examples)
export interface PromptCardProps {
  prompt: Prompt;
  tags: Tag[];
  onSelect: (promptId: string) => void;
}

export interface PromptDetailModalProps {
  prompt: Prompt | null;
  tags: Tag[];
  isOpen: boolean;
  onClose: () => void;
}

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export interface TagFilterProps {
  tags: Tag[];
  selectedTagIds: string[];
  onToggleTag: (tagId: string) => void;
}
```

## Performance Considerations

| Aspect | Target | Strategy |
|--------|--------|----------|
| Initial Load | Sub-500ms | Synchronous localStorage read, seed data pre-baked |
| Search Filtering | Sub-300ms (SC-003) | In-memory array filter, no DB queries |
| Tag Filtering | Sub-1s (SC-002) | In-memory array filter, AND logic |
| 100+ Prompts (SC-007) | Responsive UI | Virtual scrolling (if needed), React re-render optimization |
| Text Selection | Instant | Native browser selection, no JS impedance |
| Modal Open/Close | <100ms | CSS transitions, instant DOM manipulation |

## Migration Strategy (if needed)

For POC, no migrations required. All data starts fresh on each session or from localStorage.

If data evolution needed in future:
1. Add `dataVersion` field to localStorage root
2. On load, check version → apply transform if needed
3. Update timestamp and re-save

Example:
```typescript
const data = JSON.parse(localStorage.getItem("prompts") || "[]");
if (data.length > 0 && !data[0].createdAt) {
  // Add timestamps to old data
  data.forEach(p => {
    p.createdAt ??= new Date().toISOString();
    p.updatedAt ??= new Date().toISOString();
  });
  localStorage.setItem("prompts", JSON.stringify(data));
}
```

---

**Data Model Version**: 1.0.0 | **Last Updated**: 2025-11-24
