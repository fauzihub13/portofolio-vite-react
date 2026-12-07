export default function TechIcon({
  path = "",
  label = "",
  iconSize = 18,
  showLabel = false,
}) {
  return (
    <span
      title={label}
      className="inline-flex items-center gap-1.5 px-2 py-1 rounded-[4px] border border-neutral bg-surface text-secondary"
    >
      <img
        src={`/icons/tech/${path}`}
        alt={showLabel ? "" : label}
        aria-hidden={showLabel ? "true" : undefined}
        height={iconSize}
        width={iconSize}
        className="object-contain shrink-0"
        style={{ width: iconSize, height: iconSize }}
      />
      {showLabel && (
        <span className="font-sans text-xs font-medium text-secondary leading-none">
          {label}
        </span>
      )}
    </span>
  );
}
