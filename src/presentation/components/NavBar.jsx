import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DownloadCV from "./DownloadCV";
import NavBarItem from "./NavBarItem";
import ProfileButton from "./ProfileButton";

const navItems = [
  { label: "Home", indexLabel: "01", url: "/" },
  { label: "Resume", indexLabel: "02", url: "/resume" },
  { label: "Projects", indexLabel: "03", url: "/project" },
];

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#121110]/88 backdrop-blur-[3px] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-6">
        {/* Left: Brand Identity + Primary Nav (Inngest rhythm) */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center gap-2.5 group min-h-[44px]"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                x="2"
                y="4"
                width="9"
                height="16"
                rx="2"
                stroke="#f6f6f6"
                strokeWidth="2"
              />
              <rect
                x="13"
                y="4"
                width="9"
                height="16"
                rx="2"
                fill="#f65c4f"
              />
            </svg>
            <span className="type-label-md text-[#f6f6f6] group-hover:text-[#f65c4f] transition-colors tracking-[1.2px] font-semibold">
              FAUZI
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-2"
          >
            {navItems.map((item) => (
              <NavBarItem
                key={item.url}
                label={item.label}
                indexLabel={item.indexLabel}
                url={item.url}
              />
            ))}
          </nav>
        </div>

        {/* Right: Clean Mono Utility Links + Inverted White Primary CTA */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="https://github.com/fauzihub13"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ops-tertiary text-[#f6f6f6]/85 inline-flex items-center gap-1.5"
          >
            <img
              src="/icons/github.png"
              alt=""
              aria-hidden="true"
              width={14}
              height={14}
              className="invert brightness-95"
            />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/fauziaditra/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ops-tertiary text-[#f6f6f6]/85"
          >
            LinkedIn
          </a>
          <a
            href="mailto:fauzisaputra.it@gmail.com"
            className="btn-ops-tertiary text-[#f6f6f6]/85"
          >
            Email
          </a>
          <DownloadCV variant="primary" />
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-white/15 bg-[#1c1c1c] text-[#f6f6f6] hover:border-[#f65c4f] transition-colors cursor-pointer"
        >
          {menuOpen ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-white/15 bg-[#0c0a09] px-5 py-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2.5">
            {navItems.map((item) => (
              <NavBarItem
                key={item.url}
                label={item.label}
                indexLabel={item.indexLabel}
                url={item.url}
                mobile
                onSelect={() => setMenuOpen(false)}
              />
            ))}
          </nav>

          <div className="mt-5 pt-5 border-t border-white/15 flex flex-col gap-3">
            <div className="grid grid-cols-3 gap-2">
              <ProfileButton
                imagePath="/icons/github.png"
                goTo="https://github.com/fauzihub13"
                label="GitHub"
              />
              <ProfileButton
                imagePath="/icons/linkedin.png"
                goTo="https://www.linkedin.com/in/fauziaditra/"
                label="LinkedIn"
              />
              <ProfileButton
                imagePath="/icons/gmail.png"
                goTo="mailto:fauzisaputra.it@gmail.com"
                label="Email"
              />
            </div>
            <DownloadCV variant="primary" className="w-full min-h-[44px]" />
          </div>
        </div>
      )}
    </header>
  );
}
