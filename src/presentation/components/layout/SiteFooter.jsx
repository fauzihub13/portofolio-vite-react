import { Link } from "react-router-dom";
import { contactLinks, profile } from "../../../data/projects";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="portfolio-container section-space">
        <div className="portfolio-grid">
          <div className="col-span-4 md:col-span-4 flex flex-col gap-2">
            <p className="type-small-heading">{profile.name}</p>
            <p className="type-body-small text-text-muted">
              {profile.role} · {profile.location}
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="col-span-4 md:col-span-4 flex flex-col gap-1"
          >
            <Link to="/project" className="nav-link type-nav self-start">
              Work
            </Link>
            <Link to="/resume" className="nav-link type-nav self-start">
              Résumé
            </Link>
            <Link to="/#contact" className="nav-link type-nav self-start">
              Contact
            </Link>
          </nav>

          <div className="col-span-4 md:col-span-4 flex flex-col gap-1">
            {contactLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="nav-link type-nav self-start"
                {...(link.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
