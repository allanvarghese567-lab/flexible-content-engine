import { ToolsPanel } from "../components/ToolsPanel";

export function ToolsPage() {
  return (
    <div className="flex-1 p-6 overflow-y-auto">
      <div className="max-w-2xl mx-auto">
        <ToolsPanel />
      </div>
    </div>
  );
}
