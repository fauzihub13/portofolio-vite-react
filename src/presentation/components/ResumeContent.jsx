import { contactLinks, profile } from "../../data/projects";
import { education, experience, skillGroups } from "../../data/resume";
import Button from "./ui/Button";
import SectionHeading from "./ui/SectionHeading";
import TechTag from "./ui/TechTag";

function TimelineRow({ entry, isLast }) {
  return (
    <li
      className={`grid gap-2 py-6 md:grid-cols-12 ${
        isLast ? "" : "border-b border-border"
      }`}
    >
      <div className="flex items-start gap-3 md:col-span-4">
        <img
          src={entry.logo}
          alt=""
          width="40"
          height="40"
          loading="lazy"
          decoding="async"
          className="h-10 w-10 shrink-0 rounded-[var(--radius-control)] border border-border object-contain"
        />
        <div>
          <p className="type-small-heading m-0">{entry.organisation}</p>
          <p className="type-body-small mt-1 mb-0 text-text-muted">
            {entry.role}
          </p>
          <p className="type-label mt-1 mb-0 text-text-muted">{entry.period}</p>
        </div>
      </div>

      {entry.details.length > 0 && (
        <div className="md:col-span-8">
          <ul className="type-body-small m-0 list-disc pl-5 text-text-muted">
            {entry.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

/*
  Résumé (design guide section 10, route /resume):
  name, role, contact, and CV above the experience; then education and skills.
*/
export default function ResumeContent() {
  return (
    <div className="atlas-container pt-10">
      <header className="max-w-[68ch]">
        <p className="type-label m-0 uppercase tracking-[0.08em] text-accent">
          Résumé
        </p>
        <h1 className="type-page-title mt-3 mb-0">{profile.name}</h1>
        <p className="type-intro mt-4 mb-0 text-text-muted">
          {profile.role}. Based in {profile.location}.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={profile.cv} external>
            View CV
          </Button>
          {contactLinks.map((link) => (
            <Button
              key={link.label}
              href={link.href}
              external={link.external}
              variant="secondary"
            >
              {link.label}
            </Button>
          ))}
        </div>
      </header>

      <section aria-labelledby="experience-heading" className="mt-10">
        <SectionHeading id="experience-heading" title="Experience" />
        <ul className="m-0 mt-4 list-none p-0">
          {experience.map((entry, index) => (
            <TimelineRow
              key={entry.organisation + entry.period}
              entry={entry}
              isLast={index === experience.length - 1}
            />
          ))}
        </ul>
      </section>

      <section aria-labelledby="education-heading" className="mt-10">
        <SectionHeading id="education-heading" title="Education" />
        <ul className="m-0 mt-4 list-none p-0">
          {education.map((entry, index) => (
            <TimelineRow
              key={entry.organisation}
              entry={entry}
              isLast={index === education.length - 1}
            />
          ))}
        </ul>
      </section>

      <section aria-labelledby="skills-heading" className="mt-10">
        <SectionHeading id="skills-heading" title="Skills" />
        <div className="mt-4 grid gap-6 md:grid-cols-2">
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
      </section>
    </div>
  );
}
