import { useState } from "react";
import { Link } from "react-router-dom";
import DownloadCV from "./DownloadCV";
import Sidebar from "./Sidebar";
import SkillCard from "./SkillCard";

const skills = [
  {
    title: "Mobile Development",
    tech: [
      { icon: "flutter.svg", label: "Flutter" },
      { icon: "dart.svg", label: "Dart" },
      { icon: "java.svg", label: "Java" },
    ],
  },
  {
    title: "Front End",
    tech: [
      { icon: "html.svg", label: "Html" },
      { icon: "css.svg", label: "CSS" },
      { icon: "js.svg", label: "Javascript" },
      { icon: "tailwind.svg", label: "Tailwind" },
      { icon: "bootstrap.svg", label: "Bootstrap" },
      { icon: "react.svg", label: "React" },
    ],
  },
  {
    title: "Back End",
    tech: [
      { icon: "php.svg", label: "PHP" },
      { icon: "laravel.svg", label: "Laravel" },
      { icon: "codeigniter.svg", label: "Codeigniter" },
    ],
  },
  {
    title: "Database",
    tech: [
      { icon: "mysql.svg", label: "MySql" },
      { icon: "firebase.svg", label: "Firebase" },
      { icon: "mongodb.svg", label: "MongoDB" },
    ],
  },
];

const affiliations = [
  { name: "IPB University", accent: true },
  { name: "PT Telkom Satelit Indonesia", accent: true },
  { name: "PT Kita Bantu Indonesia", accent: false },
  { name: "Hugo Studio", accent: true },
  { name: "Elite Home Creations", accent: false },
  { name: "PT Moku Ferment House", accent: false },
];

export default function HomeContent() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const email = "fauzisaputra.it@gmail.com";

  const totalTechCount = skills.reduce(
    (sum, category) => sum + category.tech.length,
    0
  );

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex flex-col">
      {/* Two-Column Inngest Editorial Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center pt-2 lg:pt-6">
        {/* Left Column: Poster Display Headline + Bio + Dual CTAs */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <p className="type-label-md text-[#f65c4f] tracking-[0.14em]">
            Certified Mobile Apps Developer · Bogor, West Java
          </p>

          <h1 className="type-headline-display uppercase">
            <span className="block">Hi, I am</span>
            <span className="block">Fauzi Adi</span>
            <span className="block type-headline-outline">Saputra.</span>
          </h1>

          <p className="type-body-lg text-[#a1a1aa] max-w-xl">
            Bachelor of Software Engineering IPB University, focusing on mobile
            application development with Flutter. I built an application with
            API integration, Firebase, geolocation, OpenStreetMap, and TFLite
            machine learning. I implemented MVVM and Clean Architecture using
            BLoC and GetX for state management. I have completed complex
            projects with tight deadlines and gained recognition in mobile app
            competitions and startups.
          </p>

          {/* Inngest Dual-CTA Pair: Copy Command Box + Coral Action */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="btn-ops-outline"
            >
              {copiedEmail ? (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              ) : (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              )}
              <span>{copiedEmail ? "Copied email!" : email}</span>
            </button>

            <Link to="/project" className="btn-ops-secondary">
              View Projects
            </Link>
          </div>

          {/* Secondary Navigation Utility Links */}
          <div className="flex flex-wrap items-center gap-6 pt-1">
            <Link to="/resume" className="btn-ops-tertiary text-[#d4d4d8]">
              <span>View Resume</span>
              <span aria-hidden="true">-&gt;</span>
            </Link>
            <DownloadCV variant="tertiary" className="text-[#9ca3af]" />
          </div>
        </div>

        {/* Right Column: Floating Step-Execution Code Flow + Identity */}
        <div className="lg:col-span-6">
          <Sidebar />
        </div>
      </section>

      {/* Below-Hero Hairline Experience Strip (Real Organizations Only) */}
      <section
        aria-label="Academic and internship background"
        className="mt-16 lg:mt-24 pt-8 border-t border-white/12"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <span className="type-code-sm uppercase tracking-[0.12em] text-[#9ca3af]">
            Education &amp; Internship Experience
          </span>
          <Link
            to="/resume"
            className="btn-ops-tertiary text-[#9ca3af] self-start sm:self-auto"
          >
            Full Resume
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          {affiliations.map((item) => (
            <Link
              key={item.name}
              to="/resume"
              className="group inline-flex items-start gap-1 text-[#d4d4d8]/80 hover:text-[#f6f6f6] transition-colors"
            >
              <span className="font-medium text-base tracking-[-0.01em]">
                {item.name}
              </span>
              {item.accent && (
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#f65c4f] mt-1 shrink-0"
                />
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* Skills Section with Architectural Left Rail & Coral Node Marker */}
      <section className="mt-16 lg:mt-24 pt-12 lg:pt-16 border-t border-white/12">
        <div className="relative lg:pl-10 lg:border-l lg:border-white/12">
          <span
            aria-hidden="true"
            className="hidden lg:block absolute -left-[6px] top-3 w-2.5 h-2.5 rounded-full bg-[#f65c4f] ring-2 ring-[#f6f6f6]"
          />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-2.5">
              <span className="type-label-md text-[#f65c4f] tracking-[0.14em]">
                Tech Stack
              </span>
              <h2 className="type-headline-md">Skills</h2>
            </div>
            <p className="type-code-sm text-[#9ca3af]">
              {skills.length} domains / {totalTechCount} technologies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {skills.map((skill, index) => (
              <SkillCard
                key={skill.title}
                title={skill.title}
                techList={skill.tech}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
