const DARK_INVERT_ICONS = new Set(["unity.svg", "openai.svg"]);

export default function TechIcon({ path = "", label = "", iconSize = 22 }) {
  const shouldInvert = DARK_INVERT_ICONS.has(path);

  return (
    <span
      title={label}
      className="inline-flex items-center justify-center p-1.5 bg-[#1a1a1a] border border-[#262b33] rounded-[2px]"
    >
      <img
        src={`/icons/tech/${path}`}
        alt={label}
        height={iconSize}
        width={iconSize}
        style={{ width: iconSize, height: iconSize }}
        className={[
          "object-contain",
          shouldInvert ? "invert" : "",
        ].join(" ")}
        loading="lazy"
      />
    </span>
  );
}
