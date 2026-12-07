import { Link } from "react-router-dom";
import { getAtlasProject, atlasNodes } from "../../../data/projects";
import MediaFrame from "../ui/MediaFrame";
import TechTag from "../ui/TechTag";

/**
 * Build Atlas: three selectable challenge nodes that swap a case-study preview.
 * Built on native same-named radios so Tab / arrow keys follow browser
 * behaviour. Default selection is LiteNet (Connectivity).
 *
 * On small screens the nodes render as a vertical list of radio rows; from
 * 768px up they sit as a horizontal control above the preview.
 *
 * @param {{
 *   value: string,
 *   onChange: (nodeId: string) => void,
 * }} props
 */
export default function AtlasProjectSelector({ value, onChange }) {
  const project = getAtlasProject(value);
  const activeNode = atlasNodes.find((node) => node.id === value);

  return (
    <div className="flex flex-col gap-6">
      <fieldset className="m-0 border-0 p-0">
        <legend className="type-label mb-3 p-0 text-text-muted">
          Pick a challenge
        </legend>
        <div
          role="radiogroup"
          className="flex flex-col gap-2 min-[768px]:flex-row min-[768px]:gap-3"
        >
          {atlasNodes.map((node) => {
            const selected = node.id === value;
            return (
              <label
                key={node.id}
                className={[
                  "motion-safe-transition flex min-h-12 cursor-pointer items-center gap-3 rounded-[var(--radius-control)] border px-4 py-3",
                  selected
                    ? "border-accent bg-selected text-text"
                    : "border-border bg-surface text-text-muted hover:bg-surface-raised",
                ].join(" ")}
              >
                <input
                  type="radio"
                  name="atlas-node"
                  value={node.id}
                  checked={selected}
                  onChange={() => onChange(node.id)}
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
          className="flex flex-col gap-5 rounded-[var(--radius-panel)] border border-border bg-surface p-4 sm:p-6"
        >
          <div className="flex flex-col gap-2">
            {activeNode ? (
              <p className="type-label m-0 text-accent">{activeNode.label}</p>
            ) : null}
            <h3 className="type-project-title m-0 text-text">{project.name}</h3>
            <p className="type-body m-0 max-w-[52ch] text-text-muted">
              {project.summary}
            </p>
          </div>

          {project.evidence?.[0] ? (
            <MediaFrame
              src={project.evidence[0].src}
              alt={project.evidence[0].alt}
              width={project.evidence[0].width}
              height={project.evidence[0].height}
              ratio="4 / 3"
              fit="contain"
                  tone="light"
            />
          ) : null}

          <div className="flex flex-wrap gap-2">
            {project.stack.slice(0, 4).map((item) => (
              <TechTag key={item} label={item} />
            ))}
          </div>

          <Link
            to={`/project/${project.slug}`}
            className="type-nav inline-flex min-h-11 w-fit items-center text-accent underline underline-offset-[3px]"
          >
            Read case study
            <span className="sr-only">: {project.name}</span>
          </Link>
        </article>
      ) : null}
    </div>
  );
}
