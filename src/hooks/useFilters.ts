'use client';

import { useState } from 'react';
import { UseFiltersReturn } from '@/types';

export function useFilters(): UseFiltersReturn {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTag, setActiveTagState] = useState<string | null>(null);

  const setActiveTag = (tag: string | null) => {
    // Toggle logic: if clicking the same tag, deselect it
    if (tag === activeTag) {
      setActiveTagState(null);
    } else {
      setActiveTagState(tag);
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setActiveTagState(null);
  };

  return {
    searchTerm,
    activeTag,
    setSearchTerm,
    setActiveTag,
    clearFilters,
  };
}
