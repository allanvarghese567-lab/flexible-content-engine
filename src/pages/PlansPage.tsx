import { PlanPreview } from "../components/PlanPreview";

interface Props {
  contentTypeId: string;
}

export function PlansPage({ contentTypeId }: Props) {
  return (
    <div className="flex-1 p-6 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-lg font-semibold mb-1">Plans</h2>
        <p className="text-sm text-muted mb-6">
          Sample content plans for the selected content type.
        </p>
        <PlanPreview contentTypeId={contentTypeId} />
      </div>
    </div>
  );
}
