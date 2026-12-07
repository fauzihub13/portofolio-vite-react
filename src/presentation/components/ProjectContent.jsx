import { featuredProjects, projects } from "../../data/projects";
import useDocumentTitle from "../hooks/useDocumentTitle";
import ProjectRow from "./ProjectRow";
import SectionHeading from "./ui/SectionHeading";

export default function ProjectContent() {
  useDocumentTitle("Work — Fauzi Adi Saputra");

  const others = projects.filter((project) => !project.featured);

  return (
    <>
      <section className="portfolio-container pt-10 pb-6 md:pt-16">
        <div className="portfolio-grid">
          <div className="col-span-4 md:col-span-6 lg:col-span-8 flex flex-col gap-4">
            <p className="type-label text-text-muted">Work</p>
            <h1 className="type-page-title">Projects, listed and readable.</h1>
          </div>
          <div className="col-span-4 md:col-span-2 lg:col-span-4 flex items-end">
            <p className="type-body text-text-muted intro-clamp">
              Mobile apps, prototypes, and web builds from internships and
              coursework. The three flagships have full case studies.
            </p>
          </div>
        </div>
      </section>

      <section
        className="portfolio-container section-space"
        aria-labelledby="featured-heading"
      >
        <div className="mb-8 flex flex-col gap-3">
          <p className="type-label text-text-muted">Featured</p>
          <SectionHeading id="featured-heading">Flagship case studies</SectionHeading>
        </div>
        <div className="flex flex-col">
          {featuredProjects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section
        className="portfolio-container section-space"
        aria-labelledby="catalog-heading"
      >
        <div className="mb-8 flex flex-col gap-3">
          <p className="type-label text-text-muted">Catalog</p>
          <SectionHeading id="catalog-heading">More projects</SectionHeading>
        </div>
        <div className="flex flex-col">
          {others.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>
    </>
  );
}
