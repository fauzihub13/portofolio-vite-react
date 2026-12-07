export default function TechBadge({ icon = "", label = "" }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface border border-neutral text-secondary font-sans text-xs font-semibold tracking-[0.02em] leading-4">
      <img
        src={`/icons/tech/${icon}`}
        alt=""
        aria-hidden="true"
        height={16}
        width={16}
        className="w-4 h-4 object-contain shrink-0"
      />
      <span>{label}</span>
    </span>
  );
}
