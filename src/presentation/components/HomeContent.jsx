import { useState } from "react";
import { Link } from "react-router-dom";
import {
  contactLinks,
  defaultAtlasNodeId,
  featuredProjects,
  profile,
} from "../../data/projects";
import AtlasProjectSelector from "./atlas/AtlasProjectSelector";
import HeroPoster from "./atlas/HeroPoster";
import Button from "./ui/Button";
import MediaFrame from "./ui/MediaFrame";
import SectionHeading from "./ui/SectionHeading";
import TechTag from "./ui/TechTag";

export default function HomeContent() {
  const [atlasNode, setAtlasNode] = useState(defaultAtlasNodeId);

  return (
    <>
      {/* Hero ----------------------------------------------------------- */}
      <section className="portfolio-container pt-[var(--space-14)] pb-[var(--section-space)]">
        <div className="portfolio-grid items-center gap-6 min-[1024px]:gap-10">
          <div className="col-span-full flex max-w-[520px] flex-col items-start gap-5 min-[768px]:col-span-6 min-[1024px]:col-span-5">
            <p className="type-label m-0 text-accent">
              Flutter &amp; Mobile App Developer
            </p>
            <h1 className="type-display m-0 max-w-[11ch] text-text">
              Mobile apps, built to work.
            </h1>
            <p className="type-intro m-0 max-w-[52ch] text-text-muted">
              {profile.intro}
            </p>
            <div className="flex w-full flex-col gap-3 min-[420px]:w-auto min-[420px]:flex-row">
              <Button to="/#work">Explore work</Button>
              <Button to="/resume" variant="secondary">
                View résumé
              </Button>
            </div>
            <p className="type-data m-0 text-text-muted">{profile.location}</p>
          </div>

          <div className="col-span-full min-[768px]:col-span-6 min-[1024px]:col-span-7">
            <HeroPoster />
          </div>
        </div>
      </section>

      {/* Build Atlas signature interaction ------------------------------ */}
      <section
        aria-labelledby="atlas-title"
        className="portfolio-container pb-[var(--section-space)]"
      >
        <SectionHeading
          kicker="Build Atlas"
          title="Three challenges I build for"
          id="atlas-title"
          className="mb-6"
        />
        <AtlasProjectSelector value={atlasNode} onChange={setAtlasNode} />
      </section>

      {/* Selected work --------------------------------------------------- */}
      <section
        id="work"
        aria-labelledby="work-title"
        className="portfolio-container pb-[var(--section-space)]"
      >
        <SectionHeading
          kicker="Selected work"
          title="Case studies"
          id="work-title"
          className="mb-2"
        />
        <p className="type-body m-0 mb-8 max-w-[52ch] text-text-muted">
          Three featured builds. Each one opens a full case study.
        </p>

        <div className="flex flex-col">
          {featuredProjects.map((project, index) => (
            <WorkChapter key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      {/* Profile --------------------------------------------------------- */}
      <section
        aria-labelledby="profile-title"
        className="portfolio-container pb-[var(--section-space)]"
      >
        <div className="portfolio-grid items-start gap-6 rounded-[var(--radius-panel)] border border-border bg-surface p-4 sm:p-6 min-[1024px]:p-8">
          <div className="col-span-full min-[768px]:col-span-3 min-[1024px]:col-span-4">
            <div
              className="media-frame relative w-full max-w-[320px]"
              style={{ aspectRatio: "1 / 1" }}
            >
              <picture>
                <source srcSet={profile.avatar.webp} type="image/webp" />
                <img
                  src={profile.avatar.src}
                  alt={profile.avatar.alt}
                  width={profile.avatar.width}
                  height={profile.avatar.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </picture>
            </div>
          </div>
          <div className="col-span-full min-[768px]:col-span-5 min-[1024px]:col-span-8">
            <SectionHeading
              kicker="Profile"
              title="About Fauzi"
              id="profile-title"
              className="mb-4"
            />
            <p className="type-body m-0 max-w-[68ch] text-text-muted">
              I am a Software Engineering Technology graduate from IPB
              University, based in {profile.location}. I build mobile
              applications with Flutter, integrating APIs, Firebase,
              geolocation, OpenStreetMap, and on-device machine learning. I
              apply MVVM and Clean Architecture with BLoC and GetX for state
              management, and I ship complex projects on tight deadlines.
              Detailed skills live in the{" "}
              <Link
                to="/resume"
                className="text-accent underline underline-offset-[3px]"
              >
                résumé
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Contact --------------------------------------------------------- */}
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
                    <span className="type-data text-text-muted">
                      {link.note}
                    </span>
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
 * One Selected work chapter. DOM order is title, narrative, media, action; the
 * desktop position is set with grid column spans so DermaScan flips sides.
 * Media is 4:3 and text is capped at 42ch.
 *
 * @param {{ project: import("../../data/types").PortfolioProject, index: number }} props
 */
function WorkChapter({ project, index }) {
  const mediaFirst = index % 2 === 0; // LiteNet + Sunify: media left.

  return (
    <article
      className="grid gap-6 border-t border-border py-10 first:border-t-0 min-[768px]:items-center min-[768px]:grid-cols-12"
    >
      <div
        className={[
          "flex flex-col items-start gap-4 min-[768px]:col-span-5",
          mediaFirst ? "min-[768px]:order-2" : "min-[768px]:order-1",
        ].join(" ")}
      >
        <p className="type-label m-0 text-text-muted">
          {String(index + 1).padStart(2, "0")} · Case study
        </p>
        <h3 className="type-project-title m-0 text-text">{project.name}</h3>
        <p className="type-body m-0 max-w-[42ch] text-text-muted">
          {project.summary}
        </p>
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
          <span className="sr-only">: {project.name}</span>
        </Link>
      </div>

      <div
        className={[
          "min-[768px]:col-span-7",
          mediaFirst ? "min-[768px]:order-1" : "min-[768px]:order-2",
        ].join(" ")}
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
      </div>
    </article>
  );
}
