import { motion as Motion } from "motion/react";
import SpotlightCard from "./SpotlightCard";
import TechIcon from "./TechIcon";

export default function ProjectCard({
  project,
  index = 0,
  featured = false,
  spanClass = "md:col-span-6",
  onSelect,
}) {
  const layerNumber = String(index + 1).padStart(2, "0");

  return (
    <Motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.22,
        delay: Math.min(index * 0.03, 0.14),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={spanClass}
    >
      <SpotlightCard
        as="button"
        type="button"
        data-cursor="INSPECT"
        onClick={onSelect}
        className="group os-card w-full h-full text-left overflow-hidden cursor-pointer transition-colors hover:border-[#34e3a0]/70 hover:bg-[#161616] flex flex-col"
      >
        <figure className="relative z-10 overflow-hidden bg-[#161616] border-b border-[#262b33] h-52 sm:h-56 w-full shrink-0">
          <img
            src={`/images/projects/${project.thumbnail}`}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
          <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#121212]/90 border border-[#374151] type-label-sm text-[#ededed]">
            {layerNumber} / {project.slug}
          </span>
        </figure>

        <div className="relative z-10 p-5 flex flex-col justify-between gap-4 flex-1">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="type-overline text-[#8a8a8a]">
                {project.category}
              </span>
              {featured && <span className="os-badge">FEATURED</span>}
            </div>

            <h2 className="type-headline-md text-[#ededed] group-hover:text-[#34e3a0] transition-colors">
              {project.title}
            </h2>

            <p className="type-body-md text-[#a3a3a3] line-clamp-2">
              {project.description}
            </p>
          </div>

          <div className="pt-3 border-t border-[#262b33] flex items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {project.icons.map((icon) => (
                <TechIcon
                  key={icon.label}
                  path={icon.path}
                  label={icon.label}
                  iconSize={22}
                />
              ))}
            </div>

            <span className="type-label-sm text-[#8a8a8a] group-hover:text-[#34e3a0] shrink-0 transition-colors">
              INSPECT
            </span>
          </div>
        </div>
      </SpotlightCard>
    </Motion.article>
  );
}
