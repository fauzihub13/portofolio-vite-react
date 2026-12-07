import { Link, useParams } from "react-router-dom";
import { featuredProjects, getProject } from "../../data/projects";
import useDocumentTitle from "../hooks/useDocumentTitle";
import MediaFrame from "./ui/MediaFrame";
import TechTag from "./ui/TechTag";
import SectionHeading from "./ui/SectionHeading";

export default function ProjectDetailContent() {
  const { slug } = useParams();
  const project = getProject(slug);

  const featuredIndex = featuredProjects.findIndex(
    (item) => item.slug === slug,
  );
  const nextProject =
    featuredProjects[(featuredIndex + 1) % featuredProjects.length];

  useDocumentTitle(
    project
      ? `${project.name} — Fauzi Adi Saputra`
      : "Project — Fauzi Adi Saputra",
  );

  if (!project || !project.featured) {
    return (
      <section className="portfolio-container section-space">
        <h1 className="type-page-title">Project not found</h1>
        <p className="type-body text-text-muted mt-4 intro-clamp">
          That case study is not available. Browse the work index instead.
        </p>
        <p className="mt-6 type-nav">
          <Link to="/project" className="ink-link">
            Back to work
          </Link>
        </p>
      </section>
    );
  }

  const media = project.evidence?.[0];

  return (
    <>
      <section className="portfolio-container pt-10 pb-8 md:pt-16">
        <div className="flex flex-col gap-4">
          <p className="type-label text-text-muted">
            <Link to="/project" className="ink-link">
              Work
            </Link>{" "}
            / {project.name}
          </p>
          <h1 className="type-page-title">{project.name}</h1>
          <p className="type-intro text-text-muted prose-body">
            {project.summary}
          </p>
        </div>

        <dl className="portfolio-grid mt-8 border-y border-border py-5 m-0">
          <div className="col-span-4 md:col-span-2 lg:col-span-3">
            <dt className="type-label text-text-muted">Role</dt>
            <dd className="type-body mt-1 m-0">{project.role}</dd>
          </div>
          <div className="col-span-4 md:col-span-2 lg:col-span-3">
            <dt className="type-label text-text-muted">Period</dt>
            <dd className="type-body mt-1 m-0">{project.period}</dd>
          </div>
          <div className="col-span-4 md:col-span-4 lg:col-span-6">
            <dt className="type-label text-text-muted">Stack</dt>
            <dd className="mt-2 m-0">
              <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
                {project.stack.map((item) => (
                  <li key={item}>
                    <TechTag>{item}</TechTag>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </section>

      {media ? (
        <section className="portfolio-container pb-10">
          <MediaFrame
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            caption={media.caption}
          />
        </section>
      ) : null}

      <section className="portfolio-container section-space" aria-labelledby="context-heading">
        <div className="portfolio-grid">
          <div className="col-span-4 md:col-span-3">
            <SectionHeading id="context-heading" kicker="Context">
              Why it exists
            </SectionHeading>
          </div>
          <div className="col-span-4 md:col-span-5">
            <p className="type-body prose-body">{project.context}</p>
          </div>
        </div>
      </section>

      {project.decisions?.length ? (
        <section
          className="portfolio-container section-space"
          aria-labelledby="decisions-heading"
        >
          <div className="portfolio-grid">
            <div className="col-span-4 md:col-span-3">
              <SectionHeading id="decisions-heading" kicker="Implementation">
                Engineering decisions
              </SectionHeading>
            </div>
            <div className="col-span-4 md:col-span-5 flex flex-col gap-8">
              {project.decisions.map((decision) => (
                <div key={decision.title} className="flex flex-col gap-2">
                  <h3 className="type-small-heading">{decision.title}</h3>
                  <p className="type-body text-text-muted prose-body">
                    {decision.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {project.outcome ? (
        <section
          className="portfolio-container section-space"
          aria-labelledby="outcome-heading"
        >
          <div className="portfolio-grid">
            <div className="col-span-4 md:col-span-3">
              <SectionHeading id="outcome-heading" kicker="What shipped">
                Result
              </SectionHeading>
            </div>
            <div className="col-span-4 md:col-span-5">
              <p className="type-body prose-body">{project.outcome}</p>
            </div>
          </div>
        </section>
      ) : null}

      <section className="portfolio-container section-space">
        <div className="border-t border-border pt-8 flex flex-wrap items-center justify-between gap-4">
          <Link to="/project" className="ink-link type-nav py-2">
            Back to work
          </Link>
          <Link
            to={`/project/${nextProject.slug}`}
            className="ink-link type-nav py-2"
          >
            Next project — {nextProject.name}
          </Link>
        </div>
      </section>
    </>
  );
}
