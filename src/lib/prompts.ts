import { Prompt, Tag } from '@/types';
import { generateUUID, getCurrentTimestamp } from './utils';

export const promptService = {
  filterBySearch(prompts: Prompt[], searchTerm: string): Prompt[] {
    if (!searchTerm.trim()) return prompts;

    const search = searchTerm.toLowerCase();
    return prompts.filter(
      (p) =>
        p.title.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search)
    );
  },

  filterByTag(prompts: Prompt[], tag: string): Prompt[] {
    if (!tag) return prompts;
    return prompts.filter((p) => p.tags.includes(tag));
  },

  filterPrompts(
    prompts: Prompt[],
    searchTerm: string,
    activeTag: string | null
  ): Prompt[] {
    let filtered = prompts;

    if (searchTerm.trim()) {
      filtered = this.filterBySearch(filtered, searchTerm);
    }

    if (activeTag) {
      filtered = this.filterByTag(filtered, activeTag);
    }

    return filtered;
  },

  extractTags(prompts: Prompt[]): Tag[] {
    const tagMap = new Map<string, number>();

    prompts.forEach((p) => {
      p.tags.forEach((tag) => {
        tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
      });
    });

    return Array.from(tagMap.entries())
      .map(([name, usageCount]) => ({ name, usageCount }))
      .sort((a, b) => a.name.localeCompare(b.name));
  },

  validatePrompt(prompt: Prompt): string | null {
    if (!prompt.title || prompt.title.trim() === '') {
      return 'Title is required';
    }

    if (prompt.title.length > 200) {
      return 'Title must be less than 200 characters';
    }

    if (!Array.isArray(prompt.tags)) {
      return 'Tags must be an array';
    }

    const uniqueTags = new Set(prompt.tags);
    if (uniqueTags.size !== prompt.tags.length) {
      return 'Duplicate tags are not allowed';
    }

    return null;
  },

  createPrompt(
    title: string,
    description: string,
    content: string,
    tags: string[]
  ): Prompt {
    const prompt: Prompt = {
      id: generateUUID(),
      title,
      description,
      content,
      tags,
      createdAt: getCurrentTimestamp(),
      updatedAt: getCurrentTimestamp(),
    };

    const error = this.validatePrompt(prompt);
    if (error) {
      throw new Error(error);
    }

    return prompt;
  },

  updatePrompt(
    prompt: Prompt,
    updates: Partial<Omit<Prompt, 'id' | 'createdAt'>>
  ): Prompt {
    const updated: Prompt = {
      ...prompt,
      ...updates,
      id: prompt.id,
      createdAt: prompt.createdAt,
      updatedAt: getCurrentTimestamp(),
    };

    const error = this.validatePrompt(updated);
    if (error) {
      throw new Error(error);
    }

    return updated;
  },
};
