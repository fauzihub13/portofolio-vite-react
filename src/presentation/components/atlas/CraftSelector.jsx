import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import MediaFrame from "../ui/MediaFrame";
import TechTag from "../ui/TechTag";

/**
 * Signature interaction (§08, §09 state matrix).
 *
 * A tablist of the three featured projects. Selecting an option swaps the
 * title, summary, tech, media and case-study link in the panel. Keyboard:
 * Left/Right/Up/Down move between options, Home/End jump to the edges, and
 * Enter/Space activate — following the WAI-ARIA tabs pattern. LiteNet is the
 * default selection.
 */
export default function CraftSelector({ projects, initialSlug }) {
  const baseId = useId();
  const [activeSlug, setActiveSlug] = useState(
    initialSlug ?? projects[0]?.slug,
  );
  const tabRefs = useRef([]);

  const activeIndex = Math.max(
    0,
    projects.findIndex((project) => project.slug === activeSlug),
  );
  const active = projects[activeIndex];

  const focusTab = (index) => {
    const clamped = (index + projects.length) % projects.length;
    setActiveSlug(projects[clamped].slug);
    tabRefs.current[clamped]?.focus();
  };

  const onKeyDown = (event) => {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        focusTab(activeIndex + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        focusTab(activeIndex - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTab(0);
        break;
      case "End":
        event.preventDefault();
        focusTab(projects.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <div className="portfolio-grid">
      {/* Option list — vertical on mobile, a horizontal row from 768px. */}
      <div
        role="tablist"
        aria-label="Featured projects"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="col-span-4 flex flex-col gap-2 md:col-span-3 md:gap-3"
      >
        {projects.map((project, index) => {
          const selected = project.slug === active?.slug;
          return (
            <button
              key={project.slug}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              role="tab"
              id={`${baseId}-tab-${project.slug}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              className="craft-option"
              onClick={() => setActiveSlug(project.slug)}
            >
              <span className="craft-option__index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex flex-col gap-1">
                <span className="craft-option__name type-small-heading">
                  {project.name}
                </span>
                <span className="type-body-small">{project.summary}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Panel — the content that changes with the selection. */}
      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active?.slug}`}
        tabIndex={0}
        className="col-span-4 flex flex-col gap-6 md:col-span-5"
      >
        <div className="flex flex-col gap-3">
          <p className="type-label text-text-muted">
            {active?.role} · {active?.period}
          </p>
          <h3 className="type-project-title">{active?.name}</h3>
          <p className="type-body text-text-muted intro-clamp">
            {active?.summary}
          </p>
          <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
            {active?.stack.map((item) => (
              <li key={item}>
                <TechTag>{item}</TechTag>
              </li>
            ))}
          </ul>
        </div>

        {active?.evidence?.[0] ? (
          <div key={active.slug} className="craft-media">
            <MediaFrame
              src={active.evidence[0].src}
              alt={active.evidence[0].alt}
              width={active.evidence[0].width}
              height={active.evidence[0].height}
              caption={active.evidence[0].caption}
            />
          </div>
        ) : null}

        <Link
          to={`/project/${active?.slug}`}
          className="ink-link type-nav self-start py-2"
        >
          Read case study — {active?.name}
        </Link>
      </div>
    </div>
  );
}
