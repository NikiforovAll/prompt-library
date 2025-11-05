/**
 * Core TypeScript types for AI Prompt Management Library
 * These types define the contracts between components, hooks, and storage
 */

/**
 * Prompt: A single prompt template in the library
 */
export interface Prompt {
  /** Unique identifier (UUID v4) */
  id: string;

  /** Prompt title/name (required, max 200 chars) */
  title: string;

  /** Brief description of what the prompt does (optional, max 500 chars) */
  description: string;

  /** Full prompt text/template content (optional, no length limit) */
  content: string;

  /** Array of category tags (can be empty) */
  tags: string[];

  /** ISO 8601 timestamp when prompt was created */
  createdAt: string;

  /** ISO 8601 timestamp when prompt was last updated */
  updatedAt: string;
}

/**
 * Tag: A category label derived from prompts (not separately stored)
 */
export interface Tag {
  /** Tag name (unique, max 50 chars) */
  name: string;

  /** Count of prompts with this tag (derived, not stored) */
  usageCount: number;
}

/**
 * Prompt creation input (without id and timestamps)
 */
export type CreatePromptInput = Omit<Prompt, 'id' | 'createdAt' | 'updatedAt'>;

/**
 * Prompt update input (partial fields)
 */
export type UpdatePromptInput = Partial<Omit<Prompt, 'id' | 'createdAt'>>;

/**
 * Storage structure in localStorage
 */
export interface PromptLibraryStorage {
  /** Schema version for future migrations */
  version: number;

  /** Array of all prompts */
  prompts: Prompt[];

  /** Timestamp of last modification */
  lastSync: string;
}

/**
 * Return type for usePrompts hook
 */
export interface UsePromptsReturn {
  /** All prompts in memory */
  prompts: Prompt[];

  /** Loading state (true during initial load from storage) */
  loading: boolean;

  /** Error message if any operation failed */
  error: string | null;

  /** Add a new prompt (generates id, timestamps) */
  addPrompt: (input: CreatePromptInput) => void;

  /** Update an existing prompt */
  updatePrompt: (id: string, updates: UpdatePromptInput) => void;

  /** Delete a prompt */
  deletePrompt: (id: string) => void;

  /** Initialize storage with seed data if empty */
  initializeDefaults: () => void;
}

/**
 * Return type for useFilters hook
 */
export interface UseFiltersReturn {
  /** Current search keyword */
  searchTerm: string;

  /** Currently active tag filter (null if no tag selected) */
  activeTag: string | null;

  /** Update search term */
  setSearchTerm: (term: string) => void;

  /** Update active tag (pass null to deselect) */
  setActiveTag: (tag: string | null) => void;

  /** Clear both search and tag filter */
  clearFilters: () => void;
}

/**
 * Filter operation result
 */
export interface FilterOperation {
  searchTerm: string;
  activeTag: string | null;
  resultCount: number;
}
