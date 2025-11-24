# Quickstart: AI Prompt Management Library

**Feature**: [../spec.md](../spec.md) | **Data Model**: [../data-model.md](../data-model.md)

## Project Setup

### Prerequisites
- Node.js 18+
- npm or yarn package manager
- Git for version control

### Initial Setup

```bash
# Clone repository (if not already done)
git clone <repo-url>
cd prompt-library

# Install dependencies
npm install

# Verify Next.js and Shadcn are installed
npm list next react tailwindcss
```

### Verify Existing Project Structure

The template provides:
```
src/
├── app/
│   ├── layout.tsx          (Root layout, configure globals)
│   ├── page.tsx            (Main page component)
│   └── globals.css         (Tailwind CSS)
├── lib/
│   └── utils.ts            (Utility functions)
└── components/             (Create this - Shadcn UI components)

public/
└── favicon.ico
```

## Development Workflow

### Start Development Server

```bash
# Run Next.js development server with Turbopack
npm run dev

# Server starts on http://localhost:3000
# Automatic hot-reload on file changes
```

### Build for Production

```bash
# Build optimized production bundle
npm run build

# Start production server locally
npm start
```

## Implementation Steps

### Phase 1: Types & Data Layer

**Location**: `src/lib/types.ts`

```typescript
// Define core data structures (from data-model.md)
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
```

### Phase 2: Seed Data

**Location**: `src/lib/seed-data.ts`

Create 15-20 seeded prompts covering IT professional categories:

```typescript
export const SEED_PROMPTS: Prompt[] = [
  {
    id: "prompt-001",
    title: "Code Review Checklist",
    description: "Comprehensive template for conducting code reviews",
    content: "# Code Review Checklist\n\n## Functionality...",
    tags: ["tag-code-review", "tag-development", "tag-quality"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  // ... 14-19 more prompts across categories
];

export const SEED_TAGS: Tag[] = [
  { id: "tag-code-review", name: "code-review", createdAt: new Date().toISOString() },
  { id: "tag-development", name: "development", createdAt: new Date().toISOString() },
  // ... more tags
];
```

### Phase 3: Storage Helpers

**Location**: `src/lib/storage.ts`

```typescript
// localStorage wrapper with error handling
export const storage = {
  getPrompts: (): Prompt[] => {
    try {
      const data = localStorage.getItem("prompts");
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Failed to load prompts:", e);
      return [];
    }
  },

  savePrompts: (prompts: Prompt[]): void => {
    try {
      localStorage.setItem("prompts", JSON.stringify(prompts));
    } catch (e) {
      if (e instanceof DOMException && e.name === "QuotaExceededError") {
        console.error("localStorage quota exceeded");
        // Could show user error toast here
      }
      throw e;
    }
  },

  // Restore UI state
  getSearchTerm: (): string => localStorage.getItem("searchTerm") || "",
  saveSearchTerm: (term: string): void => localStorage.setItem("searchTerm", term),

  getSelectedTags: (): string[] => {
    try {
      const data = localStorage.getItem("selectedTags");
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },
  saveSelectedTags: (tags: string[]): void =>
    localStorage.setItem("selectedTags", JSON.stringify(tags)),
};
```

### Phase 4: Custom Hooks

**Location**: `src/lib/hooks.ts`

```typescript
// Main data hook - loads prompts and manages state
export function usePrompts() {
  const [state, setState] = useState<AppState>({
    prompts: [],
    tags: [],
    selectedTagIds: [],
    searchTerm: "",
    selectedPromptId: null,
    isDetailModalOpen: false,
    isLoading: true,
    error: null,
  });

  // Initialize on mount
  useEffect(() => {
    try {
      const stored = storage.getPrompts();
      const prompts = stored.length > 0 ? stored : SEED_PROMPTS;

      // Compute tags from prompts
      const tagMap = new Map<string, Tag>();
      prompts.forEach(p => {
        p.tags.forEach(tagId => {
          if (!tagMap.has(tagId)) {
            const tag = SEED_TAGS.find(t => t.id === tagId);
            if (tag) tagMap.set(tagId, tag);
          }
        });
      });

      setState(prev => ({
        ...prev,
        prompts,
        tags: Array.from(tagMap.values()).sort((a, b) => a.name.localeCompare(b.name)),
        searchTerm: storage.getSearchTerm(),
        selectedTagIds: storage.getSelectedTags(),
        isLoading: false,
      }));
    } catch (e) {
      setState(prev => ({
        ...prev,
        error: "Failed to load prompts",
        isLoading: false,
      }));
    }
  }, []);

  const filteredPrompts = state.prompts.filter(prompt => {
    const matchesSearch = state.searchTerm === "" ||
      prompt.title.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
      prompt.description.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
      prompt.tags.some(tagId =>
        state.tags.find(t => t.id === tagId)?.name.toLowerCase()
          .includes(state.searchTerm.toLowerCase())
      );

    const matchesTags = state.selectedTagIds.length === 0 ||
      state.selectedTagIds.every(tagId => prompt.tags.includes(tagId));

    return matchesSearch && matchesTags;
  });

  return {
    ...state,
    filteredPrompts,
    setSearchTerm: (term: string) => {
      storage.saveSearchTerm(term);
      setState(prev => ({ ...prev, searchTerm: term }));
    },
    toggleTag: (tagId: string) => {
      const newTags = state.selectedTagIds.includes(tagId)
        ? state.selectedTagIds.filter(id => id !== tagId)
        : [...state.selectedTagIds, tagId];
      storage.saveSelectedTags(newTags);
      setState(prev => ({ ...prev, selectedTagIds: newTags }));
    },
    openDetail: (promptId: string) => {
      setState(prev => ({ ...prev, selectedPromptId: promptId, isDetailModalOpen: true }));
    },
    closeDetail: () => {
      setState(prev => ({ ...prev, isDetailModalOpen: false }));
    },
  };
}
```

