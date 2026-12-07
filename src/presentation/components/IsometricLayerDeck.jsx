import { AnimatePresence, motion as Motion } from "motion/react";
import runtimeLayersAnimation from "../../assets/lottie/runtime-layers.json";
import LottiePlayer from "./LottiePlayer";
import TechBadge from "./TechBadge";

const TOTAL_SEGMENTS = 6;

export default function IsometricLayerDeck({
  skills = [],
  activeIndex = 0,
  onSelectIndex,
}) {
  const activeSkill = skills[activeIndex] || skills[0];
  if (!activeSkill) return null;

  const filledSegments = Math.min(TOTAL_SEGMENTS, activeSkill.tech.length);

  return (
    <div className="relative os-card overflow-hidden bg-[#121212]">
      {/* Signature OpenScale 4-corner crosshairs */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 left-2 font-mono text-[11px] leading-none text-[#ededed]/70 z-20"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 right-2 font-mono text-[11px] leading-none text-[#ededed]/70 z-20"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-2 font-mono text-[11px] leading-none text-[#ededed]/70 z-20"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-2 font-mono text-[11px] leading-none text-[#ededed]/70 z-20"
      >
        +
      </span>

      {/* Interactive layer switcher header bar */}
      <div
        className="flex flex-wrap items-center gap-1 px-4 sm:px-5 pt-4 pb-3 border-b border-[#262b33] bg-[#161616]"
        role="tablist"
        aria-label="Runtime architecture layers"
      >
        {skills.map((skill, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={skill.title}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-cursor="LAYER"
              onClick={() => onSelectIndex(idx)}
              className={[
                "relative min-h-[36px] px-3 py-1.5 type-label-sm border rounded-none cursor-pointer transition-colors",
                isSelected
                  ? "text-[#ededed] border-[#34e3a0]/70 bg-[#1a1a1a]"
                  : "text-[#8a8a8a] border-transparent hover:text-[#ededed] hover:border-[#374151]",
              ].join(" ")}
            >
              <span
                className={[
                  "mr-1.5",
                  isSelected ? "text-[#34e3a0]" : "text-[#8a8a8a]/70",
                ].join(" ")}
              >
                {skill.layerCode}
              </span>{" "}
              <span>{skill.title}</span>
              {isSelected && (
                <Motion.span
                  layoutId="iso-layer-tab"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#34e3a0]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Isometric Lottie Stack + Active Layer Readout */}
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left: Live Lottie isometric runtime file stack */}
        <div className="md:col-span-6 relative os-hatch-45 border-b md:border-b-0 md:border-r border-[#262b33] p-5 sm:p-6 flex flex-col items-center justify-center min-h-[250px]">
          <div className="w-full flex items-center justify-between mb-1">
            <span className="type-label-sm text-[#8a8a8a]">
              STACK DEPTH / L{activeSkill.layerCode}
            </span>
            <span className="type-label-sm text-[#34e3a0]">LOTTIE LIVE</span>
          </div>

          <div className="relative w-full max-w-[320px] flex items-center justify-center">
            <LottiePlayer
              animationData={runtimeLayersAnimation}
              speed={0.85 + activeIndex * 0.12}
              className="w-full h-[200px]"
              ariaLabel="Isometric animated runtime file layers"
            />
          </div>

          {/* Layer depth markers synced to active index */}
          <div className="w-full flex items-center justify-between pt-2 border-t border-[#262b33]/80">
            <span className="type-label-sm text-[#8a8a8a]">
              PLANE 0{activeIndex + 1} MOUNTED
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {skills.map((skill, idx) => (
                <span
                  key={skill.layerCode}
                  className={[
                    "h-1.5 transition-all duration-200",
                    idx === activeIndex
                      ? "w-5 bg-[#34e3a0]"
                      : "w-1.5 bg-[#374151]",
                  ].join(" ")}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Active Layer Inspection Readout */}
        <div className="md:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-5 bg-[#141414]">
          <AnimatePresence mode="wait">
            <Motion.div
              key={activeSkill.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="type-label-sm text-[#34e3a0] block mb-1.5">
                    LAYER {activeSkill.layerCode}
                  </span>
                  <h3 className="type-headline-md text-[#ededed]">
                    {activeSkill.title}
                  </h3>
                </div>

                {/* OpenScale segmented indicator */}
                <div
                  className="flex items-center gap-1 pt-1 shrink-0"
                  aria-label={`${activeSkill.tech.length} technologies in ${activeSkill.title}`}
                >
                  {Array.from({ length: TOTAL_SEGMENTS }).map((_, segIdx) => (
                    <span
                      key={segIdx}
                      className={[
                        "w-2 h-2.5 transition-colors",
                        segIdx < filledSegments
                          ? "bg-[#34e3a0]"
                          : "bg-[#262b33]",
                      ].join(" ")}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeSkill.tech.map((tech) => (
                  <TechBadge
                    key={tech.label}
                    icon={tech.icon}
                    label={tech.label}
                  />
                ))}
              </div>
            </Motion.div>
          </AnimatePresence>

          <div className="pt-4 border-t border-[#262b33] flex items-center justify-between type-label-sm text-[#8a8a8a]">
            <span>
              {String(activeSkill.tech.length).padStart(2, "0")} MODULES LOADED
            </span>
            <span className="text-[#ededed]/80">
              {activeSkill.primary ? "PRIMARY STACK" : "ACTIVE LAYER"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
