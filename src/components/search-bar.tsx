"use client";

import { Input } from "@/components/ui/input";
import { SearchBarProps } from "@/lib/types";

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="mb-6">
      <Input
        placeholder="Search prompts by title, description, or tag..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full"
        autoFocus
      />
    </div>
  );
}
