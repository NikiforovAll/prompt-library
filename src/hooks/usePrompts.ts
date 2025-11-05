'use client';

import { useEffect, useState } from 'react';
import { Prompt, UsePromptsReturn } from '@/types';
import { seedData } from '@/lib/seedData';
import { storageService } from '@/lib/storage';
import { promptService } from '@/lib/prompts';

export function usePrompts(): UsePromptsReturn {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const loadPrompts = () => {
      try {
        setLoading(true);
        const stored = storageService.loadPrompts();

        if (stored.length > 0) {
          setPrompts(stored);
        } else {
          // Initialize with seed data on first load
          storageService.savePrompts(seedData);
          setPrompts(seedData);
        }
        setError(null);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to load prompts';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    loadPrompts();
  }, []);

  // Sync to localStorage whenever prompts change
  useEffect(() => {
    if (!loading && prompts.length > 0) {
      try {
        storageService.savePrompts(prompts);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to save prompts';
        setError(message);
      }
    }
  }, [prompts, loading]);

  const addPrompt = (input: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newPrompt = promptService.createPrompt(
        input.title,
        input.description,
        input.content,
        input.tags
      );
      setPrompts([...prompts, newPrompt]);
      setError(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to add prompt';
      setError(message);
    }
  };

  const updatePrompt = (
    id: string,
    updates: Partial<Omit<Prompt, 'id' | 'createdAt'>>
  ) => {
    try {
      const prompt = prompts.find((p) => p.id === id);
      if (!prompt) {
        setError('Prompt not found');
        return;
      }

      const updated = promptService.updatePrompt(prompt, updates);
      setPrompts(prompts.map((p) => (p.id === id ? updated : p)));
      setError(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update prompt';
      setError(message);
    }
  };

  const deletePrompt = (id: string) => {
    try {
      setPrompts(prompts.filter((p) => p.id !== id));
      setError(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete prompt';
      setError(message);
    }
  };

  const initializeDefaults = () => {
    try {
      storageService.savePrompts(seedData);
      setPrompts(seedData);
      setError(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to initialize defaults';
      setError(message);
    }
  };

  return {
    prompts,
    loading,
    error,
    addPrompt,
    updatePrompt,
    deletePrompt,
    initializeDefaults,
  };
}
