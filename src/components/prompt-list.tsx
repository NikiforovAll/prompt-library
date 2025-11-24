"use client";

import { SearchBar } from "./search-bar";
import { TagFilter } from "./tag-filter";
import { PromptCard } from "./prompt-card";
import { PromptListProps } from "@/lib/types";

export function PromptList({
  prompts,
  tags,
  searchTerm,
  selectedTagIds,
  onSearchChange,
  onTagToggle,
  onPromptSelect,
}: PromptListProps) {
  const hasFilters = searchTerm !== "" || selectedTagIds.length > 0;
  const noResults = hasFilters && prompts.length === 0;

  return (
    <div>
      <SearchBar value={searchTerm} onChange={onSearchChange} />
      <TagFilter
        tags={tags}
        selectedTagIds={selectedTagIds}
        onToggleTag={onTagToggle}
      />

      {noResults ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-2">No prompts found</p>
          {searchTerm && selectedTagIds.length > 0 && (
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filters
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {prompts.map((prompt) => (
            <PromptCard
              key={prompt.id}
              prompt={prompt}
              tags={tags}
              onSelect={onPromptSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}
