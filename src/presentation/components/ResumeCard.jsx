import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PixelChevronIcon } from "./PixelIcons";

export default function ResumeCard({ experience, isOpen = false, onToggle }) {
  const prefersReducedMotion = useReducedMotion();
  const hasDetails =
    Array.isArray(experience.details) && experience.details.length > 0;
  const panelId = `resume-panel-${experience.code.toLowerCase().replace(".", "-")}`;

  const headerContent = (
    <div className="flex items-start gap-4 w-full text-left">
      {/* Framed Logo Plate */}
      <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 border border-neutral rounded-[4px] bg-surface flex items-center justify-center p-1.5">
        <img
          src={`/images/${experience.logo}`}
          alt={experience.company}
          height={44}
          width={44}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Metadata */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <span
            className={`caption-pixel text-[10px] ${
              isOpen ? "text-primary" : "text-ink-muted"
            }`}
          >
            {experience.code}
          </span>
          <span className="caption-mono text-[11px] px-2 py-0.5 border border-neutral rounded-[3px] bg-surface text-ink-muted">
            {experience.period}
          </span>
        </div>

        <h3 className="font-sans text-[17px] font-semibold text-secondary leading-snug">
          {experience.company}
        </h3>
        <p className="font-serif text-[15px] text-ink-muted mt-0.5 leading-snug">
          {experience.role}
        </p>
      </div>

      {/* Expand Indicator for interactive entries */}
      {hasDetails && (
        <span
          aria-hidden="true"
          className={`shrink-0 mt-1 inline-flex items-center justify-center w-8 h-8 rounded-[4px] border transition-colors ${
            isOpen
              ? "border-primary bg-primary text-tertiary"
              : "border-neutral bg-surface text-secondary"
          }`}
        >
          <motion.span
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="inline-flex"
          >
            <PixelChevronIcon className="w-3.5 h-3.5" />
          </motion.span>
        </span>
      )}
    </div>
  );

  return (
    <article
      className={`rounded-[6px] border bg-sheet transition-all duration-150 overflow-hidden ${
        isOpen
          ? "border-secondary shadow-[4px_4px_0_0_#9BB0FF]"
          : "border-neutral hover:border-secondary/70"
      }`}
    >
      {hasDetails ? (
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="w-full p-4 sm:p-5 cursor-pointer bg-transparent hover:bg-surface/60 transition-colors"
        >
          {headerContent}
        </button>
      ) : (
        <div className="p-4 sm:p-5">{headerContent}</div>
      )}

      {hasDetails && (
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              key="details"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { height: 0, opacity: 0 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { height: "auto", opacity: 1 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { height: 0, opacity: 0 }
              }
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-neutral bg-surface/50"
            >
              <div className="px-4 sm:px-5 py-4 sm:pl-[88px]">
                <p className="caption-pixel text-[10px] text-primary mb-2.5">
                  LOG // KEY RESPONSIBILITIES
                </p>
                <ul className="space-y-2 list-none p-0 m-0">
                  {experience.details.map((detail, idx) => (
                    <motion.li
                      key={idx}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, x: -6 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.18,
                        delay: prefersReducedMotion ? 0 : idx * 0.035,
                      }}
                      className="flex items-start gap-2.5 font-serif text-[14.5px] leading-[1.6] text-secondary/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 bg-primary shrink-0"
                      />
                      <span>{detail}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </article>
  );
}
