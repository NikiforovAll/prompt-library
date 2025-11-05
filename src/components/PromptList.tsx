'use client';

import { Prompt } from '@/types';
import { PromptCard } from './PromptCard';

interface PromptListProps {
  prompts: Prompt[];
  onPromptClick: (prompt: Prompt) => void;
}

export function PromptList({ prompts, onPromptClick }: PromptListProps) {
  if (prompts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No prompts found</p>
        <p className="text-gray-400 text-sm">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {prompts.map((prompt) => (
        <PromptCard
          key={prompt.id}
          prompt={prompt}
          onClick={onPromptClick}
        />
      ))}
    </div>
  );
}
