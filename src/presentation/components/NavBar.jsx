import { Link, useLocation } from "react-router-dom";
import runtimeSignalAnimation from "../../assets/lottie/runtime-signal.json";
import {
  getRuntimeFileByPath,
  RUNTIME_FILES,
} from "../config/runtimeFiles";
import LottiePlayer from "./LottiePlayer";
import NavBarItem from "./NavBarItem";

export default function NavBar() {
  const location = useLocation();
  const activeFile = getRuntimeFileByPath(location.pathname);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-[#374151] bg-[#121212]/95">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Runtime identity breadcrumb with live Lottie radar node */}
        <Link
          to="/"
          data-cursor="HOME"
          className="inline-flex items-center gap-2 min-w-0 py-2 text-[#ededed] hover:text-[#34e3a0] transition-colors"
        >
          <LottiePlayer
            animationData={runtimeSignalAnimation}
            className="w-6 h-6 shrink-0"
            ariaLabel="Runtime active signal"
          />
          <span className="type-label-sm text-[#ededed] tracking-[0.06em] shrink-0">
            <span className="sm:hidden">fauzi</span>
            <span className="hidden sm:inline">fauzi.runtime</span>
          </span>
          <span
            className="hidden sm:inline type-label-sm text-[#8a8a8a]"
            aria-hidden="true"
          >
            /
          </span>
          <span className="hidden sm:inline type-label-sm text-[#8a8a8a] truncate">
            {activeFile.fileName}
          </span>
        </Link>

        {/* Quiet text-only navigation items per DESIGN.md */}
        <nav
          className="flex items-center gap-1 sm:gap-2"
          aria-label="Primary portfolio layers"
        >
          {RUNTIME_FILES.map((file) => (
            <NavBarItem
              key={file.id}
              layerCode={file.layerCode}
              label={file.label}
              url={file.path}
            />
          ))}
        </nav>
      </div>
    </header>
  );
}
