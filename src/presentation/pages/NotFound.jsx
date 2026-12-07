import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Button from "../components/ui/Button";

export default function NotFound() {
  useDocumentTitle("Page not found — Fauzi Adi Saputra");

  return (
    <section className="portfolio-container section-space">
      <p className="type-label text-text-muted">404</p>
      <h1 className="type-page-title mt-4">Page not found</h1>
      <p className="type-body text-text-muted mt-4 intro-clamp">
        That URL doesn&apos;t lead anywhere. Use one of these instead.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/" variant="primary">
          Back to home
        </Button>
        <Button to="/project" variant="secondary">
          Browse work
        </Button>
      </div>
    </section>
  );
}
