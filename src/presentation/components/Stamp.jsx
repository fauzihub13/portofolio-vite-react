export default function Stamp() {
  const iconSize = 16;

  return (
    <div className="flex items-center justify-between px-3.5 py-2.5 border border-neutral rounded-[4px] bg-surface/90">
      <span className="caption-mono text-[11px] text-ink-muted">
        Made with React Js
      </span>
      <img
        src="/icons/react.png"
        loading="lazy"
        alt="React"
        height={iconSize}
        width={iconSize}
        className="w-4 h-4 object-contain"
      />
    </div>
  );
}
