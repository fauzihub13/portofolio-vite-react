import { motion as Motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";

export default function NavBarItem({ layerCode = "", label = "", url = "/" }) {
  const location = useLocation();
  const isActive = location.pathname === url;

  return (
    <Link
      to={url}
      data-cursor="MOUNT"
      aria-current={isActive ? "page" : undefined}
      className={[
        "relative inline-flex items-center gap-1.5 min-h-[44px] px-2.5 sm:px-3 py-2 type-label-md transition-colors",
        isActive ? "text-[#ededed]" : "text-[#8a8a8a] hover:text-[#ededed]",
      ].join(" ")}
    >
      <span
        className={[
          "hidden md:inline type-label-sm transition-colors",
          isActive ? "text-[#34e3a0]" : "text-[#8a8a8a]/70",
        ].join(" ")}
      >
        {layerCode}
      </span>
      <span>{label}</span>

      {isActive && (
        <Motion.span
          layoutId="runtime-nav-indicator"
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
          className="absolute left-2 right-2 bottom-1 h-[2px] bg-[#34e3a0]"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
