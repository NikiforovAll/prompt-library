import { Prompt, PromptLibraryStorage } from '@/types';

const STORAGE_KEY = 'prompt-library';
const CURRENT_VERSION = 1;

export const storageService = {
  loadPrompts(): Prompt[] {
    if (typeof window === 'undefined') return [];

    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return [];

      const parsed: PromptLibraryStorage = JSON.parse(data);
      return parsed.prompts || [];
    } catch (error) {
      console.error('Failed to load prompts from storage:', error);
      return [];
    }
  },

  savePrompts(prompts: Prompt[]): void {
    if (typeof window === 'undefined') return;

    try {
      const data: PromptLibraryStorage = {
        version: CURRENT_VERSION,
        prompts,
        lastSync: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save prompts to storage:', error);
    }
  },

  clearStorage(): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear storage:', error);
    }
  },

  hasData(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      return localStorage.getItem(STORAGE_KEY) !== null;
    } catch {
      return false;
    }
  },
};
