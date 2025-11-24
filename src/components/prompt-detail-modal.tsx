"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PromptDetailModalProps } from "@/lib/types";
import { Copy, Check } from "lucide-react";

export function PromptDetailModal({
  prompt,
  tags,
  isOpen,
  onClose,
}: PromptDetailModalProps) {
  const [copied, setCopied] = useState(false);

  if (!prompt) return null;

  const promptTags = tags.filter((t) => prompt.tags.includes(t.id));

  const handleCopy = () => {
    navigator.clipboard
      .writeText(prompt.content)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.error("Failed to copy:", err);
      });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{prompt.title}</DialogTitle>
          <DialogDescription>{prompt.description}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Tags */}
          <div>
            <p className="text-sm font-medium mb-2">Tags:</p>
            <div className="flex flex-wrap gap-2">
              {promptTags.map((tag) => (
                <Badge key={tag.id} variant="secondary">
                  {tag.name}
                </Badge>
              ))}
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-medium mb-2">Content:</p>
            <div className="bg-muted p-4 rounded-lg whitespace-pre-wrap break-words text-sm max-h-96 overflow-y-auto">
              {prompt.content}
            </div>
          </div>

          {/* Copy Button */}
          <Button onClick={handleCopy} className="w-full" variant="default">
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Copy to Clipboard
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
