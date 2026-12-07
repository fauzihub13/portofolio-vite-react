import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { PixelArrowRightIcon } from "./PixelIcons";
import SkillCard from "./SkillCard";

const SKILLS = [
  {
    code: "MOD.01",
    title: "Mobile Development",
    featured: true,
    tech: [
      { icon: "flutter.svg", label: "Flutter" },
      { icon: "dart.svg", label: "Dart" },
      { icon: "java.svg", label: "Java" },
    ],
  },
  {
    code: "MOD.02",
    title: "Front End",
    featured: false,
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
    code: "MOD.03",
    title: "Back End",
    featured: false,
    tech: [
      { icon: "php.svg", label: "PHP" },
      { icon: "laravel.svg", label: "Laravel" },
      { icon: "codeigniter.svg", label: "Codeigniter" },
    ],
  },
  {
    code: "MOD.04",
    title: "Database",
    featured: false,
    tech: [
      { icon: "mysql.svg", label: "MySql" },
      { icon: "firebase.svg", label: "Firebase" },
      { icon: "mongodb.svg", label: "MongoDB" },
    ],
  },
];

export default function HomeContent() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="space-y-10">
      {/* Editorial Introduction Section */}
      <section aria-labelledby="overview-heading">
        <div className="flex items-center gap-2.5 mb-3">
          <span className="inline-block w-2 h-2 bg-primary" aria-hidden="true" />
          <span className="caption-pixel text-primary">
            FIG. 01 // INTRODUCTION
          </span>
        </div>

        <h1
          id="overview-heading"
          className="font-sans text-[28px] sm:text-[32px] font-bold leading-[1.18] tracking-tight text-secondary mb-5"
        >
          Hi, I am Fauzi Adi Saputra
        </h1>

        <p className="font-serif text-[16px] sm:text-[17px] leading-[1.72] text-secondary/90 max-w-[65ch]">
          Bachelor of Software Engineering IPB University, focusing on mobile
          application development with Flutter. I built an application with API
          integration, Firebase, geolocation, OpenStreetMap, and TFLite machine
          learning. I implemented MVVM and Clean Architecture using BLoC and
          GetX for state management. I have completed complex projects with
          tight deadlines and gained recognition in mobile app competitions and
          startups.
        </p>

        {/* Cross-layer Quick File Navigation Links */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link to="/project" className="btn-editorial-primary no-underline">
            <span>Inspect Projects</span>
            <PixelArrowRightIcon className="w-3.5 h-3.5" />
          </Link>
          <Link to="/resume" className="btn-editorial-secondary no-underline">
            <span>Read Experience Log</span>
          </Link>
        </div>
      </section>

      {/* Hairline Pixel Dither Separator */}
      <div className="pixel-dither-rule" aria-hidden="true" />

      {/* Technical Skills Matrix */}
      <section aria-labelledby="skills-heading">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="inline-block w-2 h-2 bg-secondary"
                aria-hidden="true"
              />
              <span className="caption-pixel text-ink-muted">
                FIG. 02 // TECHNICAL SPECIFICATION
              </span>
            </div>
            <h2
              id="skills-heading"
              className="font-sans text-[24px] sm:text-[26px] font-bold leading-[1.2] tracking-tight text-secondary"
            >
              Skills
            </h2>
          </div>

          <span className="caption-mono text-xs text-ink-muted">
            04 MODULES / 15 TECHNOLOGIES
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SKILLS.map((skill, index) => (
            <motion.div
              key={skill.code}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 12, x: 6 }
              }
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{
                duration: 0.28,
                delay: prefersReducedMotion ? 0 : index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SkillCard
                code={skill.code}
                title={skill.title}
                techList={skill.tech}
                featured={skill.featured}
              />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
