import { motion as Motion } from "motion/react";
import { Link } from "react-router-dom";
import SkillCard from "./SkillCard";

const SKILLS = [
  {
    layerCode: "01",
    title: "Mobile Development",
    primary: true,
    spanClass: "md:col-span-6",
    tech: [
      { icon: "flutter.svg", label: "Flutter" },
      { icon: "dart.svg", label: "Dart" },
      { icon: "java.svg", label: "Java" },
    ],
  },
  {
    layerCode: "02",
    title: "Front End",
    primary: false,
    spanClass: "md:col-span-6",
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
    layerCode: "03",
    title: "Back End",
    primary: false,
    spanClass: "md:col-span-6",
    tech: [
      { icon: "php.svg", label: "PHP" },
      { icon: "laravel.svg", label: "Laravel" },
      { icon: "codeigniter.svg", label: "Codeigniter" },
    ],
  },
  {
    layerCode: "04",
    title: "Database",
    primary: false,
    spanClass: "md:col-span-6",
    tech: [
      { icon: "mysql.svg", label: "MySql" },
      { icon: "firebase.svg", label: "Firebase" },
      { icon: "mongodb.svg", label: "MongoDB" },
    ],
  },
];

export default function HomeContent() {
  return (
    <div className="flex flex-col gap-12">
      {/* Editorial Hero Introduction */}
      <Motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-6 pb-10 border-b border-[#374151]"
      >
        <div className="flex items-center gap-3">
          <span className="type-overline text-[#34e3a0]">PROFILE / OVERVIEW</span>
        </div>

        <h1 className="type-headline-display text-[#ededed] max-w-2xl">
          Hi, I am Fauzi Adi Saputra
        </h1>

        <p className="type-body-lg text-[#c7c7c7] max-w-3xl leading-[1.7]">
          Bachelor of Software Engineering IPB University, focusing on mobile
          application development with Flutter. I built an application with API
          integration, Firebase, geolocation, OpenStreetMap, and TFLite machine
          learning. I implemented MVVM and Clean Architecture using BLoC and
          GetX for state management. I have completed complex projects with
          tight deadlines and gained recognition in mobile app competitions and
          startups.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link to="/project" className="os-btn-primary">
            Inspect Projects
          </Link>
          <Link to="/resume" className="os-btn-secondary">
            View Experience
          </Link>
        </div>
      </Motion.section>

      {/* Skills Architecture Layers */}
      <section aria-labelledby="skills-heading" className="flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="type-overline text-[#8a8a8a] block mb-2">
              RUNTIME DEPENDENCIES
            </span>
            <h2 id="skills-heading" className="type-headline-lg text-[#ededed]">
              Skills
            </h2>
          </div>
          <span className="type-label-sm text-[#8a8a8a]">
            04 DOMAINS MOUNTED
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {SKILLS.map((skill, index) => (
            <SkillCard
              key={skill.title}
              layerCode={skill.layerCode}
              title={skill.title}
              techList={skill.tech}
              primary={skill.primary}
              spanClass={skill.spanClass}
              index={index}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
