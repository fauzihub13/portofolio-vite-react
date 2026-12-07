import { projects } from "../../data/projects";
import ProjectRow from "./ProjectRow";
import SectionHeading from "./ui/SectionHeading";

/*
  Work catalog (design guide section 10, route /project):
  brief intro, then the full catalog from data. Featured projects keep the
  media column; the remainder use compact rows. Each entry links to its detail
  or summary.
*/
export default function ProjectContent() {
  return (
    <div className="atlas-container pt-10">
      <header className="max-w-[52ch]">
        <p className="type-label m-0 uppercase tracking-[0.08em] text-accent">
          Work
        </p>
        <h1 className="type-page-title mt-3 mb-0">Projects</h1>
        <p className="type-intro mt-4 mb-0 text-text-muted">
          Mobile and web work across satellite connectivity, on-device machine
          learning, location data, and digital public services.
        </p>
      </header>

      <section aria-labelledby="catalog-heading" className="mt-10">
        <SectionHeading id="catalog-heading" title="All projects" />
        <div className="mt-4">
          {projects.map((project, index) => (
            <ProjectRow
              key={project.slug}
              project={project}
              index={index}
              compact={!project.featured}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
