import { useState, useMemo, useEffect } from "react";
import { PromptList } from "../components/PromptList";
import { DynamicPromptForm } from "../components/DynamicPromptForm";
import { ChecklistPanel } from "../components/ChecklistPanel";
import { PlanPreview } from "../components/PlanPreview";
import { youtubePrompts } from "../data/prompts/youtube.prompts";
import { kdpPrompts } from "../data/prompts/kdp.prompts";
import { Prompt } from "../types";

interface Props {
  contentTypeId: string;
}

export function PromptsPage({ contentTypeId }: Props) {
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [generatedOutput, setGeneratedOutput] = useState<string | null>(null);

  const prompts = useMemo(() => {
    if (contentTypeId === "youtube") return youtubePrompts;
    if (contentTypeId === "kdp_book") return kdpPrompts;
    return [];
  }, [contentTypeId]);

  useEffect(() => {
    if (prompts.length > 0) {
      setSelectedPrompt(prompts[0]);
      setGeneratedOutput(null);
    } else {
      setSelectedPrompt(null);
    }
  }, [contentTypeId, prompts]);

  return (
    <div className="flex-1 grid grid-cols-12 gap-0 min-h-0">
      <div className="col-span-3 border-r border-border p-4 overflow-y-auto">
        <h2 className="text-xs font-medium text-muted uppercase tracking-wider mb-3">
          Prompts ({prompts.length})
        </h2>
        <PromptList
          prompts={prompts}
          selectedId={selectedPrompt?.id}
          onSelect={(p) => {
            setSelectedPrompt(p);
            setGeneratedOutput(null);
          }}
        />
      </div>

      <div className="col-span-5 p-6 overflow-y-auto">
        {selectedPrompt ? (
          <DynamicPromptForm
            prompt={selectedPrompt}
            onGenerate={(output) => setGeneratedOutput(output)}
          />
        ) : (
          <div className="h-full flex items-center justify-center text-muted text-sm">
            Select a prompt to get started
          </div>
        )}

        {generatedOutput && (
          <div className="mt-8 border border-border rounded-lg bg-surface p-4">
            <h3 className="text-sm font-medium mb-2">Generated Prompt</h3>
            <pre className="text-xs text-muted whitespace-pre-wrap leading-relaxed">
              {generatedOutput}
            </pre>
          </div>
        )}
      </div>

      <div className="col-span-4 border-l border-border p-4 space-y-8 overflow-y-auto">
        <ChecklistPanel contentTypeId={contentTypeId} />
        <PlanPreview contentTypeId={contentTypeId} />
      </div>
    </div>
  );
}
