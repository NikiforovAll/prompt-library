"use client";

import { useState, useEffect } from "react";
import { AppState, Tag } from "./types";
import { storage } from "./storage";
import { SEED_PROMPTS, SEED_TAGS } from "./seed-data";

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

      // Compute unique tags from prompts
      const tagMap = new Map<string, Tag>();
      prompts.forEach((p) => {
        p.tags.forEach((tagId) => {
          if (!tagMap.has(tagId)) {
            const tag = SEED_TAGS.find((t) => t.id === tagId);
            if (tag) tagMap.set(tagId, tag);
          }
        });
      });

      // Sort tags alphabetically by name
      const sortedTags = Array.from(tagMap.values()).sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      setState((prev) => ({
        ...prev,
        prompts,
        tags: sortedTags,
        searchTerm: storage.getSearchTerm(),
        selectedTagIds: storage.getSelectedTags(),
        isLoading: false,
      }));

      // Save seed data to localStorage if it was empty
      if (stored.length === 0) {
        storage.savePrompts(prompts);
      }
    } catch (e) {
      console.error("Failed to initialize prompts:", e);
      setState((prev) => ({
        ...prev,
        error: "Failed to load prompts. Please refresh the page.",
        isLoading: false,
      }));
    }
  }, []);

  // Compute filtered prompts based on search and tags
  const filteredPrompts = state.prompts.filter((prompt) => {
    const matchesSearch =
      state.searchTerm === "" ||
      prompt.title.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
      prompt.description
        .toLowerCase()
        .includes(state.searchTerm.toLowerCase()) ||
      prompt.tags.some((tagId) =>
        state.tags
          .find((t) => t.id === tagId)
          ?.name.toLowerCase()
          .includes(state.searchTerm.toLowerCase())
      );

    const matchesTags =
      state.selectedTagIds.length === 0 ||
      state.selectedTagIds.every((tagId) => prompt.tags.includes(tagId));

    return matchesSearch && matchesTags;
  });

  const setSearchTerm = (term: string) => {
    storage.saveSearchTerm(term);
    setState((prev) => ({ ...prev, searchTerm: term }));
  };

  const toggleTag = (tagId: string) => {
    const newTags = state.selectedTagIds.includes(tagId)
      ? state.selectedTagIds.filter((id) => id !== tagId)
      : [...state.selectedTagIds, tagId];
    storage.saveSelectedTags(newTags);
    setState((prev) => ({ ...prev, selectedTagIds: newTags }));
  };

  const openDetail = (promptId: string) => {
    setState((prev) => ({
      ...prev,
      selectedPromptId: promptId,
      isDetailModalOpen: true,
    }));
  };

  const closeDetail = () => {
    setState((prev) => ({ ...prev, isDetailModalOpen: false }));
  };

  return {
    ...state,
    filteredPrompts,
    setSearchTerm,
    toggleTag,
    openDetail,
    closeDetail,
  };
}
