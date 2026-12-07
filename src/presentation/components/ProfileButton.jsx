export default function ProfileButton({
  imagePath = "",
  label = "Link",
  goTo = "",
  external = false,
}) {
  const iconSize = 18;

  return (
    <a
      href={goTo}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="sheet-card-interactive flex flex-col items-center justify-center gap-1.5 min-h-[56px] px-2 py-2.5 text-secondary no-underline"
    >
      <img
        src={imagePath}
        loading="lazy"
        alt=""
        aria-hidden="true"
        height={iconSize}
        width={iconSize}
        className="w-[18px] h-[18px] object-contain"
      />
      <span className="caption-mono text-[10px] text-ink-muted">{label}</span>
    </a>
  );
}
