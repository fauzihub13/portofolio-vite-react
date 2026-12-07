import { useState } from "react";
import DownloadCV from "./DownloadCV";
import ResumeCard from "./ResumeCard";

const educations = [
  {
    logo: "IPB.png",
    company: "IPB University",
    role: "Software Engineering Technology",
    period: "2022 - 2026",
    details: [],
  },
];

const experiences = [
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

  const allExpanded = expandedIndexes.length === experiences.length;

  function toggleExperience(index) {
    setExpandedIndexes((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  }

  function toggleAll() {
    if (allExpanded) {
      setExpandedIndexes([]);
    } else {
      setExpandedIndexes(experiences.map((_, idx) => idx));
    }
  }

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/12">
        <div className="flex flex-col gap-3">
          <span className="type-label-md text-[#f65c4f] tracking-[0.14em]">
            Curriculum Vitae
          </span>
          <h1 className="type-headline-lg">Resume</h1>
          <p className="type-body-md text-[#9ca3af] max-w-2xl">
            Academic foundation and hands-on engineering internships across
            mobile and web development.
          </p>
        </div>
        <DownloadCV variant="primary" className="self-start md:self-end min-h-[40px]" />
      </header>

      {/* Education Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-10 lg:py-14 border-b border-white/12">
        <div className="lg:col-span-4 relative lg:pl-8 lg:border-l lg:border-white/12 flex flex-col gap-2">
          <span
            aria-hidden="true"
            className="hidden lg:block absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#f65c4f] ring-2 ring-[#f6f6f6]"
          />
          <span className="type-label-md text-[#f65c4f] tracking-[0.14em]">
            Academic
          </span>
          <h2 className="type-headline-md">Education</h2>
          <p className="type-code-sm text-[#9ca3af]">
            {educations.length} degree program
          </p>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-4">
          {educations.map((education, index) => (
            <ResumeCard
              key={education.company}
              experience={education}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pt-10 lg:pt-14">
        <div className="lg:col-span-4 relative lg:pl-8 lg:border-l lg:border-white/12 flex flex-col gap-3">
          <span
            aria-hidden="true"
            className="hidden lg:block absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#f65c4f] ring-2 ring-[#f6f6f6]"
          />
          <span className="type-label-md text-[#f65c4f] tracking-[0.14em]">
            Work History
          </span>
          <h2 className="type-headline-md">Experience</h2>
          <p className="type-code-sm text-[#9ca3af]">
            {experiences.length} engineering roles
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={toggleAll}
              className="btn-ops-tertiary text-[#9ca3af] min-h-[36px]"
            >
              {allExpanded ? "Collapse all roles" : "Expand all roles"}
            </button>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-4">
          {experiences.map((experience, index) => (
            <ResumeCard
              key={`${experience.company}-${experience.period}`}
              experience={experience}
              index={index}
              isOpen={expandedIndexes.includes(index)}
              onToggle={() => toggleExperience(index)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
