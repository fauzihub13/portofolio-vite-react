import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const NAV = [
  { label: "Work", to: "/project" },
  { label: "Résumé", to: "/resume" },
  { label: "Contact", to: "/#contact" },
];

/**
 * Sticky site header: wordmark + three-item nav. Below 600px the nav collapses
 * into a disclosure menu. Links stay reachable when JS is unavailable because
 * the menu is a plain list once opened.
 */
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const { pathname, hash } = useLocation();

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    function onKey(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className="sticky top-0 z-10 border-b border-border bg-bg"
      style={{ minHeight: "var(--header-height)" }}
    >
      <div
        className="portfolio-container flex items-center justify-between gap-4"
        style={{ minHeight: "var(--header-height)" }}
      >
        <Link to="/" className="type-nav py-3 text-text no-underline">
          Fauzi Adi Saputra
        </Link>

        <nav aria-label="Primary" className="hidden min-[600px]:block">
          <ul className="m-0 flex list-none items-center gap-1 p-0">
            {NAV.map((item) => (
              <li key={item.to}>
                <HeaderLink
                  item={item}
                  currentPath={pathname}
                  currentHash={hash}
                />
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-[600px]:hidden">
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
            className="motion-safe-transition inline-flex min-h-11 min-w-11 items-center gap-2 rounded-[var(--radius-control)] border border-[var(--color-control-outline)] bg-surface px-3 type-nav text-text hover:bg-surface-raised"
          >
            Menu
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border bg-bg min-[600px]:hidden">
          <nav aria-label="Primary mobile" id="mobile-nav">
            <ul className="portfolio-container m-0 flex list-none flex-col gap-1 py-3">
              {NAV.map((item) => (
                <li key={item.to}>
                  <HeaderLink
                    item={item}
                    currentPath={pathname}
                    currentHash={hash}
                    block
                    onNavigate={closeMenu}
                  />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function HeaderLink({
  item,
  currentPath,
  currentHash,
  block = false,
  onNavigate,
}) {
  const isContact = item.to.startsWith("/#");
  const targetHash = isContact ? item.to.slice(1) : "";
  const active = isContact
    ? currentPath === "/" && currentHash === targetHash
    : currentPath === item.to || currentPath.startsWith(`${item.to}/`);

  const classes = [
    "type-nav no-underline motion-safe-transition inline-flex min-h-11 items-center rounded-[var(--radius-control)] px-3",
    block ? "w-full" : "",
    active
      ? "text-accent underline decoration-2 underline-offset-4"
      : "text-text-muted underline decoration-transparent underline-offset-4 hover:text-text",
  ]
    .filter(Boolean)
    .join(" ");

  if (isContact) {
    return (
      <Link
        to={item.to}
        className={classes}
        aria-current={active ? "page" : undefined}
        onClick={onNavigate}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <NavLink
      to={item.to}
      className={classes}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
    >
      {item.label}
    </NavLink>
  );
}
