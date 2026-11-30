import { Prompt } from "../types";

interface Props {
  prompts: Prompt[];
  selectedId?: string;
  onSelect: (prompt: Prompt) => void;
}

export function PromptList({ prompts, selectedId, onSelect }: Props) {
  return (
    <div className="space-y-1">
      {prompts.map((prompt) => (
        <button
          key={prompt.id}
          onClick={() => onSelect(prompt)}
          className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition ${
            selectedId === prompt.id
              ? "bg-white/10 text-white"
              : "text-muted hover:bg-white/5 hover:text-white"
          }`}
        >
          <div className="font-medium">{prompt.title.replace("PROMPT ", "")}</div>
          <div className="text-xs mt-0.5 opacity-70 line-clamp-1">{prompt.description}</div>
        </button>
      ))}
    </div>
  );
}
