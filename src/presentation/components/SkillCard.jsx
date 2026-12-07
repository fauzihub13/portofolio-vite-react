import { motion as Motion } from "motion/react";
import TechBadge from "./TechBadge";

export default function SkillCard({
  layerCode = "01",
  title = "",
  techList = [],
  primary = false,
  spanClass = "md:col-span-6",
  index = 0,
}) {
  return (
    <Motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.28,
        delay: 0.06 * index,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={[
        "os-card p-5 flex flex-col justify-between gap-5 transition-colors hover:border-[#8a8a8a]",
        primary ? "border-[#34e3a0]/45" : "",
        spanClass,
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#262b33]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={[
              "type-label-sm shrink-0",
              primary ? "text-[#34e3a0]" : "text-[#8a8a8a]",
            ].join(" ")}
          >
            {layerCode}
          </span>
          <h3 className="type-headline-md text-[#ededed] text-[20px] leading-[24px]">
            {title}
          </h3>
        </div>
        {primary && (
          <span className="os-badge shrink-0">CORE</span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {techList.map((tech) => (
          <TechBadge key={tech.label} icon={tech.icon} label={tech.label} />
        ))}
      </div>
    </Motion.article>
  );
}
