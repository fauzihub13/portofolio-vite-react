import { useState } from "react";
import { motion as Motion } from "motion/react";
import ResumeCard from "./ResumeCard";

const EDUCATIONS = [
  {
    logo: "IPB.png",
    company: "IPB University",
    role: "Software Engineering Technology",
    period: "2022 - 2026",
    details: [],
  },
];

const EXPERIENCES = [
  {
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
  const [expandedIndexes, setExpandedIndexes] = useState([0]);

  const allExpanded = expandedIndexes.length === EXPERIENCES.length;

  function toggleItem(index) {
    setExpandedIndexes((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  }

  function handleToggleAll() {
    if (allExpanded) {
      setExpandedIndexes([]);
    } else {
      setExpandedIndexes(EXPERIENCES.map((_, idx) => idx));
    }
  }

  return (
    <div className="flex flex-col gap-12">
      {/* Education Section */}
      <section aria-labelledby="education-heading" className="flex flex-col gap-5">
        <div className="pb-4 border-b border-[#374151] flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 type-overline mb-2">
              <span className="text-[#8a8a8a]" aria-hidden="true">
                {"//"}
              </span>
              <span className="text-[#34e3a0]">ACADEMIC RECORD</span>
              <span className="text-[#8a8a8a]" aria-hidden="true">
                {"//"}
              </span>
            </div>
            <h1 id="education-heading" className="type-headline-lg text-[#ededed]">
              Education
            </h1>
          </div>
          <span className="type-label-sm text-[#8a8a8a]">01 ENTRY</span>
        </div>

        <div className="flex flex-col gap-3">
          {EDUCATIONS.map((education, index) => (
            <ResumeCard
              key={education.company}
              experience={education}
              index={index}
              layerCode="ED-01"
              expandable={false}
            />
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section
        aria-labelledby="experience-heading"
        className="flex flex-col gap-5"
      >
        <div className="pb-4 border-b border-[#374151] flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 type-overline mb-2">
              <span className="text-[#8a8a8a]" aria-hidden="true">
                {"//"}
              </span>
              <span className="text-[#8a8a8a]">EXECUTION HISTORY</span>
              <span className="text-[#8a8a8a]" aria-hidden="true">
                {"//"}
              </span>
            </div>
            <h2
              id="experience-heading"
              className="type-headline-lg text-[#ededed]"
            >
              Experience
            </h2>
          </div>

          <button
            type="button"
            data-cursor="TOGGLE"
            onClick={handleToggleAll}
            className="os-btn-secondary type-label-sm px-4 py-2"
          >
            {allExpanded ? "Collapse All Layers" : "Expand All Layers"}
          </button>
        </div>

        <Motion.div className="flex flex-col gap-3">
          {EXPERIENCES.map((experience, index) => (
            <ResumeCard
              key={`${experience.company}-${experience.period}`}
              experience={experience}
              index={index}
              layerCode={`EX-0${index + 1}`}
              expandable={experience.details.length > 0}
              isOpen={expandedIndexes.includes(index)}
              onToggle={() => toggleItem(index)}
            />
          ))}
        </Motion.div>
      </section>
    </div>
  );
}
