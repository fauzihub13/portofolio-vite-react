import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Work", to: "/project" },
  { label: "Résumé", to: "/resume" },
  { label: "Contact", to: "/#contact" },
];

/*
  Site header (design guide section 06/07).
  - wordmark links home, three nav items, solid background, 1px bottom border
  - desktop nav is always visible; below 600px (37.5em) a Menu disclosure
  - Escape closes the mobile menu and returns focus to the toggle
  - the mobile menu closes when a link is chosen (no effect required)
*/
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    function onKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const navLinkClass = ({ isActive }) =>
    `type-nav inline-flex min-h-11 items-center px-3 no-underline transition-colors duration-[var(--time-fast)] ${
      isActive
        ? "text-accent shadow-[inset_0_-2px_0_var(--color-accent)]"
        : "text-text-muted hover:text-text"
    }`;

  return (
    <header
      className="sticky top-0 z-10 border-b border-border bg-bg"
      style={{ minHeight: "var(--header-height)" }}
    >
      <div className="atlas-container flex h-[var(--header-height)] items-center justify-between gap-4">
        <NavLink
          to="/"
          className="type-nav text-text no-underline hover:text-accent"
          aria-label="Fauzi Adi Saputra — home"
        >
          Fauzi Adi Saputra
        </NavLink>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden min-[600px]:block">
          <ul className="m-0 flex list-none items-center gap-3 p-0">
            {navItems.map((item) => (
              <li key={item.label}>
                <NavLink to={item.to} className={navLinkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile menu toggle */}
        <button
          ref={toggleRef}
          type="button"
          className="type-nav inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] border border-accent bg-surface px-3 text-text min-[600px]:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
          <span aria-hidden="true">{open ? "▲" : "▼"}</span>
        </button>
      </div>

      {/* Mobile menu — solid surface before page content */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Primary mobile"
          className="border-t border-border bg-surface min-[600px]:hidden"
        >
          <ul className="atlas-container m-0 flex list-none flex-col gap-1 py-2 ps-0 pe-0">
            {navItems.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.to}
                  className={navLinkClass}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
