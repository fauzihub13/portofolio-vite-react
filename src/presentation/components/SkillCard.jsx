import TechBadge from "./TechBadge";

export default function SkillCard({
  code = "MOD.01",
  title = "",
  techList = [],
  featured = false,
}) {
  const countLabel = String(techList.length).padStart(2, "0");

  return (
    <article
      className={`h-full flex flex-col rounded-[6px] border transition-colors bg-sheet overflow-hidden ${
        featured
          ? "border-secondary"
          : "border-neutral hover:border-secondary/70"
      }`}
    >
      {/* Module Index Header */}
      <div
        className={`flex items-center justify-between px-4 py-2 border-b ${
          featured
            ? "border-secondary/20 bg-surface"
            : "border-neutral bg-surface/70"
        }`}
      >
        <span
          className={`caption-pixel text-[10px] ${
            featured ? "text-primary" : "text-ink-muted"
          }`}
        >
          {code}
        </span>
        <span className="caption-mono text-[11px] text-ink-muted">
          {countLabel} ITEMS
        </span>
      </div>

      {/* Module Body */}
      <div className="p-4 flex-1 flex flex-col gap-3.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-sans text-[17px] font-semibold text-secondary leading-snug">
            {title}
          </h3>
          {featured && (
            <span className="caption-pixel text-[9px] px-2 py-0.5 border border-primary/40 text-primary bg-primary/5 rounded-[3px]">
              CORE
            </span>
          )}
        </div>

        <ul className="flex flex-wrap gap-2 list-none p-0 m-0" aria-label={title}>
          {techList.map((tech) => (
            <li key={tech.label}>
              <TechBadge icon={tech.icon} label={tech.label} />
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
