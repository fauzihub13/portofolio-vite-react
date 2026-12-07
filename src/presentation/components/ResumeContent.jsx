import { Link } from "react-router-dom";
import { education, experience, skillGroups } from "../../data/resume";
import { contactLinks, cv, profile } from "../../data/projects";
import Button from "./ui/Button";
import SectionHeading from "./ui/SectionHeading";
import TechTag from "./ui/TechTag";

export default function ResumeContent() {
  return (
    <div
      className="portfolio-container"
      style={{ paddingBlock: "var(--section-space)" }}
    >
      <header className="flex max-w-[60ch] flex-col gap-4 pb-10">
        <p className="type-label m-0 text-accent">Résumé</p>
        <h1 className="type-page-title m-0 text-text">{profile.name}</h1>
        <p className="type-intro m-0 text-text-muted">
          Flutter and mobile app developer. Based in {profile.location}.
        </p>
        <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
          {contactLinks.map((link) => {
            const external = /^https?:/.test(link.href);
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="type-nav inline-flex min-h-11 items-center rounded-[var(--radius-control)] border border-[var(--color-control-outline)] bg-surface px-3 text-text no-underline hover:bg-surface-raised"
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
        <div>
          <Button href={cv.href}>{cv.label}</Button>
        </div>
      </header>

      <section aria-labelledby="experience-title" className="pb-12">
        <SectionHeading
          kicker="Experience"
          title="Work history"
          id="experience-title"
          className="mb-6"
        />
        <ol className="m-0 flex list-none flex-col gap-8 p-0">
          {experience.map((item) => (
            <TimelineRow key={`${item.organization}-${item.period}`} item={item} />
          ))}
        </ol>
      </section>

      <section aria-labelledby="education-title" className="pb-12">
        <SectionHeading
          kicker="Education"
          title="Education"
          id="education-title"
          className="mb-6"
        />
        <ol className="m-0 flex list-none flex-col gap-8 p-0">
          {education.map((item) => (
            <TimelineRow
              key={item.institution}
              item={{
                logo: item.logo,
                organization: item.institution,
                role: item.role,
                period: item.period,
                details: [],
              }}
            />
          ))}
        </ol>
      </section>

      <section aria-labelledby="skills-title" className="pb-4">
        <SectionHeading
          kicker="Skills"
          title="Toolkit"
          id="skills-title"
          className="mb-6"
        />
        <div className="portfolio-grid gap-[var(--grid-gap)]">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="col-span-full flex flex-col gap-3 rounded-[var(--radius-panel)] border border-border bg-surface p-4 min-[600px]:col-span-3 min-[768px]:col-span-4 min-[1024px]:col-span-3"
            >
              <h3 className="type-small-heading m-0 text-text">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <TechTag key={item} label={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <p className="type-body-small mt-8 text-text-muted">
        Back to{" "}
        <Link
          to="/project"
          className="text-accent underline underline-offset-[3px]"
        >
          work
        </Link>{" "}
        or{" "}
        <Link
          to="/#contact"
          className="text-accent underline underline-offset-[3px]"
        >
          contact
        </Link>
        .
      </p>
    </div>
  );
}

function TimelineRow({ item }) {
  return (
    <li className="relative flex flex-col gap-2 border-l border-border pl-6 min-[600px]:pl-8">
      {/* 8px square marker on the 1px timeline line. */}
      <span
        className="absolute left-0 top-2 h-2 w-2 -translate-x-1/2 bg-accent"
        aria-hidden="true"
      />
      <div className="flex flex-col gap-2 min-[600px]:flex-row min-[600px]:items-start min-[600px]:justify-between min-[600px]:gap-6">
        <div className="flex items-center gap-3">
          {item.logo ? (
            <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-control)] bg-[#F1EEE4]">
              <img
                src={item.logo}
                alt=""
                width={32}
                height={32}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </span>
          ) : null}
          <div className="flex flex-col">
            <h3 className="type-small-heading m-0 text-text">
              {item.organization}
            </h3>
            <p className="type-body-small m-0 text-text-muted">{item.role}</p>
          </div>
        </div>
        <p className="type-data m-0 shrink-0 text-text-muted min-[600px]:pt-1">
          {item.period}
        </p>
      </div>
      {item.details?.length ? (
        <ul className="m-0 flex list-disc flex-col gap-1 pl-5">
          {item.details.map((detail) => (
            <li key={detail} className="type-body-small text-text-muted">
              {detail}
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}
