import { useState } from "react";
import { Link } from "react-router-dom";
import {
  atlasNodes,
  defaultAtlasNodeId,
  getAtlasProject,
} from "../../../data/projects";
import MediaFrame from "../ui/MediaFrame";
import TechTag from "../ui/TechTag";

/**
 * Build Atlas signature interaction.
 *
 * Three selectable challenge nodes — Connectivity, On-device ML, Location —
 * swap the previewed project's title, summary, media, and case-study link.
 * LiteNet (Connectivity) is the default. Built on native same-named radios so
 * Tab / arrow keys follow browser behaviour.
 *
 * Small screens: a vertical list of selectable rows (the design's option list).
 * From 768px up: a horizontal control row above the preview.
 *
 * Controlled when `value` is provided; otherwise manages its own state.
 *
 * @param {{ value?: string, onChange?: (nodeId: string) => void }} props
 */
export default function AtlasProjectSelector({ value, onChange }) {
  const [internal, setInternal] = useState(defaultAtlasNodeId);
  const controlled = value !== undefined;
  const active = controlled ? value : internal;
  const activeNode = atlasNodes.find((node) => node.id === active);
  const project = getAtlasProject(active);

  const select = (nodeId) => {
    if (!controlled) setInternal(nodeId);
    onChange?.(nodeId);
  };

  return (
    <div className="flex flex-col gap-6">
      <fieldset className="m-0 border-0 p-0">
        <legend className="type-label mb-3 p-0 text-text-muted">
          Pick a challenge
        </legend>
        <div
          role="radiogroup"
          aria-label="Build Atlas challenge"
          className="flex flex-col gap-2 min-[768px]:flex-row min-[768px]:gap-3"
        >
          {atlasNodes.map((node) => {
            const isSelected = node.id === active;
            return (
              <label
                key={node.id}
                className={[
                  "motion-safe-transition flex min-h-12 cursor-pointer items-center gap-3 rounded-[var(--radius-control)] border px-4 py-3",
                  isSelected
                    ? "border-accent bg-selected text-text"
                    : "border-border bg-surface text-text-muted hover:bg-surface-raised",
                ].join(" ")}
              >
                <input
                  type="radio"
                  name="atlas-node"
                  value={node.id}
                  checked={isSelected}
                  onChange={() => select(node.id)}
                  className="h-4 w-4 shrink-0 accent-[var(--color-accent)]"
                />
                <span className="flex flex-col gap-0.5">
                  <span className="type-nav">{node.label}</span>
                  <span className="type-data text-text-muted">{node.kicker}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {project ? (
        <article
          aria-live="polite"
          className="grid gap-6 rounded-[var(--radius-panel)] border border-border bg-surface p-4 min-[768px]:grid-cols-12 min-[768px]:p-6"
        >
          <div className="flex flex-col gap-3 min-[768px]:col-span-5 min-[768px]:justify-center">
            {activeNode ? (
              <p className="type-label m-0 text-accent">{activeNode.label}</p>
            ) : null}
            <h3 className="type-project-title m-0 text-text">{project.name}</h3>
            <p className="type-body m-0 max-w-[42ch] text-text-muted">
              {project.summary}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.slice(0, 4).map((item) => (
                <TechTag key={item} label={item} />
              ))}
            </div>
            <Link
              to={`/project/${project.slug}`}
              className="type-nav mt-1 inline-flex min-h-11 w-fit items-center text-accent underline underline-offset-[3px]"
            >
              Read case study
              <span className="sr-only">: {project.name}</span>
            </Link>
          </div>

          <div className="min-[768px]:col-span-7">
            {project.evidence?.[0] ? (
              <AtlasMedia media={project.evidence[0]} />
            ) : null}
          </div>
        </article>
      ) : null}
    </div>
  );
}

/**
 * Atlas preview media. Keeps a fixed 4:3 box before the image loads and, if the
 * image request fails, swaps to a labelled text fallback so the layout never
 * collapses.
 *
 * @param {{ media: import("../../../data/types").ProjectMedia }} props
 */
function AtlasMedia({ media }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="flex w-full flex-col justify-center gap-2 rounded-[var(--radius-media)] border border-border bg-media p-6"
        style={{ aspectRatio: "4 / 3" }}
      >
        <p className="type-label m-0 text-text-muted">Preview unavailable</p>
        <p className="type-body m-0 text-text-muted">{media.caption}</p>
      </div>
    );
  }

  return (
    <MediaFrame
      src={media.src}
      alt={media.alt}
      width={media.width}
      height={media.height}
      ratio="4 / 3"
      fit="contain"
      tone="light"
      caption={media.caption}
      onError={() => setFailed(true)}
    />
  );
}
