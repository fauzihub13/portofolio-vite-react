import InteractiveCard from "./InteractiveCard";

export default function ResumeCard({
  index = 0,
  experience,
  isOpen = false,
  onToggle,
}) {
  const hasDetails =
    Array.isArray(experience.details) && experience.details.length > 0;
  const contentId = `resume-details-${index}`;

  const logoBlock = (
    <div className="w-12 h-12 rounded-[6px] bg-[#ffffff] p-1.5 flex items-center justify-center shrink-0 border border-[#374151]/30">
      <img
        src={`/images/${experience.logo}`}
        alt={experience.company}
        height={40}
        width={40}
        loading="lazy"
        className="w-full h-full object-contain"
      />
    </div>
  );

  if (!hasDetails) {
    return (
      <InteractiveCard className="p-5" tiltStrength={1.4}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            {logoBlock}
            <div className="flex flex-col gap-1 min-w-0">
              <h3 className="type-headline-sm">
                <span className="ops-wipe-label">{experience.company}</span>
              </h3>
              <p className="type-body-sm text-[#9ca3af]">{experience.role}</p>
            </div>
          </div>
          <span className="ops-chip self-start sm:self-center shrink-0">
            {experience.period}
          </span>
        </div>
      </InteractiveCard>
    );
  }

  return (
    <InteractiveCard
      tiltStrength={isOpen ? 0.8 : 1.4}
      className={
        isOpen ? "!border-[#f65c4f]/70 !bg-[#1c1c1c]/65" : ""
      }
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="w-full text-left p-5 flex items-start justify-between gap-4 cursor-pointer min-h-[44px]"
      >
        <div className="flex items-start gap-4 min-w-0">
          {logoBlock}
          <div className="flex flex-col gap-1 min-w-0">
            <h3 className="type-headline-sm">
              <span className="ops-wipe-label">{experience.company}</span>
            </h3>
            <p className="type-body-sm text-[#9ca3af]">{experience.role}</p>
            <span className="type-code-sm text-[#f65c4f] mt-1">
              {experience.period}
            </span>
          </div>
        </div>

        <span
          aria-hidden="true"
          className={`inline-flex items-center justify-center w-8 h-8 rounded-[6px] border shrink-0 transition-colors ${
            isOpen
              ? "border-[#f65c4f] bg-[#f65c4f26] text-[#f65c4f]"
              : "border-white/15 bg-[#1c1c1c] text-[#9ca3af] group-hover:border-[#f65c4f]/60 group-hover:text-[#f6f6f6]"
          }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <div id={contentId} className="px-5 pb-5 pt-0">
          <div className="border-t border-white/12 pt-4 sm:pl-16">
            <ul className="flex flex-col gap-2.5 m-0 p-0 list-none">
              {experience.details.map((detail, detailIndex) => (
                <li
                  key={detailIndex}
                  className="flex items-start gap-3 type-body-sm text-[#d1d5db]"
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 bg-[#f65c4f] mt-2 shrink-0"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </InteractiveCard>
  );
}
