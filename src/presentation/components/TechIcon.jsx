export default function TechIcon({ path = "", label = "", iconSize = 20 }) {
  return (
    <span
      title={label}
      className="inline-flex items-center justify-center rounded-[4px] bg-[#f6f6f6] p-1 border border-[#374151]/40 shrink-0"
    >
      <img
        src={`/icons/tech/${path}`}
        alt={label}
        height={iconSize}
        width={iconSize}
        loading="lazy"
        className="object-contain"
        style={{ width: iconSize, height: iconSize }}
      />
    </span>
  );
}
