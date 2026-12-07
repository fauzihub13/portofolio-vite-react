import { Link, useLocation } from "react-router-dom";

export default function NavBarItem({
  label = "",
  indexLabel = "",
  url = "/",
  mobile = false,
  onSelect,
}) {
  const location = useLocation();
  const isActive = location.pathname === url;

  if (mobile) {
    return (
      <Link
        to={url}
        onClick={onSelect}
        aria-current={isActive ? "page" : undefined}
        className={`flex items-center justify-between px-4 min-h-[44px] rounded-[6px] border transition-colors ${
          isActive
            ? "border-[#f65c4f] bg-[#f65c4f26] text-[#f6f6f6]"
            : "border-white/15 bg-[#1c1c1c] text-[#9ca3af] hover:text-[#f6f6f6] hover:border-white/30"
        }`}
      >
        <span className="type-label-md">{label}</span>
        {indexLabel && (
          <span
            className={`type-code-sm ${
              isActive ? "text-[#f65c4f]" : "text-[#9ca3af]"
            }`}
          >
            {indexLabel}
          </span>
        )}
      </Link>
    );
  }

  return (
    <Link
      to={url}
      aria-current={isActive ? "page" : undefined}
      className={`relative inline-flex items-center h-16 px-3 type-label-md transition-colors ${
        isActive ? "text-[#f6f6f6]" : "text-[#9ca3af] hover:text-[#f6f6f6]"
      }`}
    >
      <span>{label}</span>
      {isActive && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#f65c4f]"
        />
      )}
    </Link>
  );
}
