import { Link } from "react-router-dom";
import MediaFrame from "./ui/MediaFrame";
import TechTag from "./ui/TechTag";

/**
 * Editorial project row (§06, §07). One primary link on the title; when the
 * project has a detail page the link goes to /project/:slug, otherwise it
 * anchors to /project#slug. No nested interactive elements.
 */
export default function ProjectRow({ project, index }) {
  const hasDetail = Boolean(project.featured);
  const href = hasDetail ? `/project/${project.slug}` : `/project#${project.slug}`;
  const media = project.evidence?.[0];

  return (
    <article id={project.slug} data-anchor className="project-row">
      <div className="flex flex-col gap-3">
        <p className="type-label text-text-muted">
          {String(index + 1).padStart(2, "0")} · {project.stack.join(" / ")}
        </p>
        <h3 className="type-project-title">
          <Link
            to={href}
            className="project-row__title text-text"
            aria-label={
              hasDetail
                ? `Read the ${project.name} case study`
                : `${project.name} project details`
            }
          >
            {project.name}
          </Link>
        </h3>
        <p className="type-body text-text-muted intro-clamp">{project.summary}</p>
        <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
          {project.stack.slice(0, 3).map((item) => (
            <li key={item}>
              <TechTag>{item}</TechTag>
            </li>
          ))}
        </ul>
        <p className="type-nav">
          {hasDetail ? (
            <Link to={href} className="ink-link">
              Read case study — {project.name}
            </Link>
          ) : (
            <Link to={href} className="ink-link">
              View summary
            </Link>
          )}
        </p>
      </div>

      {media ? (
        <Link
          to={href}
          tabIndex={-1}
          aria-hidden="true"
          className="block no-underline"
        >
          <MediaFrame
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            caption={media.caption}
          />
        </Link>
      ) : (
        <div
          className="media-frame media-frame--contain"
          style={{ aspectRatio: "16 / 9" }}
          aria-hidden="true"
        />
      )}
    </article>
  );
}
