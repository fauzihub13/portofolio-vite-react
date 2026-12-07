export default function ProfileButton({
  imagePath = "",
  goTo = "",
  label = "",
  invertOnDark = false,
  isExternal = true,
}) {
  return (
    <a
      href={goTo}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={label}
      title={label}
      data-cursor="OPEN"
      className="group flex flex-col items-center justify-center gap-1.5 min-h-[48px] px-2 py-2.5 bg-[#121212] border border-[#374151] rounded-none hover:border-[#34e3a0]/80 hover:bg-[#202020] transition-colors"
    >
      <img
        src={imagePath}
        alt=""
        aria-hidden="true"
        className={[
          "w-4 h-4 object-contain transition-transform duration-150 group-hover:scale-110",
          invertOnDark ? "invert opacity-90" : "",
        ].join(" ")}
        loading="lazy"
      />
      <span className="type-label-sm text-[#8a8a8a] group-hover:text-[#ededed] text-[10px] tracking-[0.06em]">
        {label}
      </span>
    </a>
  );
}
