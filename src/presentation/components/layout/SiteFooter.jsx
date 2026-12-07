import { Link } from "react-router-dom";
import { contactLinks, profile } from "../../../data/projects";

/*
  Site footer (design guide section 06): 1px top border, contact summary, and
  route links that help move between pages.
*/
export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-[var(--section-space)] border-t border-border bg-bg">
      <div className="atlas-container grid gap-8 py-8 md:grid-cols-2">
        <div>
          <p className="type-small-heading m-0">{profile.name}</p>
          <p className="type-body-small mt-2 mb-0 max-w-[40ch] text-text-muted">
            {profile.role}. Based in {profile.location}.
          </p>
        </div>

        <div className="flex flex-col gap-6 md:items-end">
          <nav aria-label="Footer">
            <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 md:justify-end">
              {[
                { label: "Work", to: "/project" },
                { label: "Résumé", to: "/resume" },
                { label: "Home", to: "/" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="type-nav inline-flex min-h-11 items-center text-text-muted no-underline hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 md:justify-end">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="type-nav inline-flex min-h-11 items-center text-accent no-underline underline-offset-2 hover:underline"
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="atlas-container py-4">
          <p className="type-label m-0 text-text-muted">
            © {year} {profile.name} · Built with React
          </p>
        </div>
      </div>
    </footer>
  );
}
