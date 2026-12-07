import { useState } from "react";
import { Link } from "react-router-dom";
import {
  contactLinks,
  cv,
  featuredProjects,
  profile,
} from "../../data/projects";
import useDocumentTitle from "../hooks/useDocumentTitle";
import CraftSelector from "./atlas/CraftSelector";
import MosaicField from "./atlas/MosaicField";
import ProjectRow from "./ProjectRow";
import Button from "./ui/Button";
import SectionHeading from "./ui/SectionHeading";

const patterns = ["Jejak perangkat", "Alur data"];

export default function HomeContent() {
  useDocumentTitle(
    "Fauzi Adi Saputra — Flutter & mobile apps developer",
  );
  const [pattern, setPattern] = useState(0);

  return (
    <>
      {/* Hero masthead + mosaic field (§01, §08) */}
      <section className="portfolio-container pt-8 pb-6 md:pt-12 md:pb-8">
        <div className="portfolio-grid">
          <div className="col-span-4 md:col-span-8 lg:col-span-8 flex flex-col gap-4">
            <h1 className="type-display">
              {profile.headline.map((line, index) => (
                <span key={line} className="block">
                  {line}
                  {index < profile.headline.length - 1 ? " " : null}
                </span>
              ))}
            </h1>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-4 flex flex-col gap-4 md:col-start-1 lg:col-start-auto">
            <p className="type-body text-text-muted intro-clamp">
              {profile.intro}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button to="/#work" variant="primary">
                Explore work
              </Button>
              <Button to="/resume" variant="secondary">
                View résumé
              </Button>
            </div>
            <p className="type-label text-text-muted">
              {profile.name} · {profile.location}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 md:mt-10">
          <MosaicField pattern={pattern} />
          <div className="flex items-center justify-between gap-4">
            <p className="type-label text-text-muted" aria-live="polite">
              Pattern {pattern + 1}/{patterns.length} · {patterns[pattern]}
            </p>
            <button
              type="button"
              className="type-nav text-accent underline underline-offset-[3px] py-2 px-1 hover:no-underline"
              onClick={() => setPattern((value) => (value + 1) % patterns.length)}
            >
              Change pattern
            </button>
          </div>
        </div>
      </section>

      {/* Signature interaction (§09) */}
      <section className="portfolio-container section-space" aria-labelledby="craft-heading">
        <div className="mb-8 flex flex-col gap-3">
          <p className="type-label text-text-muted">Selected work</p>
          <SectionHeading id="craft-heading">
            Three builds, and the calls behind them.
          </SectionHeading>
        </div>
        <CraftSelector projects={featuredProjects} initialSlug="litenet" />
      </section>

      {/* Selected work — editorial rows (§08) */}
      <section
        id="work"
        data-anchor
        className="portfolio-container section-space"
        aria-labelledby="work-heading"
      >
        <div className="mb-8 flex flex-col gap-3">
          <p className="type-label text-text-muted">Featured</p>
          <SectionHeading id="work-heading">Selected work</SectionHeading>
          <p className="type-body text-text-muted intro-clamp">
            Flagship projects, each with an engineering case study you can read.
          </p>
        </div>
        <div className="flex flex-col">
          {featuredProjects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </div>
        <p className="mt-8 type-nav">
          <Link to="/project" className="ink-link">
            Browse all work
          </Link>
        </p>
      </section>

      {/* About (§08 profil ringkas) */}
      <section
        className="portfolio-container section-space"
        aria-labelledby="about-heading"
      >
        <div className="portfolio-grid">
          <div className="col-span-4 md:col-span-3">
            <p className="type-label text-text-muted">About</p>
            <SectionHeading id="about-heading" className="mt-3">
              Mobile apps, end to end.
            </SectionHeading>
          </div>
          <div className="col-span-4 md:col-span-5 flex flex-col gap-4">
            <p className="type-body prose-body">{profile.bio}</p>
            <p className="type-body text-text-muted prose-body">
              Lately I work with Flutter, Riverpod and BLoC state management,
              REST integration with Dio, on-device TFLite inference, and
              OpenStreetMap for location data.
            </p>
          </div>
        </div>
      </section>

      {/* Contact (§06, §08) */}
      <section
        id="contact"
        data-anchor
        className="portfolio-container section-space"
        aria-labelledby="contact-heading"
      >
        <div className="border-t border-border pt-8 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <p className="type-label text-text-muted">Contact</p>
            <SectionHeading id="contact-heading">
              Open to mobile roles and good problems.
            </SectionHeading>
          </div>
          <ul className="flex flex-wrap gap-4 list-none p-0 m-0">
            {contactLinks.map((link) => (
              <li key={link.id}>
                <Button
                  href={link.href}
                  variant={link.id === "email" ? "primary" : "secondary"}
                >
                  {link.label}
                </Button>
              </li>
            ))}
            <li>
              <Button href={cv.href} variant="secondary">
                {cv.label}
              </Button>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
