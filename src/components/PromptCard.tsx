'use client';

import { Prompt } from '@/types';
import { truncateText } from '@/lib/utils';

interface PromptCardProps {
  prompt: Prompt;
  onClick: (prompt: Prompt) => void;
}

export function PromptCard({ prompt, onClick }: PromptCardProps) {
  return (
    <div
      onClick={() => onClick(prompt)}
      className="p-4 border border-gray-200 rounded-lg hover:shadow-lg hover:border-gray-300 cursor-pointer transition-all bg-white"
    >
      <h3 className="font-semibold text-lg text-gray-900 mb-2">{prompt.title}</h3>
      <p className="text-gray-600 text-sm mb-3">
        {truncateText(prompt.description, 100) || 'No description'}
      </p>
      <div className="flex flex-wrap gap-2">
        {prompt.tags.length > 0 ? (
          prompt.tags.map((tag) => (
            <span
              key={tag}
              className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
            >
              {tag}
            </span>
          ))
        ) : (
          <span className="text-gray-400 text-xs italic">No tags</span>
        )}
      </div>
    </div>
  );
}
