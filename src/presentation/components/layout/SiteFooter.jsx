import { Link } from "react-router-dom";
import { contactLinks } from "../../../data/projects";

export default function SiteFooter() {
  return (
    <footer className="mt-[var(--section-space)] border-t border-border">
      <div className="portfolio-container flex flex-col gap-6 py-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-2">
          <p className="type-small-heading m-0 text-text">Fauzi Adi Saputra</p>
          <p className="type-body-small m-0 max-w-[34ch] text-text-muted">
            Flutter and mobile app developer based in Bogor, West Java.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            <li>
              <Link
                to="/project"
                className="type-nav inline-flex min-h-11 items-center text-text-muted no-underline hover:text-text"
              >
                Work
              </Link>
            </li>
            <li>
              <Link
                to="/resume"
                className="type-nav inline-flex min-h-11 items-center text-text-muted no-underline hover:text-text"
              >
                Résumé
              </Link>
            </li>
            <li>
              <Link
                to="/#contact"
                className="type-nav inline-flex min-h-11 items-center text-text-muted no-underline hover:text-text"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {contactLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="type-nav inline-flex min-h-11 items-center text-text-muted no-underline hover:text-text"
                {...(/^https?:/.test(link.href)
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
