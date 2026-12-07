import { Link } from "react-router-dom";
import MediaFrame from "./ui/MediaFrame";
import TechTag from "./ui/TechTag";

/*
  Project row (design guide section 06/08).
  - Selected work: media 5 cols, narrative 7 cols, one narrative decision.
  - Catalog: `compact` keeps the same row without the media column.
  A single primary link wraps the title so there are no nested interactives.
*/
export default function ProjectRow({ project, index, compact = false }) {
  const detailHref = `/project/${project.slug}`;
  const decision = project.decisions?.[0];

  return (
    <article className="project-row atlas-grid border-t border-border py-6 lg:py-8">
      {!compact && (
        <div className="col-span-full min-w-0 md:col-span-4 lg:col-span-5">
          {project.evidence?.[0] ? (
            <MediaFrame media={project.evidence[0]} ratio="4 / 3" />
          ) : (
            <div
              className="w-full rounded-[var(--radius-media)] border border-border bg-media"
              style={{ aspectRatio: "4 / 3" }}
              aria-hidden="true"
            />
          )}
        </div>
      )}

      <div
        className={`col-span-full min-w-0 ${
          compact ? "" : "md:col-span-4 lg:col-span-7"
        }`}
      >
        <p className="type-label m-0 text-text-muted">
          {String((index ?? 0) + 1).padStart(2, "0")} · {project.role ?? "Project"}
        </p>

        <h3 className="type-project-title mt-2 mb-0">
          <Link
            to={detailHref}
            className="project-row-title text-text no-underline hover:text-accent"
          >
            {project.name}
          </Link>
        </h3>

        <p className="type-body mt-2 mb-0 max-w-[68ch] text-text-muted">
          {project.summary}
        </p>

        {decision && (
          <p className="type-body-small mt-3 mb-0 max-w-[68ch]">
            <span className="font-semibold">{decision.title}. </span>
            <span className="text-text-muted">{decision.body}</span>
          </p>
        )}

        <ul className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
          {(project.stack ?? []).slice(0, 3).map((item) => (
            <li key={item}>
              <TechTag label={item} />
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
