/**
 * Data Contracts
 *
 * TypeScript interfaces defining the contract between components and data layer.
 * These interfaces are the source of truth for data shape and component props.
 *
 * Location: specs/003-prompt-library/contracts/
 * Usage: Import these in src/ components and hooks for type safety
 */

// ============================================================================
// CORE ENTITY CONTRACTS
// ============================================================================

/**
 * Prompt entity contract
 * Represents a reusable AI prompt template
 */
export interface Prompt {
  /** Unique identifier */
  id: string;

  /** Prompt title (1-200 chars, required) */
  title: string;

  /** Short description/summary (max 500 chars, optional) */
  description: string;

  /** Full prompt content/template (required) */
  content: string;

  /** Array of tag IDs associated with this prompt */
  tags: string[];

  /** ISO 8601 creation timestamp */
  createdAt: string;

  /** ISO 8601 last update timestamp */
  updatedAt: string;
}

/**
 * Tag entity contract
 * Represents a category or classification label
 */
export interface Tag {
  /** Unique identifier */
  id: string;

  /** Display name (1-100 chars, unique, case-insensitive) */
  name: string;

  /** ISO 8601 creation timestamp */
  createdAt: string;
}

// ============================================================================
// APPLICATION STATE CONTRACT
// ============================================================================

/**
 * Root application state contract
 * Defines the complete state shape for the prompt library
 */
export interface AppState {
  /** Array of all loaded prompts */
  prompts: Prompt[];

  /** Array of all unique tags across prompts */
  tags: Tag[];

  /** Currently selected tag filter IDs (for AND logic filtering) */
  selectedTagIds: string[];

  /** Current search query string */
  searchTerm: string;

  /** ID of prompt currently in detail view (null if modal closed) */
  selectedPromptId: string | null;

  /** Detail modal visibility state */
  isDetailModalOpen: boolean;

  /** Data loading state (true during initialization) */
  isLoading: boolean;

  /** Error message if any operation failed (null if no error) */
  error: string | null;
}

/**
 * Derived/computed state (not stored, calculated from AppState)
 * These are filtered prompts based on current search and tag filters
 */
export interface DerivedState {
  /** Prompts matching current search term AND all selected tags */
  filteredPrompts: Prompt[];

  /** Selected prompt object (if any) */
  selectedPrompt: Prompt | null;
}

// ============================================================================
// COMPONENT PROP CONTRACTS
// ============================================================================

/**
 * Search bar component props
 */
export interface SearchBarProps {
  /** Current search term value */
  value: string;

  /** Callback when user types (receives new value) */
  onChange: (value: string) => void;

  /** Optional placeholder text */
  placeholder?: string;
}

/**
 * Tag filter component props
 */
export interface TagFilterProps {
  /** Available tags to display as filter buttons */
  tags: Tag[];

  /** Currently selected tag IDs */
  selectedTagIds: string[];

  /** Callback when user clicks a tag button */
  onToggleTag: (tagId: string) => void;
}

/**
 * Prompt card component props
 */
export interface PromptCardProps {
  /** Prompt to display */
  prompt: Prompt;

  /** Available tags for reference (to display tag names) */
  tags: Tag[];

  /** Callback when user clicks card */
  onSelect: (promptId: string) => void;
}

/**
 * Prompt list/grid component props
 */
export interface PromptListProps {
  /** Filtered list of prompts to display */
  prompts: Prompt[];

  /** Available tags */
  tags: Tag[];

  /** Current search term */
  searchTerm: string;

  /** Currently selected tag filter IDs */
  selectedTagIds: string[];

  /** Callback when search changes */
  onSearchChange: (value: string) => void;

  /** Callback when tag filter changes */
  onTagToggle: (tagId: string) => void;

  /** Callback when prompt is selected */
  onPromptSelect: (promptId: string) => void;
}

/**
 * Detail modal component props
 */
export interface PromptDetailModalProps {
  /** Prompt to display (null if modal should be hidden) */
  prompt: Prompt | null;

  /** Available tags for reference */
  tags: Tag[];

  /** Modal visibility state */
  isOpen: boolean;

  /** Callback when user closes modal */
  onClose: () => void;
}

// ============================================================================
// HOOK CONTRACTS
// ============================================================================

/**
 * Return type of usePrompts hook
 * Main hook managing all application state and actions
 */
export interface UsePromptsReturn extends AppState {
  /** Computed: filtered prompts based on search and tags */
  filteredPrompts: Prompt[];

  /** Update search term */
  setSearchTerm: (term: string) => void;

  /** Toggle tag selection for filtering */
  toggleTag: (tagId: string) => void;

  /** Open detail modal for specific prompt */
  openDetail: (promptId: string) => void;

  /** Close detail modal (preserves search/filter state) */
  closeDetail: () => void;
}

// ============================================================================
// STORAGE CONTRACTS
// ============================================================================

/**
 * Storage service contract
 * Defines interface for localStorage operations
 */
export interface StorageService {
  /** Load prompts from storage or return empty array if none exist */
  getPrompts: () => Prompt[];

  /** Save prompts array to storage */
  savePrompts: (prompts: Prompt[]) => void;

  /** Get last stored search term (or empty string) */
  getSearchTerm: () => string;

  /** Save search term */
  saveSearchTerm: (term: string) => void;

  /** Get last stored selected tag IDs */
  getSelectedTags: () => string[];

  /** Save selected tag IDs */
  saveSelectedTags: (tags: string[]) => void;
}

// ============================================================================
// VALIDATION CONTRACTS
// ============================================================================

/**
 * Validation result contract
 * Returned from validation functions
 */
export interface ValidationResult {
  /** Whether validation passed */
  valid: boolean;

  /** Error message if validation failed */
  error?: string;
}

/**
 * Validation error details
 */
export interface ValidationError {
  field: string;
  message: string;
}

// ============================================================================
// SEED DATA CONTRACTS
// ============================================================================

/**
 * Seed data structure
 * Used to initialize application with realistic data
 */
export interface SeedData {
  prompts: Prompt[];
  tags: Tag[];
}

// ============================================================================
// EVENT CONTRACTS
// ============================================================================

/**
 * Events emitted during application lifecycle
 */
export enum AppEvent {
  PROMPTS_LOADED = "prompts:loaded",
  SEARCH_UPDATED = "search:updated",
  TAGS_FILTERED = "tags:filtered",
  PROMPT_SELECTED = "prompt:selected",
  DETAIL_MODAL_OPENED = "detail-modal:opened",
  DETAIL_MODAL_CLOSED = "detail-modal:closed",
  ERROR_OCCURRED = "error:occurred",
}

/**
 * Event detail payload
 */
export interface AppEventPayload {
  [AppEvent.PROMPTS_LOADED]: { count: number };
  [AppEvent.SEARCH_UPDATED]: { term: string };
  [AppEvent.TAGS_FILTERED]: { tagIds: string[] };
  [AppEvent.PROMPT_SELECTED]: { promptId: string };
  [AppEvent.DETAIL_MODAL_OPENED]: { promptId: string };
  [AppEvent.DETAIL_MODAL_CLOSED]: {};
  [AppEvent.ERROR_OCCURRED]: { error: string };
}

// ============================================================================
// UTILITY TYPE CONTRACTS
// ============================================================================

/**
 * Paginated result contract (for future use if pagination added)
 */
export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

/**
 * Result wrapper for operations that can fail
 */
export interface Result<T, E = string> {
  success: boolean;
  data?: T;
  error?: E;
}

// Note: All contracts are exported as individual type exports above.
// Import what you need from this file in src/ components and hooks.
