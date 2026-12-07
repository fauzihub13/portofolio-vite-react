import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page not found — Fauzi Adi Saputra");
  return (
    <div
      className="portfolio-container"
      style={{ paddingBlock: "var(--section-space)" }}
    >
      <div className="flex max-w-[52ch] flex-col gap-6">
        <p className="type-label m-0 text-accent">404</p>
        <h1 className="type-page-title m-0 text-text">Page not found</h1>
        <p className="type-intro m-0 text-text-muted">
          That page does not exist. Pick a direction and carry on.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button to="/">Back to home</Button>
          <Button to="/project" variant="secondary">
            Browse work
          </Button>
        </div>
        <p className="type-body-small m-0 text-text-muted">
          Or read the{" "}
          <Link
            to="/resume"
            className="text-accent underline underline-offset-[3px]"
          >
            résumé
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