### Phase 5: UI Components

**Location**: `src/components/`

Key components to implement:

1. **search-bar.tsx**: Input field for search filtering
2. **tag-filter.tsx**: Tag button group (toggleable)
3. **prompt-card.tsx**: Individual prompt card display
4. **prompt-list.tsx**: Main list with search + tag filter + card grid
5. **prompt-detail-modal.tsx**: Modal for viewing full prompt (use Shadcn Dialog)

Use Shadcn components:
- `Button` - for tag toggles and modal controls
- `Dialog` - for detail view modal
- `Card` - for prompt cards
- `Input` - for search bar
- `Badge` - for tag display

**Example (search-bar.tsx)**:
```typescript
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="mb-4">
      <Input
        placeholder="Search prompts by title, description, or tag..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full"
        autoFocus
      />
    </div>
  );
}
```

### Phase 6: Main Page

**Location**: `src/app/page.tsx`

```typescript
"use client";

import { usePrompts } from "@/lib/hooks";
import { PromptList } from "@/components/prompt-list";
import { PromptDetailModal } from "@/components/prompt-detail-modal";
import { Loader2 } from "lucide-react";

export default function Home() {
  const {
    filteredPrompts,
    tags,
    searchTerm,
    selectedTagIds,
    selectedPromptId,
    isDetailModalOpen,
    isLoading,
    error,
    setSearchTerm,
    toggleTag,
    openDetail,
    closeDetail,
    prompts,
  } = usePrompts();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  const selectedPrompt = selectedPromptId
    ? prompts.find(p => p.id === selectedPromptId)
    : null;

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Prompt Library</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <PromptList
        prompts={filteredPrompts}
        tags={tags}
        searchTerm={searchTerm}
        selectedTagIds={selectedTagIds}
        onSearchChange={setSearchTerm}
        onTagToggle={toggleTag}
        onPromptSelect={openDetail}
      />

      {selectedPrompt && (
        <PromptDetailModal
          prompt={selectedPrompt}
          tags={tags}
          isOpen={isDetailModalOpen}
          onClose={closeDetail}
        />
      )}
    </main>
  );
}
```

## Testing & Validation

### Manual Testing Checklist

- [ ] Dev server starts without errors
- [ ] Seed data loads on first visit
- [ ] Search filters work in real-time (sub-300ms)
- [ ] Tag filtering works with multiple selections
- [ ] Clicking prompt card opens detail modal
- [ ] Detail modal shows full content and tags
- [ ] Closing modal preserves search/filter state
- [ ] localStorage persists data on reload
- [ ] Responsive layout works on tablet viewport
- [ ] Keyboard navigation works (Tab, Enter, Escape)

### Performance Validation

```bash
# Check bundle size
npm run build
# Look for output: "exported as static HTML with dynamic fallback"

# Run in production mode
npm start
# Test with DevTools Performance tab for real-time search
```

## Common Tasks

### Adding More Seeded Prompts

Edit `src/lib/seed-data.ts` and add to `SEED_PROMPTS` array. Tags must reference existing tag IDs.

### Styling Adjustments

Use Tailwind CSS utilities in component className props. Edit `src/app/globals.css` for global styles.

### Component Reuse

All components should be composable and accept necessary props. Avoid hardcoded values.

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Seed data not loading | Check `localStorage` is enabled, check console for errors |
| Search not updating | Verify `setSearchTerm` is called on input change, check state |
| Tags not filtering | Ensure prompt `tags` array contains valid tag IDs from seed data |
| Modal won't open | Check `selectedPromptId` is set and prompt exists in prompts array |
| Styling looks broken | Run `npm run build` to check Tailwind compilation, verify globals.css loaded |
| Hot reload not working | Check dev server running on correct port, refresh browser |

## Next Steps

1. Implement types and seed data
2. Create storage helpers
3. Implement custom hooks for state management
4. Build UI components using Shadcn
5. Wire up main page component
6. Test all user stories manually
7. Optimize performance if needed (virtual scrolling for 100+ items)

---

**Last Updated**: 2025-11-24 | **Version**: 1.0.0