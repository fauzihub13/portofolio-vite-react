export default function ProfileButton({
  imagePath = "",
  goTo = "",
  label = "",
  compact = false,
}) {
  const isMail = goTo.startsWith("mailto:");
  const isGithub = imagePath.toLowerCase().includes("github");
  const displayLabel =
    label ||
    (isGithub
      ? "GitHub"
      : imagePath.toLowerCase().includes("linkedin")
      ? "LinkedIn"
      : "Email");

  if (compact) {
    return (
      <a
        href={goTo}
        target={isMail ? undefined : "_blank"}
        rel={isMail ? undefined : "noopener noreferrer"}
        aria-label={displayLabel}
        title={displayLabel}
        className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] border border-[#374151] bg-[#0c0a09] hover:border-[#f65c4f] hover:bg-[#1c1c1c] transition-colors"
      >
        <img
          src={imagePath}
          alt={displayLabel}
          width={16}
          height={16}
          loading="lazy"
          className={isGithub ? "invert brightness-95" : ""}
        />
      </a>
    );
  }

  return (
    <a
      href={goTo}
      target={isMail ? undefined : "_blank"}
      rel={isMail ? undefined : "noopener noreferrer"}
      className="group inline-flex items-center justify-center gap-2.5 px-4 min-h-[40px] rounded-[6px] border border-[#374151] bg-[#0c0a09] hover:border-[#f65c4f] hover:bg-[#1c1c1c] transition-colors"
    >
      <img
        src={imagePath}
        alt=""
        aria-hidden="true"
        width={16}
        height={16}
        loading="lazy"
        className={`shrink-0 ${isGithub ? "invert brightness-95" : ""}`}
      />
      <span className="type-label-md text-[#f6f6f6] group-hover:text-[#f65c4f] transition-colors">
        {displayLabel}
      </span>
    </a>
  );
}
