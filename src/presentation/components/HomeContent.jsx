import { useState } from "react";
import { Link } from "react-router-dom";
import {
  featuredProjects,
  profile,
  contactLinks,
  defaultAtlasNodeId,
} from "../../data/projects";
import AtlasProjectSelector from "./atlas/AtlasProjectSelector";
import Button from "./ui/Button";
import MediaFrame from "./ui/MediaFrame";
import SectionHeading from "./ui/SectionHeading";
import TechTag from "./ui/TechTag";

const [litenet, ...others] = featuredProjects;

export default function HomeContent() {
  const [atlasNode, setAtlasNode] = useState(defaultAtlasNodeId);

  return (
    <>
      {/* Hero ------------------------------------------------------------ */}
      <section className="portfolio-container pt-[var(--space-14)] pb-[var(--section-space)]">
        <div className="portfolio-grid items-center gap-[var(--grid-gap)]">
          <div className="col-span-full flex flex-col items-start gap-5 min-[768px]:col-span-5 min-[1024px]:col-span-7">
            <p className="type-label m-0 text-accent">
              {profile.headline}
            </p>
            <h1 className="type-display m-0 max-w-[12ch] text-text">
              I build mobile apps with Flutter.
            </h1>
            <p className="type-intro m-0 max-w-[52ch] text-text-muted">
              {profile.intro}
            </p>
            <div className="flex flex-col gap-3 min-[420px]:flex-row">
              <Button to="/#work">Explore work</Button>
              <Button to="/resume" variant="secondary">
                View résumé
              </Button>
            </div>
            <p className="type-data m-0 text-text-muted">{profile.location}</p>
          </div>

          <div className="col-span-full flex justify-center min-[768px]:col-span-3 min-[768px]:justify-end min-[1024px]:col-span-5">
            <PortraitStage />
          </div>
        </div>
      </section>

      {/* Build Atlas signature interaction ------------------------------- */}
      <section
        aria-labelledby="atlas-title"
        className="portfolio-container pb-[var(--section-space)]"
      >
        <SectionHeading
          kicker="Build Atlas"
          title="Three engineering challenges"
          id="atlas-title"
          className="mb-6"
        />
        <AtlasProjectSelector value={atlasNode} onChange={setAtlasNode} />
      </section>

      {/* Selected work ---------------------------------------------------- */}
      <section
        id="work"
        aria-labelledby="work-title"
        className="portfolio-container pb-[var(--section-space)]"
      >
        <SectionHeading
          kicker="Selected work"
          title="Featured case studies"
          id="work-title"
          className="mb-6"
        />

        {litenet ? (
          <article className="portfolio-grid gap-[var(--grid-gap)]">
            <div className="col-span-full min-[768px]:col-span-5 min-[1024px]:col-span-7">
              {litenet.evidence?.[0] ? (
                <MediaFrame
                  src={litenet.evidence[0].src}
                  alt={litenet.evidence[0].alt}
                  width={litenet.evidence[0].width}
                  height={litenet.evidence[0].height}
                  ratio="4 / 3"
                  fit="contain"
                  tone="light"
                  caption={litenet.evidence[0].caption}
                  priority
                />
              ) : null}
            </div>
            <div className="col-span-full flex flex-col items-start justify-center gap-3 min-[768px]:col-span-3 min-[1024px]:col-span-5">
              <p className="type-label m-0 text-text-muted">Featured</p>
              <h3 className="type-project-title m-0 text-text">{litenet.name}</h3>
              <p className="type-body m-0 max-w-[46ch] text-text-muted">
                {litenet.summary}
              </p>
              <div className="flex flex-wrap gap-2">
                {litenet.stack.slice(0, 3).map((item) => (
                  <TechTag key={item} label={item} />
                ))}
              </div>
              <Link
                to={`/project/${litenet.slug}`}
                className="type-nav inline-flex min-h-11 items-center text-accent underline underline-offset-[3px]"
              >
                Read case study
              </Link>
            </div>
          </article>
        ) : null}

        <div className="portfolio-grid mt-10 gap-[var(--grid-gap)]">
          {others.map((project) => (
            <article
              key={project.slug}
              className="col-span-full flex flex-col gap-4 min-[768px]:col-span-4"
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
                  caption={project.evidence[0].caption}
                />
              ) : null}
              <div className="flex flex-col items-start gap-3">
                <h3 className="type-project-title m-0 text-text">
                  {project.name}
                </h3>
                <p className="type-body m-0 text-text-muted">{project.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.slice(0, 3).map((item) => (
                    <TechTag key={item} label={item} />
                  ))}
                </div>
                <Link
                  to={`/project/${project.slug}`}
                  className="type-nav inline-flex min-h-11 items-center text-accent underline underline-offset-[3px]"
                >
                  Read case study
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Profile ---------------------------------------------------------- */}
      <section
        aria-labelledby="profile-title"
        className="portfolio-container pb-[var(--section-space)]"
      >
        <div className="rounded-[var(--radius-panel)] border border-border bg-surface p-4 sm:p-6 min-[1024px]:p-8">
          <SectionHeading
            kicker="Profile"
            title="About Fauzi"
            id="profile-title"
            className="mb-4"
          />
          <p className="type-body m-0 max-w-[68ch] text-text-muted">
            I am a Software Engineering Technology graduate from IPB University,
            based in {profile.location}. I build mobile applications with
            Flutter, integrating APIs, Firebase, geolocation, OpenStreetMap, and
            on-device machine learning. I apply MVVM and Clean Architecture with
            BLoC and GetX for state management, and I ship complex projects on
            tight deadlines. Detailed skills live in the{" "}
            <Link to="/resume" className="text-accent underline underline-offset-[3px]">
              résumé
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Contact ---------------------------------------------------------- */}
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="portfolio-container pb-[var(--space-8)]"
      >
        <SectionHeading
          kicker="Contact"
          title="Let's work together"
          id="contact-title"
          className="mb-6"
        />
        <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 min-[600px]:grid-cols-3">
          {contactLinks.map((link) => {
            const external = /^https?:/.test(link.href);
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="motion-safe-transition flex min-h-14 flex-col justify-center rounded-[var(--radius-panel)] border border-border bg-surface px-4 no-underline hover:bg-surface-raised"
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <span className="type-nav text-text">{link.label}</span>
                  {link.note ? (
                    <span className="type-data text-text-muted">{link.note}</span>
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

/**
 * Portrait stage. Uses the real portrait when available. The frame keeps its
 * 1:1 box (aspect-ratio) even if the image fails, so the layout never shifts.
 */
function PortraitStage() {
  return (
    <div className="w-full max-w-[248px] min-[768px]:max-w-[320px] min-[1024px]:max-w-[420px]">
      <div
        className="media-frame relative w-full"
        style={{ aspectRatio: "1 / 1" }}
      >
        <picture>
          <source srcSet={profile.avatar.webp} type="image/webp" />
          <img
            src={profile.avatar.src}
            alt={profile.avatar.alt}
            width={profile.avatar.width}
            height={profile.avatar.height}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </picture>
        <span className="pointer-events-none absolute -right-2 -top-2 h-6 w-6 bg-accent" aria-hidden="true" />
      </div>
    </div>
  );
}
