"use client";

import { Button } from "@/components/ui/button";
import { TagFilterProps } from "@/lib/types";

export function TagFilter({ tags, selectedTagIds, onToggleTag }: TagFilterProps) {
  if (tags.length === 0) {
    return null;
  }

  return (
    <div className="mb-6">
      <p className="text-sm font-medium mb-3">Filter by tags:</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Button
            key={tag.id}
            variant={selectedTagIds.includes(tag.id) ? "default" : "outline"}
            size="sm"
            onClick={() => onToggleTag(tag.id)}
          >
            {tag.name}
          </Button>
        ))}
      </div>
    </div>
  );
}
