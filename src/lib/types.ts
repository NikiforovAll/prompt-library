// Core data entities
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

// Application state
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

// Component props
export interface PromptCardProps {
  prompt: Prompt;
  tags: Tag[];
  onSelect: (promptId: string) => void;
}

export interface PromptDetailModalProps {
  prompt: Prompt | null;
  tags: Tag[];
  isOpen: boolean;
  onClose: () => void;
}

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export interface TagFilterProps {
  tags: Tag[];
  selectedTagIds: string[];
  onToggleTag: (tagId: string) => void;
}

export interface PromptListProps {
  prompts: Prompt[];
  tags: Tag[];
  searchTerm: string;
  selectedTagIds: string[];
  onSearchChange: (value: string) => void;
  onTagToggle: (tagId: string) => void;
  onPromptSelect: (promptId: string) => void;
}
