import { ChecklistPanel } from "../components/ChecklistPanel";

interface Props {
  contentTypeId: string;
}

export function ChecklistsPage({ contentTypeId }: Props) {
  return (
    <div className="flex-1 p-6 overflow-y-auto">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-lg font-semibold mb-1">Checklists</h2>
        <p className="text-sm text-muted mb-6">
          Track progress for the selected content type.
        </p>
        <ChecklistPanel contentTypeId={contentTypeId} />
      </div>
    </div>
  );
}
