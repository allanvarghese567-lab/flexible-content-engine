import { useState } from "react";
import { Routes, Route, NavLink, Navigate } from "react-router-dom";
import { ContentTypeSelector } from "./components/ContentTypeSelector";
import { getAllContentTypes } from "./config/contentTypes";
import { PromptsPage } from "./pages/PromptsPage";
import { PlansPage } from "./pages/PlansPage";
import { ChecklistsPage } from "./pages/ChecklistsPage";
import { ToolsPage } from "./pages/ToolsPage";
import { NotFoundPage } from "./pages/NotFoundPage";

const navItems = [
  { to: "/", label: "Prompts", end: true },
  { to: "/plans", label: "Plans" },
  { to: "/checklists", label: "Checklists" },
  { to: "/tools", label: "Tools" },
] as const;

function App() {
  const contentTypes = getAllContentTypes();
  const [selectedTypeId, setSelectedTypeId] = useState(
    contentTypes[0]?.id || "youtube"
  );

  const currentType = contentTypes.find((t) => t.id === selectedTypeId);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-surface p-5 flex flex-col gap-6">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">Content Engine</h1>
          <p className="text-xs text-muted mt-1">Flexible AI content system</p>
        </div>

        <nav className="space-y-1 text-sm">
          {navItems.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `block w-full text-left px-3 py-2 rounded-md transition ${
                  isActive
                    ? "bg-white/5 text-white"
                    : "text-muted hover:text-white"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto text-xs text-muted">
          v0.1.0 · Content-Type driven
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top bar — hidden on 404 */}
        <header className="border-b border-border px-6 py-4 flex items-center justify-between gap-4">
          <ContentTypeSelector
            contentTypes={contentTypes}
            selectedId={selectedTypeId}
            onChange={setSelectedTypeId}
          />
          <div className="text-sm text-muted truncate">
            {currentType?.description}
          </div>
        </header>

        <Routes>
          <Route path="/" element={<PromptsPage contentTypeId={selectedTypeId} />} />
          <Route path="/plans" element={<PlansPage contentTypeId={selectedTypeId} />} />
          <Route
            path="/checklists"
            element={<ChecklistsPage contentTypeId={selectedTypeId} />}
          />
          <Route path="/tools" element={<ToolsPage />} />

          {/* Explicit redirect example */}
          <Route path="/home" element={<Navigate to="/" replace />} />

          {/* Fallback route — catches everything else */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
