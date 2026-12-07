import Button from "../components/ui/Button";

/*
  404 (design guide section 10): "Page not found" plus one sentence and two
  ways back.
*/
export default function NotFound() {
  return (
    <div className="atlas-container py-[var(--section-space)]">
      <p className="type-label m-0 uppercase tracking-[0.08em] text-accent">
        404
      </p>
      <h1 className="type-page-title mt-3 mb-0 max-w-[16ch]">Page not found</h1>
      <p className="type-intro mt-4 mb-0 text-text-muted">
        The page you are looking for does not exist or has moved.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button to="/">Back to home</Button>
        <Button to="/project" variant="secondary">
          Browse work
        </Button>
      </div>
    </div>
  );
}
