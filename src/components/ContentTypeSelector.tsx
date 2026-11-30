import { ContentTypeConfig } from "../types";

interface Props {
  contentTypes: ContentTypeConfig[];
  selectedId: string;
  onChange: (id: string) => void;
}

export function ContentTypeSelector({ contentTypes, selectedId, onChange }: Props) {
  return (
    <div className="flex gap-2">
      {contentTypes.map((type) => (
        <button
          key={type.id}
          onClick={() => onChange(type.id)}
          className={`px-4 py-1.5 rounded-full text-sm border transition ${
            selectedId === type.id
              ? "bg-accent/10 border-accent text-accent"
              : "border-border text-muted hover:text-white"
          }`}
        >
          {type.name}
        </button>
      ))}
    </div>
  );
}
