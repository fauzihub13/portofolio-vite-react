import { Link } from "react-router-dom";
import { contactLinks, featuredProjects, profile } from "../../data/projects";
import { skillGroups } from "../../data/resume";
import AtlasProjectSelector from "./atlas/AtlasProjectSelector";
import ProjectRow from "./ProjectRow";
import Button from "./ui/Button";
import SectionHeading from "./ui/SectionHeading";
import TechTag from "./ui/TechTag";

/*
  Homepage (design guide section 08/10):
  header → hero identity + two CTAs → atlas selector → selected work →
  profile summary → contact.
  The hero H1 is the only H1 on the route.
*/
export default function HomeContent() {
  return (
    <div className="atlas-container">
      {/* Hero */}
      <section className="atlas-grid pt-10 pb-[var(--section-space)]">
        <div className="col-span-full lg:col-span-7">
          <p className="type-label m-0 uppercase tracking-[0.08em] text-accent">
            {profile.location} · Mobile Development
          </p>
          <h1 className="type-display mt-3 mb-0 max-w-[16ch]">
            Mobile apps in the real world.
          </h1>
          <p className="type-intro mt-4 mb-0 text-text-muted">
            I am {profile.name}, a software engineering graduate focused on
            Flutter. I build applications where connectivity, on-device machine
            learning, and location data decide how the product behaves.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button to="/#work">Explore work</Button>
            <Button to="/resume" variant="secondary">
              View résumé
            </Button>
          </div>
        </div>
      </section>

      {/* Signature interaction */}
      <section
        aria-labelledby="atlas-heading"
        className="pb-[var(--section-space)]"
      >
        <h2 id="atlas-heading" className="sr-only">
          Build atlas — explore by engineering challenge
        </h2>
        <AtlasProjectSelector />
      </section>

      {/* Selected work */}
      <section id="work" aria-labelledby="work-heading">
        <SectionHeading
          id="work-heading"
          kicker="Selected work"
          title="Three projects, three engineering problems."
        />

        <div className="mt-6">
          {featuredProjects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </div>

        <div className="border-t border-border pt-6">
          <Link
            to="/project"
            className="type-nav inline-flex min-h-11 items-center text-accent no-underline underline-offset-[3px] hover:underline"
          >
            View all work
          </Link>
        </div>
      </section>

      {/* Profile summary */}
      <section
        aria-labelledby="profile-heading"
        className="atlas-grid pt-[var(--section-space)]"
      >
        <div className="col-span-full md:col-span-4 lg:col-span-5">
          <img
            src="/images/profile.JPG"
            alt={`Portrait of ${profile.name}.`}
            width="240"
            height="240"
            loading="lazy"
            decoding="async"
            className="h-40 w-40 rounded-[var(--radius-media)] border border-border object-cover"
          />
        </div>
        <div className="col-span-full mt-6 min-w-0 md:col-span-4 md:mt-0 lg:col-span-7">
          <SectionHeading
            id="profile-heading"
            kicker="Profile"
            title="How I work."
          />
          <p className="type-body mt-4 mb-0 max-w-[68ch] text-text-muted">
            I studied Software Engineering Technology at IPB University and
            interned as a mobile developer, most recently on satellite internet
            products. I apply Clean Architecture, MVVM, and state management
            with Riverpod, BLoC, or GetX depending on the product.
          </p>

          <div className="mt-6 flex flex-col gap-4">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <p className="type-small-heading m-0">{group.title}</p>
                <ul className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">
                  {group.items.map((item) => (
                    <li key={item.label}>
                      <TechTag label={item.label} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="pt-[var(--section-space)]"
      >
        <SectionHeading
          id="contact-heading"
          kicker="Contact"
          title="Start a conversation."
        />
        <p className="type-body mt-4 mb-0 max-w-[52ch] text-text-muted">
          Open to mobile development roles and collaborations. The fastest way
          to reach me is email.
        </p>
        <ul className="m-0 mt-6 flex list-none flex-wrap gap-3 p-0">
          {contactLinks.map((link) => (
            <li key={link.label}>
              <Button
                href={link.href}
                external={link.external}
                variant={link.label === "Email" ? "primary" : "secondary"}
              >
                {link.label}
              </Button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
