// Prompt entity
export interface Prompt {
  id: string;
  title: string;
  description: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

// Tag entity (derived from prompts)
export interface Tag {
  name: string;
  usageCount: number;
}

// Storage structure
export interface PromptLibraryStorage {
  version: number;
  prompts: Prompt[];
  lastSync: string;
}

// Hook return types
export interface UsePromptsReturn {
  prompts: Prompt[];
  loading: boolean;
  error: string | null;
  addPrompt: (input: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updatePrompt: (id: string, updates: Partial<Omit<Prompt, 'id' | 'createdAt'>>) => void;
  deletePrompt: (id: string) => void;
  initializeDefaults: () => void;
}

export interface UseFiltersReturn {
  searchTerm: string;
  activeTag: string | null;
  setSearchTerm: (term: string) => void;
  setActiveTag: (tag: string | null) => void;
  clearFilters: () => void;
}
