import { Link } from "react-router-dom";
import MediaFrame from "./ui/MediaFrame";
import TechTag from "./ui/TechTag";

/**
 * Catalog entry for one project. Uses a single primary link (the title/action)
 * so there are no nested interactive elements.
 *
 * @param {{ project: import("../../data/types").PortfolioProject, index?: number }} props
 */
export default function ProjectRow({ project, index }) {
  const href = project.featured
    ? `/project/${project.slug}`
    : `/project#${project.slug}`;
  const actionLabel = project.featured ? "Read case study" : "View summary";

  return (
    <article
      id={project.slug}
      className="project-row flex flex-col gap-4 border-t border-border py-6 first:border-t-0 min-[768px]:flex-row min-[768px]:items-start min-[768px]:gap-8"
    >
      {project.evidence?.[0] ? (
        <MediaFrame
          src={project.evidence[0].src}
          alt={project.evidence[0].alt}
          width={project.evidence[0].width}
          height={project.evidence[0].height}
          ratio="4 / 3"
          fit="contain"
          tone="light"
          className="min-[768px]:w-[38%]"
        />
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        {typeof index === "number" ? (
          <p className="type-label m-0 text-text-muted">
            {String(index + 1).padStart(2, "0")}
          </p>
        ) : null}
        <h3 className="type-project-title m-0 text-text">
          <Link to={href} className="project-row-title text-inherit no-underline">
            {project.name}
          </Link>
        </h3>
        <p className="type-body m-0 max-w-[52ch] text-text-muted">
          {project.summary}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.stack.slice(0, 3).map((item) => (
            <TechTag key={item} label={item} />
          ))}
        </div>
        <Link
          to={href}
          className="type-nav inline-flex min-h-11 w-fit items-center text-accent underline underline-offset-[3px]"
        >
          {actionLabel}
          <span className="sr-only">: {project.name}</span>
        </Link>
      </div>
    </article>
  );
}
