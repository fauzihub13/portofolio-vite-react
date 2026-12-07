import InteractiveCard from "./InteractiveCard";
import TechIcon from "./TechIcon";

export default function ProjectCard({ project, index = 0, onSelect }) {
  const indexCode = String(index + 1).padStart(2, "0");

  return (
    <InteractiveCard className="overflow-hidden" tiltStrength={2.4}>
      <button
        type="button"
        onClick={() => onSelect?.(project)}
        aria-label={`View details for ${project.title}`}
        className="w-full h-full flex flex-col text-left cursor-pointer"
      >
        <figure className="relative aspect-[16/10] w-full overflow-hidden bg-[#1c1c1c] border-b border-white/12">
          <img
            src={`/images/projects/${project.thumbnail}`}
            alt={`${project.title} preview`}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
          />
          <span className="absolute top-3 left-3 px-2 py-0.5 rounded-[4px] bg-[#0c0a09]/90 border border-white/15 type-code-sm text-[#f6f6f6]">
            {indexCode}
          </span>
        </figure>

        <div className="p-5 flex-1 flex flex-col justify-between gap-5 w-full">
          <div className="flex flex-col gap-2">
            <span className="type-code-sm uppercase text-[#f65c4f]">
              {project.category}
            </span>
            <h2 className="type-headline-sm">
              <span className="ops-wipe-label">{project.title}</span>
            </h2>
            <p className="type-body-sm text-[#9ca3af] line-clamp-2">
              {project.description}
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {project.icons.map((icon) => (
                <TechIcon
                  key={icon.label}
                  path={icon.path}
                  label={icon.label}
                  iconSize={18}
                />
              ))}
            </div>
            <span className="type-label-md shrink-0 inline-flex items-center gap-1.5">
              <span className="ops-wipe-label">Inspect</span>
              <span
                aria-hidden="true"
                className="text-[#9ca3af] group-hover:text-[#f65c4f] group-hover:translate-x-0.5 transition-all"
              >
                -&gt;
              </span>
            </span>
          </div>
        </div>
      </button>
    </InteractiveCard>
  );
}
