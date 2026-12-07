const DARK_INVERT_ICONS = new Set(["unity.svg", "openai.svg"]);

export default function TechBadge({ icon = "", label = "" }) {
  const shouldInvert = DARK_INVERT_ICONS.has(icon);

  return (
    <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#1a1a1a] border border-[#374151] rounded-[2px] text-[#ededed] type-body-sm">
      <img
        src={`/icons/tech/${icon}`}
        alt=""
        aria-hidden="true"
        height={16}
        width={16}
        className={[
          "w-4 h-4 object-contain shrink-0",
          shouldInvert ? "invert" : "",
        ].join(" ")}
        loading="lazy"
      />
      <span>{label}</span>
    </span>
  );
}
