import InteractiveCard from "./InteractiveCard";
import TechBadge from "./TechBadge";

export default function SkillCard({ title = "", techList = [], index = 0 }) {
  const indexCode = String(index + 1).padStart(2, "0");

  return (
    <InteractiveCard as="section" className="p-5" tiltStrength={2.2}>
      <div className="flex flex-col gap-4 h-full">
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div className="flex items-center gap-3 min-w-0">
            <span className="type-code-sm text-[#f65c4f] shrink-0">
              {indexCode}
            </span>
            <h3 className="type-headline-sm truncate">
              <span className="ops-wipe-label">{title}</span>
            </h3>
          </div>
          <span className="type-code-sm text-[#9ca3af] shrink-0">
            {techList.length} {techList.length === 1 ? "tool" : "tools"}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {techList.map((tech) => (
            <TechBadge key={tech.label} icon={tech.icon} label={tech.label} />
          ))}
        </div>
      </div>
    </InteractiveCard>
  );
}
