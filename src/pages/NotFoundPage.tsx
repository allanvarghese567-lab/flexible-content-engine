import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-4xl font-bold tracking-tight">404</h1>
      <p className="text-muted text-sm max-w-sm">
        This page does not exist. The route you tried to open is not part of the app.
      </p>
      <Link
        to="/"
        className="mt-2 px-4 py-2 rounded-lg bg-accent text-black text-sm font-medium hover:bg-accent/90 transition"
      >
        Go to Prompts
      </Link>
    </div>
  );
}
