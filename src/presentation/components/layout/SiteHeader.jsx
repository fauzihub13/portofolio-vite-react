import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "../ui/Button";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/project", label: "Work" },
  { to: "/resume", label: "Résumé" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  // Escape closes the mobile disclosure and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = ({ isActive }) =>
    `nav-link type-nav${isActive ? "" : ""}`;

  return (
    <header className="site-header">
      <div className="portfolio-container flex min-h-[var(--header-height)] items-center justify-between gap-4">
        <Link
          to="/"
          className="type-nav text-text no-underline"
          aria-label="Fauzi Adi Saputra — home"
        >
          Fauzi&nbsp;Adi&nbsp;Saputra
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden sm:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={linkClass}
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/#contact" className="nav-link type-nav">
            Contact
          </Link>
        </nav>

        {/* Mobile disclosure */}
        <button
          ref={toggleRef}
          type="button"
          className="nav-link type-nav sm:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile menu — solid surface, vertical links (default reachable) */}
      {open ? (
        <div
          id="site-menu"
          className="sm:hidden border-t border-border bg-surface"
        >
          <nav
            aria-label="Mobile"
            className="portfolio-container flex flex-col py-2"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/#contact"
              className="nav-link type-nav"
              onClick={() => setOpen(false)}
            >
              Contact
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
