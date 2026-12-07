import { motion as Motion } from "motion/react";
import SpotlightCard from "./SpotlightCard";
import TechBadge from "./TechBadge";

const MAX_SEGMENTS = 6;

export default function SkillCard({
  layerCode = "01",
  title = "",
  techList = [],
  primary = false,
  spanClass = "md:col-span-6",
  index = 0,
  isActive = false,
  onActivate,
}) {
  const filledSegments = Math.min(MAX_SEGMENTS, techList.length);

  return (
    <Motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.28,
        delay: 0.05 * index,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={spanClass}
    >
      <SpotlightCard
        as="article"
        onMouseEnter={onActivate}
        onClick={onActivate}
        data-cursor="LAYER"
        className={[
          "os-card p-5 h-full flex flex-col justify-between gap-5 cursor-pointer transition-colors",
          isActive
            ? "border-[#34e3a0]/70 bg-[#161616]"
            : "hover:border-[#8a8a8a]",
        ].join(" ")}
      >
        <div className="relative z-10 flex items-center justify-between gap-3 pb-3 border-b border-[#262b33]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={[
                "type-label-sm shrink-0 transition-colors",
                isActive || primary ? "text-[#34e3a0]" : "text-[#8a8a8a]",
              ].join(" ")}
            >
              {layerCode}
            </span>
            <h3 className="type-headline-md text-[#ededed] text-[19px] sm:text-[20px] leading-[24px]">
              {title}
            </h3>
          </div>

          {/* OpenScale segmented indicator */}
          <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
            {Array.from({ length: MAX_SEGMENTS }).map((_, segIdx) => (
              <span
                key={segIdx}
                className={[
                  "w-1.5 h-2.5 transition-colors",
                  segIdx < filledSegments
                    ? isActive
                      ? "bg-[#34e3a0]"
                      : "bg-[#34e3a0]/45"
                    : "bg-[#262b33]",
                ].join(" ")}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap gap-2">
          {techList.map((tech) => (
            <TechBadge key={tech.label} icon={tech.icon} label={tech.label} />
          ))}
        </div>
      </SpotlightCard>
    </Motion.div>
  );
}
