import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import ResumeCard from "./ResumeCard";

const EDUCATIONS = [
  {
    code: "EDU.01",
    logo: "IPB.png",
    company: "IPB University",
    role: "Software Engineering Technology",
    period: "2022 - 2026",
    details: [],
  },
];

const EXPERIENCES = [
  {
    code: "EXP.01",
    logo: "experiences/telkomsat.png",
    company: "PT Telkom Satelit Indonesia",
    role: "Mobile Developer Internship",
    period: "Jul 2025 - Dec 2025",
    details: [
      "Developing new modules for the Flutter application using Riverpod and Clean Architecture",
      "Building satellite internet service activation features with optimal user flow",
      "Implementing device monitoring features to display the status and performance of satellite devices",
      "Integrating billing features to display user bills and payment history",
      "Building satellite internet quota top-up features through REST API integration",
    ],
  },
  {
    code: "EXP.02",
    logo: "experiences/kbi.png",
    company: "PT Kita Bantu Indonesia",
    role: "Mobile Developer Internship",
    period: "Feb 2025 - Jun 2025",
    details: [
      "Implementing UI designs into Flutter components based on Figma mockups",
      "Converting design assets into modular and reusable widgets for job search portal pages",
      "Collaborating with the design and backend teams to ensure user flow suitability and component consistency",
      "Debugging and refining the display to ensure responsive UI performance across various devices",
    ],
  },
  {
    code: "EXP.03",
    logo: "experiences/hugo_studio.png",
    company: "Hugo Studio",
    role: "Mobile Developer Internship",
    period: "Feb 2025 - May 2025",
    details: [
      "Developed Lumbung Data Mobile application using Flutter to digitalize village letter services",
      "Implemented GetX for state management to ensure responsive user flows",
      "Integrated REST API to streamline the process of letter submission and tracking",
      "Designed a status-tracking feature to enhance service transparency",
      "Completed the project from design slicing to final build within 1.5 months and delivered on time",
    ],
  },
  {
    code: "EXP.04",
    logo: "experiences/elite_home.png",
    company: "Elite Home Creations",
    role: "Web Developer Internship",
    period: "July 2024 - Sep 2024",
    details: [
      "Build a hotel company profile website with Laravel, featuring dynamic room pages, details of each room, and article pages",
      "Build an admin dashboard with Laravel Filament for flexible and dynamic content management",
      "Create APIs to display room and article data to support effective data integration",
      "Implemented Laravel with MVC approach to create a modular and user-friendly system",
    ],
  },
  {
    code: "EXP.05",
    logo: "experiences/moku.png",
    company: "PT Moku Ferment House",
    role: "Web Developer Internship",
    period: "Mar 2024 - Jun 2024",
    details: [
      "Design intuitive UI/UX with a focus on ease of navigation and user experience",
      "Developed custom elements in WordPress using Elementor, and added HTML, CSS, and JavaScript code for custom pages",
      "Created a kombucha calculator for automatic calculation of ingredients based on milliliter amount input",
      "Built a responsive website with call-to-actions designed to drive user conversions",
    ],
  },
];

export default function ResumeContent() {
  const prefersReducedMotion = useReducedMotion();
  const [expandedCodes, setExpandedCodes] = useState(() => new Set(["EXP.01"]));

  const allExpanded = expandedCodes.size === EXPERIENCES.length;

  function handleToggle(code) {
    setExpandedCodes((prev) => {
      const next = new Set(prev);
      if (next.has(code)) {
        next.delete(code);
      } else {
        next.add(code);
      }
      return next;
    });
  }

  function handleToggleAll() {
    if (allExpanded) {
      setExpandedCodes(new Set());
    } else {
      setExpandedCodes(new Set(EXPERIENCES.map((item) => item.code)));
    }
  }

  return (
    <div className="space-y-10">
      {/* Education Section */}
      <section aria-labelledby="education-heading">
        <div className="flex items-center gap-2.5 mb-2">
          <span className="inline-block w-2 h-2 bg-primary" aria-hidden="true" />
          <span className="caption-pixel text-primary">
            FIG. 01 // ACADEMIC RECORD
          </span>
        </div>

        <h1
          id="education-heading"
          className="font-sans text-[26px] sm:text-[30px] font-bold leading-[1.2] tracking-tight text-secondary mb-5"
        >
          EDUCATION
        </h1>

        <div className="space-y-4">
          {EDUCATIONS.map((education) => (
            <ResumeCard key={education.code} experience={education} />
          ))}
        </div>
      </section>

      <div className="pixel-dither-rule" aria-hidden="true" />

      {/* Experience Section */}
      <section aria-labelledby="experience-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span
                className="inline-block w-2 h-2 bg-secondary"
                aria-hidden="true"
              />
              <span className="caption-pixel text-ink-muted">
                FIG. 02 // FIELD LOG ({EXPERIENCES.length} ENTRIES)
              </span>
            </div>

            <h2
              id="experience-heading"
              className="font-sans text-[26px] sm:text-[30px] font-bold leading-[1.2] tracking-tight text-secondary"
            >
              EXPERIENCE
            </h2>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="btn-editorial-secondary text-xs px-3.5 min-h-[40px]"
          >
            {allExpanded ? "Collapse All Layers" : "Expand All Layers"}
          </button>
        </div>

        <div className="relative space-y-4">
          {EXPERIENCES.map((experience, idx) => (
            <motion.div
              key={experience.code}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 12, x: 6 }
              }
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{
                duration: 0.26,
                delay: prefersReducedMotion ? 0 : idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <ResumeCard
                experience={experience}
                isOpen={expandedCodes.has(experience.code)}
                onToggle={() => handleToggle(experience.code)}
              />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
