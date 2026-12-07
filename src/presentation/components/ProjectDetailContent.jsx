import { Link, useParams } from "react-router-dom";
import { getProject, projects } from "../../data/projects";
import Button from "./ui/Button";
import MediaFrame from "./ui/MediaFrame";
import TechTag from "./ui/TechTag";

/*
  Case-study detail (design guide section 10, route /project/:slug).
  Blocks: Context / My role / Implementation / What shipped, then
  Back to work, Next project, and demo/repo links when valid.
*/
export default function ProjectDetailContent() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) {
    return (
      <div className="atlas-container pt-10">
        <h1 className="type-page-title m-0">Project not found</h1>
        <p className="type-body mt-4 mb-0 text-text-muted">
          The project you are looking for does not exist or was moved.
        </p>
        <div className="mt-6">
          <Button to="/project" variant="secondary">
            Back to work
          </Button>
        </div>
      </div>
    );
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="atlas-container pt-10">
      {/* Header */}
      <header className="max-w-[68ch]">
        <p className="type-label m-0 uppercase tracking-[0.08em] text-accent">
          Case study
        </p>
        <h1 className="type-page-title mt-3 mb-0">{project.name}</h1>
        <p className="type-intro mt-4 mb-0 text-text-muted">
          {project.summary}
        </p>
      </header>

      {project.evidence?.[0] && (
        <div className="mt-8">
          <MediaFrame media={project.evidence[0]} ratio="16 / 10" />
        </div>
      )}

      {/* Metadata */}
      <dl className="atlas-grid mt-8 border-y border-border py-5">
        {project.role && (
          <div className="col-span-6 md:col-span-2">
            <dt className="type-label m-0 text-text-muted">My role</dt>
            <dd className="type-body-small m-0 mt-1">{project.role}</dd>
          </div>
        )}
        {project.period && (
          <div className="col-span-6 md:col-span-2">
            <dt className="type-label m-0 text-text-muted">Period</dt>
            <dd className="type-body-small m-0 mt-1">{project.period}</dd>
          </div>
        )}
        <div className="col-span-full mt-4 md:col-span-8 md:mt-0">
          <dt className="type-label m-0 text-text-muted">Stack</dt>
          <dd className="m-0 mt-2">
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {project.stack.map((item) => (
                <li key={item}>
                  <TechTag label={item} />
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      {/* Narrative blocks */}
      <div className="mt-10 flex max-w-[68ch] flex-col gap-10">
        {project.context && (
          <section aria-labelledby="context-heading">
            <h2 id="context-heading" className="type-project-title m-0">
              Context
            </h2>
            <p className="type-body mt-3 mb-0 text-text-muted">
              {project.context}
            </p>
          </section>
        )}

        {project.role && (
          <section aria-labelledby="role-heading">
            <h2 id="role-heading" className="type-project-title m-0">
              My role
            </h2>
            <p className="type-body mt-3 mb-0 text-text-muted">
              As {project.role}, I owned the work described below and shipped it
              with the wider team.
            </p>
          </section>
        )}

        {project.decisions?.length > 0 && (
          <section aria-labelledby="implementation-heading">
            <h2 id="implementation-heading" className="type-project-title m-0">
              Implementation
            </h2>
            <div className="mt-4 flex flex-col gap-6">
              {project.decisions.map((decision) => (
                <div key={decision.title}>
                  <h3 className="type-small-heading m-0">{decision.title}</h3>
                  <p className="type-body mt-2 mb-0 text-text-muted">
                    {decision.body}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {project.outcome && (
          <section aria-labelledby="shipped-heading">
            <h2 id="shipped-heading" className="type-project-title m-0">
              What shipped
            </h2>
            <p className="type-body mt-3 mb-0 text-text-muted">
              {project.outcome}
            </p>
          </section>
        )}
      </div>

      {/* Footer actions */}
      <footer className="mt-[var(--section-space)] flex flex-wrap gap-3 border-t border-border pt-6">
        <Button to="/project" variant="secondary">
          Back to work
        </Button>
        <Button to={`/project/${next.slug}`} variant="secondary">
          Next project — {next.name}
        </Button>
        {project.links?.demo && (
          <Button href={project.links.demo} external>
            Live demo
          </Button>
        )}
        {project.links?.repository && (
          <Button href={project.links.repository} external variant="secondary">
            Repository
          </Button>
        )}
      </footer>

      <div className="mt-6">
        <Link
          to="/#contact"
          className="type-nav text-accent no-underline underline-offset-[3px] hover:underline"
        >
          Contact
        </Link>
      </div>
    </article>
  );
}
