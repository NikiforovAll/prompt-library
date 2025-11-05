/**
 * Service contracts - business logic interfaces for the prompt library
 */

import type { Prompt, Tag } from './types';

/**
 * Storage Service: Handles localStorage persistence
 */
export interface IStorageService {
  /**
   * Load all prompts from localStorage
   * @returns Prompts array or empty array if none stored
   */
  loadPrompts(): Prompt[];

  /**
   * Save all prompts to localStorage
   * @param prompts Array of prompts to save
   */
  savePrompts(prompts: Prompt[]): void;

  /**
   * Clear all data from localStorage (for reset)
   */
  clearStorage(): void;

  /**
   * Check if storage has data
   * @returns true if prompts exist in storage
   */
  hasData(): boolean;
}

/**
 * Prompt Service: Business logic for prompts
 */
export interface IPromptService {
  /**
   * Filter prompts by search term
   * @param prompts Array to filter
   * @param searchTerm Keyword to search in title/description
   * @returns Filtered prompts (case-insensitive match)
   */
  filterBySearch(prompts: Prompt[], searchTerm: string): Prompt[];

  /**
   * Filter prompts by tag
   * @param prompts Array to filter
   * @param tag Tag name to filter by
   * @returns Prompts containing the tag
   */
  filterByTag(prompts: Prompt[], tag: string): Prompt[];

  /**
   * Combined filter: search AND tag
   * @param prompts Array to filter
   * @param searchTerm Keyword search
   * @param tag Tag filter (null = no tag filter)
   * @returns Prompts matching both criteria
   */
  filterPrompts(prompts: Prompt[], searchTerm: string, tag: string | null): Prompt[];

  /**
   * Extract all unique tags from prompts
   * @param prompts Array to extract tags from
   * @returns Array of unique tag names, sorted alphabetically
   */
  extractTags(prompts: Prompt[]): Tag[];

  /**
   * Validate prompt data
   * @param prompt Prompt to validate
   * @returns Error message if invalid, null if valid
   */
  validatePrompt(prompt: Prompt): string | null;

  /**
   * Create new prompt with auto-generated id and timestamps
   * @param title Prompt title
   * @param description Prompt description
   * @param content Prompt content
   * @param tags Prompt tags
   * @returns New Prompt object
   */
  createPrompt(
    title: string,
    description: string,
    content: string,
    tags: string[]
  ): Prompt;

  /**
   * Update existing prompt
   * @param prompt Original prompt
   * @param updates Fields to update (omits id, createdAt)
   * @returns Updated prompt with new updatedAt
   */
  updatePrompt(prompt: Prompt, updates: Partial<Omit<Prompt, 'id' | 'createdAt'>>): Prompt;
}

/**
 * UI Component Contracts
 */

/**
 * SearchBar Component Props
 */
export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

/**
 * TagFilter Component Props
 */
export interface TagFilterProps {
  tags: Tag[];
  activeTag: string | null;
  onTagChange: (tag: string | null) => void;
}

/**
 * PromptCard Component Props
 */
export interface PromptCardProps {
  prompt: Prompt;
  onClick: (prompt: Prompt) => void;
  isSelected?: boolean;
}

/**
 * PromptList Component Props
 */
export interface PromptListProps {
  prompts: Prompt[];
  onPromptClick: (prompt: Prompt) => void;
  selectedId?: string;
  emptyMessage?: string;
}

/**
 * PromptDetail Component Props
 */
export interface PromptDetailProps {
  prompt: Prompt;
  onClose: () => void;
  onCopy: (text: string) => void;
}
