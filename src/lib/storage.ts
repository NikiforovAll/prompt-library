import { Prompt } from "./types";

// localStorage wrapper with error handling
export const storage = {
  getPrompts: (): Prompt[] => {
    try {
      const data = localStorage.getItem("prompts");
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Failed to load prompts from storage:", e);
      return [];
    }
  },

  savePrompts: (prompts: Prompt[]): void => {
    try {
      localStorage.setItem("prompts", JSON.stringify(prompts));
    } catch (e) {
      if (e instanceof DOMException && e.name === "QuotaExceededError") {
        console.error("localStorage quota exceeded");
        throw new Error("Storage quota exceeded. Unable to save changes.");
      }
      throw e;
    }
  },

  getSearchTerm: (): string => {
    try {
      return localStorage.getItem("searchTerm") || "";
    } catch (e) {
      console.error("Failed to load search term from storage:", e);
      return "";
    }
  },

  saveSearchTerm: (term: string): void => {
    try {
      localStorage.setItem("searchTerm", term);
    } catch (e) {
      console.error("Failed to save search term:", e);
    }
  },

  getSelectedTags: (): string[] => {
    try {
      const data = localStorage.getItem("selectedTags");
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Failed to load selected tags from storage:", e);
      return [];
    }
  },

  saveSelectedTags: (tags: string[]): void => {
    try {
      localStorage.setItem("selectedTags", JSON.stringify(tags));
    } catch (e) {
      console.error("Failed to save selected tags:", e);
    }
  },
};
