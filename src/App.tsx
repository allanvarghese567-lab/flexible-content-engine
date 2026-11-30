import { useState, useMemo, useEffect } from "react";
import { ContentTypeSelector } from "./components/ContentTypeSelector";
import { PromptList } from "./components/PromptList";
import { DynamicPromptForm } from "./components/DynamicPromptForm";
import { ChecklistPanel } from "./components/ChecklistPanel";
import { PlanPreview } from "./components/PlanPreview";
import { ToolsPanel } from "./components/ToolsPanel";
import { getAllContentTypes } from "./config/contentTypes";
import { youtubePrompts } from "./data/prompts/youtube.prompts";
import { kdpPrompts } from "./data/prompts/kdp.prompts";
import { Prompt } from "./types";

type MainTab = "prompts" | "plans" | "checklists" | "tools";

function App() {
  const contentTypes = getAllContentTypes();
  const [selectedTypeId, setSelectedTypeId] = useState(contentTypes[0]?.id || "youtube");
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [generatedOutput, setGeneratedOutput] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<MainTab>("prompts");

  const currentType = contentTypes.find((t) => t.id === selectedTypeId);

  const prompts = useMemo(() => {
    if (selectedTypeId === "youtube") return youtubePrompts;
    if (selectedTypeId === "kdp_book") return kdpPrompts;
    return [];
  }, [selectedTypeId]);

  useEffect(() => {
    if (prompts.length > 0) {
      setSelectedPrompt(prompts[0]);
      setGeneratedOutput(null);
    } else {
      setSelectedPrompt(null);
    }
  }, [selectedTypeId, prompts]);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-surface p-5 flex flex-col gap-6">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">Content Engine</h1>
          <p className="text-xs text-muted mt-1">Flexible AI content system</p>
        </div>

        <nav className="space-y-1 text-sm">
          {([
            ["prompts", "Prompts"],
            ["plans", "Plans"],
            ["checklists", "Checklists"],
            ["tools", "Tools"],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`w-full text-left px-3 py-2 rounded-md transition ${
                activeTab === id
                  ? "bg-white/5 text-white"
                  : "text-muted hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="mt-auto text-xs text-muted">
          v0.1.0 · Content-Type driven
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="border-b border-border px-6 py-4 flex items-center justify-between gap-4">
          <ContentTypeSelector
            contentTypes={contentTypes}
            selectedId={selectedTypeId}
            onChange={(id) => {
              setSelectedTypeId(id);
              setGeneratedOutput(null);
            }}
          />
          <div className="text-sm text-muted truncate">{currentType?.description}</div>
        </header>

        {/* Tools Tab */}
        {activeTab === "tools" && (
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-2xl mx-auto">
              <ToolsPanel />
            </div>
          </div>
        )}

        {/* Prompts Tab (default) */}
        {activeTab === "prompts" && (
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
              <ChecklistPanel contentTypeId={selectedTypeId} />
              <PlanPreview contentTypeId={selectedTypeId} />
            </div>
          </div>
        )}

        {/* Placeholder for other tabs */}
        {(activeTab === "plans" || activeTab === "checklists") && (
          <div className="flex-1 flex items-center justify-center text-muted text-sm">
            {activeTab === "plans" ? "Plans view coming soon" : "Full checklist view coming soon"}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
