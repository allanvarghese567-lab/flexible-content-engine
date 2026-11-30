import { getContentTypeConfig } from "../config/contentTypes";

interface Props {
  contentTypeId: string;
}

export function ChecklistPanel({ contentTypeId }: Props) {
  const config = getContentTypeConfig(contentTypeId);
  if (!config) return null;

  return (
    <div>
      <h3 className="text-xs font-medium text-muted uppercase tracking-wider mb-3">
        Checklist
      </h3>
      <div className="space-y-2">
        {config.checklist.map((item) => (
          <label key={item.id} className="flex items-start gap-2 text-sm cursor-pointer">
            <input type="checkbox" className="mt-1 rounded border-border" />
            <span className="text-muted leading-snug">{item.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
