import { Link, Navigate, useParams } from "react-router-dom";
import { featuredProjects, getProject } from "../../data/projects";
import Button from "./ui/Button";
import MediaFrame from "./ui/MediaFrame";
import TechTag from "./ui/TechTag";

export default function ProjectDetailContent() {
  const { slug } = useParams();
  const project = getProject(slug);

  // Only featured projects have detail pages.
  if (!project || !project.featured) {
    return <Navigate to="/project" replace />;
  }

  const featuredIndex = featuredProjects.findIndex((item) => item.slug === slug);
  const nextProject =
    featuredProjects[(featuredIndex + 1) % featuredProjects.length];

  return (
    <article
      className="portfolio-container"
      style={{ paddingBlock: "var(--section-space)" }}
    >
      <nav aria-label="Breadcrumb" className="type-label mb-6 text-text-muted">
        <Link
          to="/project"
          className="text-accent underline underline-offset-[3px]"
        >
          Back to work
        </Link>
      </nav>

      <header className="flex max-w-[68ch] flex-col gap-4">
        <h1 className="type-page-title m-0 text-text">{project.name}</h1>
        <p className="type-intro m-0 text-text-muted">{project.summary}</p>
      </header>

      <div className="portfolio-grid mt-8 gap-[var(--grid-gap)]">
        <div className="col-span-full min-[768px]:col-span-5 min-[1024px]:col-span-8">
          {project.evidence?.[0] ? (
            <MediaFrame
              src={project.evidence[0].src}
              alt={project.evidence[0].alt}
              width={project.evidence[0].width}
              height={project.evidence[0].height}
              ratio="16 / 9"
              fit="contain"
              tone="light"
              caption={project.evidence[0].caption}
              priority
            />
          ) : null}
        </div>

        <aside className="col-span-full min-[768px]:col-span-3 min-[1024px]:col-span-4">
          <div className="rounded-[var(--radius-panel)] border border-border bg-surface-raised p-4 sm:p-6">
            <dl className="m-0 flex flex-col gap-4">
              {project.role ? <Fact label="Role" value={project.role} /> : null}
              {project.period ? (
                <Fact label="Year" value={project.period} />
              ) : null}
              <div className="flex flex-col gap-2">
                <dt className="type-label m-0 text-text-muted">Stack</dt>
                <dd className="m-0 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <TechTag key={item} label={item} />
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      <div className="mt-10 flex max-w-[68ch] flex-col gap-10">
        {project.context ? (
          <section aria-labelledby="context-title">
            <h2
              id="context-title"
              className="type-section-title m-0 mb-3 text-text"
            >
              Context
            </h2>
            <p className="type-body m-0 text-text-muted">{project.context}</p>
          </section>
        ) : null}

        {project.role ? (
          <section aria-labelledby="role-title">
            <h2
              id="role-title"
              className="type-section-title m-0 mb-3 text-text"
            >
              My role
            </h2>
            <p className="type-body m-0 text-text-muted">
              As {project.role.toLowerCase()}, I worked across the app: building
              features, connecting the mobile client to its backend, and keeping
              the user flows clear from first screen to result.
            </p>
          </section>
        ) : null}

        {project.decisions?.length ? (
          <section aria-labelledby="impl-title">
            <h2
              id="impl-title"
              className="type-section-title m-0 mb-4 text-text"
            >
              Implementation
            </h2>
            <ol className="m-0 flex list-none flex-col gap-6 p-0">
              {project.decisions.map((decision, index) => (
                <li key={decision.title} className="flex gap-4">
                  <span
                    className="type-data mt-1 shrink-0 whitespace-nowrap text-accent"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="type-small-heading m-0 text-text">
                      {decision.title}
                    </h3>
                    <p className="type-body m-0 text-text-muted">
                      {decision.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {project.outcome ? (
          <section aria-labelledby="shipped-title">
            <h2
              id="shipped-title"
              className="type-section-title m-0 mb-3 text-text"
            >
              What shipped
            </h2>
            <p className="type-body m-0 text-text-muted">{project.outcome}</p>
          </section>
        ) : null}
      </div>

      <footer className="mt-12 border-t border-border pt-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to="/project"
            className="type-nav inline-flex min-h-11 items-center text-accent underline underline-offset-[3px]"
          >
            Back to work
          </Link>
          {nextProject ? (
            <Button to={`/project/${nextProject.slug}`} variant="secondary">
              Next project: {nextProject.name}
            </Button>
          ) : null}
        </div>
      </footer>
    </article>
  );
}

function Fact({ label, value }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="type-label m-0 text-text-muted">{label}</dt>
      <dd className="type-body m-0 text-text">{value}</dd>
    </div>
  );
}
