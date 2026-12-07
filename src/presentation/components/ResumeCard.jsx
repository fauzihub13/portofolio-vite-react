import { AnimatePresence, motion as Motion } from "motion/react";
import SpotlightCard from "./SpotlightCard";

export default function ResumeCard({
  index = 0,
  layerCode = "01",
  experience,
  expandable = true,
  isOpen = false,
  onToggle,
}) {
  const panelId = `resume-panel-${layerCode}-${index}`;

  const headerInner = (
    <div className="relative z-10 flex items-start justify-between gap-4 w-full text-left">
      <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
        <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-[4px] bg-[#ededed] border border-[#374151] p-1.5 flex items-center justify-center overflow-hidden">
          <img
            src={`/images/${experience.logo}`}
            alt={experience.company}
            className="w-full h-full object-contain"
            loading="lazy"
          />
        </div>

        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={[
                "type-label-sm",
                isOpen ? "text-[#34e3a0]" : "text-[#8a8a8a]",
              ].join(" ")}
            >
              {layerCode}
            </span>
            <h3 className="type-headline-sm text-[#ededed] font-normal">
              {experience.company}
            </h3>
          </div>
          <p className="type-body-md text-[#c7c7c7]">{experience.role}</p>
          <p className="type-label-sm text-[#8a8a8a] sm:hidden mt-0.5">
            {experience.period}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <span className="hidden sm:inline type-label-sm text-[#8a8a8a]">
          {experience.period}
        </span>
        {expandable && (
          <span
            className={[
              "inline-flex items-center justify-center w-7 h-7 border type-label-sm transition-colors",
              isOpen
                ? "border-[#34e3a0] text-[#34e3a0] bg-[#1a1a1a]"
                : "border-[#374151] text-[#8a8a8a] bg-[#121212]",
            ].join(" ")}
            aria-hidden="true"
          >
            {isOpen ? "-" : "+"}
          </span>
        )}
      </div>
    </div>
  );

  return (
    <Motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <SpotlightCard
        as="article"
        className={[
          "os-card overflow-hidden transition-colors",
          isOpen ? "border-[#34e3a0]/60" : "hover:border-[#8a8a8a]",
        ].join(" ")}
      >
        {expandable ? (
          <button
            type="button"
            data-cursor="TOGGLE"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls={panelId}
            className="w-full p-4 sm:p-5 cursor-pointer hover:bg-[#171717] transition-colors"
          >
            {headerInner}
          </button>
        ) : (
          <div className="p-4 sm:p-5">{headerInner}</div>
        )}

        {expandable && (
          <AnimatePresence initial={false}>
            {isOpen && (
              <Motion.div
                id={panelId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="relative z-10 px-4 sm:px-5 pb-5 pt-3 border-t border-[#262b33] bg-[#161616]">
                  <ul className="space-y-2.5 sm:pl-16">
                    {experience.details.map((detail, detailIndex) => (
                      <li
                        key={detailIndex}
                        className="flex items-start gap-2.5 type-body-md text-[#c7c7c7]"
                      >
                        <span
                          className="mt-2 h-1 w-1 rounded-full bg-[#34e3a0] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Motion.div>
            )}
          </AnimatePresence>
        )}
      </SpotlightCard>
    </Motion.div>
  );
}
