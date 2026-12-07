import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import {
  PixelFileIcon,
  PixelFolderIcon,
  PixelHomeIcon,
} from "./PixelIcons";

const ICONS = {
  home: PixelHomeIcon,
  resume: PixelFileIcon,
  project: PixelFolderIcon,
};

export default function NavBarItem({ route }) {
  const location = useLocation();
  const isActive =
    location.pathname === route.path ||
    (route.path === "/" &&
      !["/resume", "/project"].includes(location.pathname));

  const Icon = ICONS[route.iconKey] || PixelFileIcon;

  return (
    <Link
      to={route.path}
      aria-current={isActive ? "page" : undefined}
      className={`group relative flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2.5 min-h-[44px] px-2 sm:px-5 py-2.5 rounded-t-[6px] border border-b-0 transition-colors select-none min-w-0 ${
        isActive
          ? "bg-sheet border-secondary text-secondary -mb-px z-30 pb-3"
          : "bg-surface/95 border-neutral text-ink-muted hover:text-secondary hover:border-secondary/60 hover:bg-sheet/80 mb-0 z-10"
      }`}
    >
      {/* Active top electric-blue pixel indicator bar animated across tabs */}
      {isActive && (
        <motion.span
          layoutId="active-file-tab-bar"
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
          className="absolute inset-x-0 top-0 h-[3px] bg-primary rounded-t-[5px]"
        />
      )}

      <span
        className={`hidden sm:inline caption-pixel text-[10px] ${
          isActive
            ? "text-primary"
            : "text-ink-muted group-hover:text-primary transition-colors"
        }`}
      >
        {route.id}
      </span>

      <Icon
        className={`w-3.5 h-3.5 shrink-0 ${
          isActive
            ? "text-primary"
            : "text-ink-muted group-hover:text-secondary transition-colors"
        }`}
      />

      <span className="font-sans text-xs sm:text-sm font-semibold tracking-tight truncate">
        {route.label}
      </span>
    </Link>
  );
}
