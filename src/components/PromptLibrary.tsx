'use client';

import { useState } from 'react';
import { Prompt } from '@/types';
import { usePrompts } from '@/hooks/usePrompts';
import { useFilters } from '@/hooks/useFilters';
import { promptService } from '@/lib/prompts';
import { SearchBar } from './SearchBar';
import { TagFilter } from './TagFilter';
import { PromptList } from './PromptList';
import { PromptDetail } from './PromptDetail';

export function PromptLibrary() {
  const { prompts, loading, error } = usePrompts();
  const { searchTerm, activeTag, setSearchTerm, setActiveTag, clearFilters } = useFilters();
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);

  const tags = promptService.extractTags(prompts);
  const filteredPrompts = promptService.filterPrompts(prompts, searchTerm, activeTag);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Loading prompts...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Prompt Library
        </h1>
        <p className="text-gray-600">
          Find and explore AI prompt templates for IT professionals
        </p>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      <div className="space-y-6">
        {/* Search Bar */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search
          </label>
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
        </div>

        {/* Tag Filters */}
        {tags.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Category
            </label>
            <TagFilter tags={tags} activeTag={activeTag} onTagChange={setActiveTag} />
            {(searchTerm || activeTag) && (
              <button
                onClick={clearFilters}
                className="mt-2 text-sm text-blue-600 hover:text-blue-800 underline"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}

        {/* Prompt List */}
        <div>
          <div className="text-sm text-gray-500 mb-4">
            Showing {filteredPrompts.length} of {prompts.length} prompts
          </div>
          <PromptList prompts={filteredPrompts} onPromptClick={setSelectedPrompt} />
        </div>
      </div>

      {/* Detail View Modal */}
      {selectedPrompt && (
        <PromptDetail prompt={selectedPrompt} onClose={() => setSelectedPrompt(null)} />
      )}
    </div>
  );
}
