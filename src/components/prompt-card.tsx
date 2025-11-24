"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PromptCardProps } from "@/lib/types";

export function PromptCard({ prompt, tags, onSelect }: PromptCardProps) {
  const promptTags = tags.filter((t) => prompt.tags.includes(t.id));

  return (
    <Card
      className="cursor-pointer hover:shadow-md transition-shadow"
      onClick={() => onSelect(prompt.id)}
    >
      <CardHeader>
        <CardTitle className="line-clamp-2">{prompt.title}</CardTitle>
        <CardDescription className="line-clamp-2">{prompt.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {promptTags.map((tag) => (
            <Badge key={tag.id} variant="secondary">
              {tag.name}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
