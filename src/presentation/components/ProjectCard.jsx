import TechIcon from "./TechIcon";

export default function ProjectCard({ project, index = 0, onInspect }) {
  const code = `PRJ.${String(index + 1).padStart(2, "0")}`;

  return (
    <div className="relative mb-1.5 mr-1.5 h-full">
      {/* Physical back-sheet layer peeking behind card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-[6px] border border-neutral bg-surface z-0"
      />

      <button
        type="button"
        onClick={() => onInspect(project)}
        className="group relative z-10 w-full h-full text-left flex flex-col bg-sheet border border-neutral rounded-[6px] overflow-hidden cursor-pointer transition-all duration-150 hover:border-secondary hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#9BB0FF] focus-visible:border-primary"
      >
        {/* Top File Strip */}
        <div className="flex items-center justify-between px-3.5 py-2 border-b border-neutral bg-surface">
          <span className="caption-pixel text-[10px] text-primary">{code}</span>
          <span className="caption-mono text-[10px] text-ink-muted">
            {project.category}
          </span>
        </div>

        {/* Thumbnail Frame */}
        <div className="pixel-subgrid relative h-48 sm:h-52 w-full overflow-hidden border-b border-neutral bg-surface">
          <img
            src={`/images/projects/${project.thumbnail}`}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-sheet/95 border border-secondary rounded-[3px] caption-pixel text-[9px] text-secondary group-hover:bg-primary group-hover:border-primary group-hover:text-tertiary transition-colors">
            OPEN FILE
          </span>
        </div>

        {/* Card Body */}
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-sans text-[18px] font-bold text-secondary leading-snug mb-1.5 group-hover:text-primary transition-colors">
            {project.title}
          </h3>

          <p className="font-serif text-[14px] leading-[1.6] text-ink-muted line-clamp-2 mb-4">
            {project.description}
          </p>

          <div className="mt-auto pt-3 border-t border-neutral flex flex-wrap gap-1.5">
            {project.icons.map((icon) => (
              <TechIcon
                key={icon.label}
                path={icon.path}
                label={icon.label}
                iconSize={16}
              />
            ))}
          </div>
        </div>
      </button>
    </div>
  );
}
