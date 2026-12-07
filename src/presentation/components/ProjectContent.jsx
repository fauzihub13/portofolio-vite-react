import { featuredProjects, projects } from "../../data/projects";
import ProjectRow from "./ProjectRow";
import Button from "./ui/Button";

export default function ProjectContent() {
  return (
    <div
      className="portfolio-container"
      style={{ paddingBlock: "var(--section-space)" }}
    >
      <header className="flex max-w-[60ch] flex-col gap-4 pb-10">
        <p className="type-label m-0 text-accent">Work</p>
        <h1 className="type-page-title m-0 text-text">Projects</h1>
        <p className="type-intro m-0 text-text-muted">
          Mobile apps I have designed and built, with a focus on Flutter. Start
          with the three featured case studies, then browse the full catalog.
        </p>
      </header>

      <section aria-labelledby="featured-title" className="pb-12">
        <h2
          id="featured-title"
          className="type-section-title m-0 mb-6 text-text"
        >
          Featured
        </h2>
        <div className="flex flex-col">
          {featuredProjects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section aria-labelledby="catalog-title">
        <h2
          id="catalog-title"
          className="type-section-title m-0 mb-2 text-text"
        >
          Full catalog
        </h2>
        <p className="type-body-small m-0 mb-6 text-text-muted">
          {projects.length} projects. Featured entries open a full case study;
          the rest keep their summary here.
        </p>
        <div className="flex flex-col">
          {projects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3 pt-10">
        <Button to="/resume" variant="secondary">
          View résumé
        </Button>
        <Button to="/#contact" variant="secondary">
          Contact
        </Button>
      </div>
    </div>
  );
}
