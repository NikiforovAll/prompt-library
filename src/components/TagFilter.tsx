'use client';

import { Tag } from '@/types';

interface TagFilterProps {
  tags: Tag[];
  activeTag: string | null;
  onTagChange: (tag: string | null) => void;
}

export function TagFilter({ tags, activeTag, onTagChange }: TagFilterProps) {
  if (tags.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <button
          key={tag.name}
          onClick={() => onTagChange(tag.name)}
          className={`px-3 py-2 rounded-full font-medium transition-colors text-sm ${
            activeTag === tag.name
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {tag.name} <span className="text-xs ml-1">({tag.usageCount})</span>
        </button>
      ))}
    </div>
  );
}
