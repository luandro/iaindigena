import { Link } from "@tanstack/react-router";

// Shared by the root notFoundComponent (client-side misses) and the /404 route
// (prerendered, copied to 404.html at the artifact root — see build:pages).
// Keep markup identical in both uses: GitHub Pages serves 404.html at unknown
// URLs, where the client router re-matches and swaps in this same component.
export function NotFoundView() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Página não encontrada · Page not found · Página no encontrada
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          O endereço não existe ou foi movido — the page you're looking for doesn't exist or has
          moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Início · Home
          </Link>
        </div>
      </div>
    </div>
  );
}
