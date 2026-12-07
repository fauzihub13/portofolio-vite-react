export default function TechBadge({ icon = "", label = "" }) {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1c1c1c] border border-white/14 text-[#f6f6f6] type-code-sm hover:border-[#f65c4f] transition-colors">
      <span className="inline-flex items-center justify-center w-5 h-5 rounded-[4px] bg-[#f6f6f6] p-0.5 shrink-0">
        <img
          src={`/icons/tech/${icon}`}
          alt=""
          aria-hidden="true"
          height={16}
          width={16}
          loading="lazy"
          className="w-4 h-4 object-contain"
        />
      </span>
      <span>{label}</span>
    </span>
  );
}
