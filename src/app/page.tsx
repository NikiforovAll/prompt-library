"use client";

import { usePrompts } from "@/lib/hooks";
import { PromptList } from "@/components/prompt-list";
import { PromptDetailModal } from "@/components/prompt-detail-modal";
import { Loader2 } from "lucide-react";

export default function Home() {
  const {
    filteredPrompts,
    tags,
    searchTerm,
    selectedTagIds,
    selectedPromptId,
    isDetailModalOpen,
    isLoading,
    error,
    setSearchTerm,
    toggleTag,
    openDetail,
    closeDetail,
    prompts,
  } = usePrompts();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  const selectedPrompt = selectedPromptId
    ? prompts.find((p) => p.id === selectedPromptId)
    : null;

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Prompt Library</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <PromptList
        prompts={filteredPrompts}
        tags={tags}
        searchTerm={searchTerm}
        selectedTagIds={selectedTagIds}
        onSearchChange={setSearchTerm}
        onTagToggle={toggleTag}
        onPromptSelect={openDetail}
      />

      {selectedPrompt && (
        <PromptDetailModal
          prompt={selectedPrompt}
          tags={tags}
          isOpen={isDetailModalOpen}
          onClose={closeDetail}
        />
      )}
    </main>
  );
}
