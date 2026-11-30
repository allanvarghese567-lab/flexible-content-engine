import { useState, useEffect } from "react";
import { Tool } from "../types";
import { defaultTools } from "../data/tools/default.tools";
import { AddToolModal } from "./AddToolModal";

const STORAGE_KEY = "content_engine_tools";

function loadTools(): Tool[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const userTools: Tool[] = JSON.parse(stored);
      return [...defaultTools, ...userTools];
    }
  } catch {}
  return [...defaultTools];
}

function saveUserTools(tools: Tool[]) {
  const userTools = tools.filter((t) => !t.isSystem);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(userTools));
}

export function ToolsPanel() {
  const [tools, setTools] = useState<Tool[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setTools(loadTools());
  }, []);

  const handleAddTool = (tool: Omit<Tool, "id" | "createdAt" | "isSystem">) => {
    const newTool: Tool = {
      ...tool,
      id: crypto.randomUUID(),
      isSystem: false,
      createdAt: new Date().toISOString(),
    };

    const updated = [...tools, newTool];
    setTools(updated);
    saveUserTools(updated);
    setIsModalOpen(false);
  };

  const handleDeleteTool = (id: string) => {
    const updated = tools.filter((t) => t.id !== id);
    setTools(updated);
    saveUserTools(updated);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-medium">Tools</h2>
          <p className="text-xs text-muted mt-0.5">
            Start free. Prices and availability change, so check each provider's current terms.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="text-sm bg-accent text-black px-3 py-1.5 rounded-lg font-medium hover:bg-accent/90 transition"
        >
          + Add Tool
        </button>
      </div>

      <div className="space-y-2 overflow-y-auto flex-1 pr-1">
        {tools.map((tool) => (
          <div
            key={tool.id}
            className="border border-border rounded-xl px-4 py-3 flex items-start justify-between gap-3 hover:bg-white/[0.03] transition"
          >
            <div className="min-w-0">
              <div className="font-medium text-sm">{tool.name}</div>
              <div className="text-xs text-muted mt-0.5">{tool.description}</div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs text-accent whitespace-nowrap">{tool.pricing}</span>
              {!tool.isSystem && (
                <button
                  onClick={() => handleDeleteTool(tool.id)}
                  className="text-xs text-muted hover:text-red-400 transition"
                  title="Remove tool"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <AddToolModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddTool}
      />
    </div>
  );
}
