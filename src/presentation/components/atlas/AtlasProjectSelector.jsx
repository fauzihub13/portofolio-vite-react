import { useState } from "react";
import { Link } from "react-router-dom";
import { atlasNodes, getAtlasProject } from "../../../data/projects";
import TechTag from "../ui/TechTag";
import MediaFrame from "../ui/MediaFrame";

/*
  AtlasProjectSelector — the signature interaction (design guide section 09).

  A fieldset with a legend and three native radios (same name) drives a map of
  markers and one inspection sheet. Selecting a radio updates the marker, the
  sheet title, summary, media, stack, and the case-study route together.

  - Radios are native: Tab/arrow/Shift+Tab follow native behaviour, and the
    inspection sheet follows the fieldset in DOM order.
  - Desktop (>=900px): 7-col map, 5-col inspection sheet, 24px gap.
  - Below 600px: a full vertical radio list above the sheet, no decorative
    canvas behind it (radios drive the sheet directly).
  - Reduced motion resolves state immediately (CSS tokens set durations to 0).
*/

const markerPositions = {
  connectivity: { left: "20.8%", top: "31.25%" },
  "on-device-ml": { left: "62.5%", top: "18.75%" },
  location: { left: "45.8%", top: "68.75%" },
};

function AtlasCanvas({ activeId, onSelect, regionLabel }) {
  return (
    <div
      className="atlas-canvas relative hidden w-full overflow-hidden rounded-[var(--radius-panel)] border border-border bg-surface min-[600px]:block lg:aspect-auto"
      style={{ aspectRatio: "7 / 5" }}
    >
      {/* Decorative topology field — green 1px lines at ~25% opacity. */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 120 80"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <g className="atlas-field" strokeWidth="0.6">
          {[10, 20, 30, 40, 50, 60, 70].map((y) => (
            <line key={`h${y}`} x1="0" y1={y} x2="120" y2={y} />
          ))}
          {[15, 30, 45, 60, 75, 90, 105].map((x) => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2="80" />
          ))}
        </g>
        {/* Three weighted routes. */}
        <g className="atlas-field" strokeWidth="0.9">
          <path d="M25 25 L75 15 L55 55 L25 25" />
          <path d="M25 25 L55 55" />
          <path d="M75 15 L55 55" />
        </g>
      </svg>

      {/* Marker labels spread over the map; each is a 44px+ radio target. */}
      <div className="absolute inset-0">
        {atlasNodes.map((node) => {
          const active = node.id === activeId;
          const pos = markerPositions[node.id];
          return (
            <label
              key={node.id}
              className="group absolute flex min-h-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-2 py-1 hover:bg-surface-raised"
              style={pos}
            >
              <input
                type="radio"
                name={regionLabel}
                value={node.id}
                checked={active}
                onChange={() => onSelect(node.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`atlas-marker inline-block h-3.5 w-3.5 shrink-0 rounded-full border-2 ${
                  active
                    ? "border-accent bg-accent"
                    : "border-border bg-surface"
                }`}
              />
              <span
                className={`type-nav whitespace-nowrap ${
                  active ? "font-bold text-accent" : "text-text-muted"
                }`}
              >
                {node.label}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export default function AtlasProjectSelector() {
  const [activeId, setActiveId] = useState(atlasNodes[0].id);
  const groupName = "atlas-node";
  const project = getAtlasProject(activeId);
  const node = atlasNodes.find((item) => item.id === activeId);

  return (
    <div className="atlas-grid items-start">
      {/*
        Fieldset spans the map (7 of 12) on desktop; on mobile it stacks above
        the sheet as a plain radio list.
      */}
      <fieldset className="m-0 col-span-full min-w-0 border-0 p-0 lg:col-span-7">
        <legend className="type-label mb-3 p-0 uppercase tracking-[0.08em] text-accent">
          Explore by engineering challenge
        </legend>

        {/* Compact horizontal radio list below 600px, no canvas. */}
        <div className="flex flex-col gap-2 min-[600px]:hidden">
          {atlasNodes.map((item) => (
            <label
              key={item.id}
              className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-[var(--radius-control)] border px-3 ${
                item.id === activeId
                  ? "border-accent bg-selected"
                  : "border-border bg-surface"
              }`}
            >
              <input
                type="radio"
                name={groupName}
                value={item.id}
                checked={item.id === activeId}
                onChange={() => setActiveId(item.id)}
                className="accent-[var(--color-accent)]"
              />
              <span className="type-nav">{item.label}</span>
            </label>
          ))}
        </div>

        {/* Map canvas from 600px up, with marker labels as radio controls. */}
        <div className="hidden min-[600px]:block">
          <AtlasCanvas
            activeId={activeId}
            onSelect={setActiveId}
            regionLabel={groupName}
          />
        </div>
      </fieldset>

      {/* Inspection sheet — follows the fieldset in DOM order. */}
      <div
        className="col-span-full mt-0 min-w-0 rounded-[var(--radius-panel)] border border-border bg-surface p-[var(--panel-pad)] lg:col-span-5"
        aria-live="polite"
      >
        {project ? (
          <div className="flex flex-col gap-4">
            <div>
              <p className="type-label m-0 text-text-muted">{node?.challenge}</p>
              <p className="type-project-title mt-1 mb-0">{project.name}</p>
            </div>

            <MediaFrame
              key={project.slug}
              media={project.evidence?.[0]}
              ratio="4 / 3"
              className="atlas-media"
            />

            <p className="type-body-small m-0 text-text-muted">
              {project.summary}
            </p>

            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {project.stack.map((item) => (
                <li key={item}>
                  <TechTag label={item} />
                </li>
              ))}
            </ul>

            <Link
              to={`/project/${project.slug}`}
              className="type-nav inline-flex min-h-11 items-center text-accent no-underline underline-offset-[3px] hover:underline"
            >
              Read case study — {project.name}
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
