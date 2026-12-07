import { contactLinks, cv, profile } from "../../data/projects";
import { education, experience, skillGroups } from "../../data/resume";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Button from "./ui/Button";
import SectionHeading from "./ui/SectionHeading";

export default function ResumeContent() {
  useDocumentTitle("Résumé — Fauzi Adi Saputra");

  return (
    <>
      <section className="portfolio-container pt-10 pb-8 md:pt-16">
        <div className="portfolio-grid">
          <div className="col-span-4 md:col-span-6 lg:col-span-8 flex flex-col gap-4">
            <p className="type-label text-text-muted">Résumé</p>
            <h1 className="type-page-title">
              {profile.name}
            </h1>
            <p className="type-intro text-text-muted intro-clamp">
              {profile.role} · {profile.location}. {profile.intro}
            </p>
          </div>
          <div className="col-span-4 lg:col-span-4 flex flex-wrap items-start gap-3 lg:justify-end">
            <Button href={cv.href} variant="primary">
              {cv.label}
            </Button>
            <Button to="/#contact" variant="secondary">
              Contact
            </Button>
          </div>
        </div>
      </section>

      <section className="portfolio-container section-space" aria-labelledby="experience-heading">
        <div className="portfolio-grid">
          <div className="col-span-4 md:col-span-2 lg:col-span-3">
            <SectionHeading id="experience-heading" kicker="Experience">
              Where I&apos;ve worked
            </SectionHeading>
          </div>
          <div className="col-span-4 md:col-span-6 lg:col-span-9 flex flex-col">
            {experience.map((item) => (
              <article
                key={`${item.organization}-${item.period}`}
                className="border-t border-border py-6 first:border-t-0 first:pt-0"
              >
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                  <h3 className="type-small-heading">{item.organization}</h3>
                  <p className="type-label text-text-muted shrink-0">
                    {item.period}
                  </p>
                </div>
                <p className="type-body text-text-muted mt-1">{item.role}</p>
                <ul className="mt-3 flex list-disc flex-col gap-1 pl-5">
                  {item.details.map((detail) => (
                    <li key={detail} className="type-body-small text-text-muted">
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio-container section-space" aria-labelledby="education-heading">
        <div className="portfolio-grid">
          <div className="col-span-4 md:col-span-2 lg:col-span-3">
            <SectionHeading id="education-heading" kicker="Education">
              Study
            </SectionHeading>
          </div>
          <div className="col-span-4 md:col-span-6 lg:col-span-9 flex flex-col">
            {education.map((item) => (
              <article
                key={item.organization}
                className="flex flex-col gap-1 border-t border-border pt-6"
              >
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                  <h3 className="type-small-heading">{item.organization}</h3>
                  <p className="type-label text-text-muted shrink-0">
                    {item.period}
                  </p>
                </div>
                <p className="type-body text-text-muted">{item.program}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio-container section-space" aria-labelledby="skills-heading">
        <div className="portfolio-grid">
          <div className="col-span-4 md:col-span-2 lg:col-span-3">
            <SectionHeading id="skills-heading" kicker="Skills">
              Tools I use
            </SectionHeading>
          </div>
          <div className="col-span-4 md:col-span-6 lg:col-span-9 portfolio-grid">
            {skillGroups.map((group) => (
              <div key={group.title} className="col-span-4 md:col-span-3">
                <h3 className="type-label text-text-muted">{group.title}</h3>
                <ul className="mt-2 flex flex-col gap-1 list-none p-0 m-0">
                  {group.items.map((skill) => (
                    <li key={skill} className="type-body">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio-container section-space" aria-labelledby="resume-contact-heading">
        <div className="border-t border-border pt-8 flex flex-col gap-6">
          <SectionHeading id="resume-contact-heading" kicker="Contact">
            Get in touch
          </SectionHeading>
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
          </ul>
        </div>
      </section>
    </>
  );
}
