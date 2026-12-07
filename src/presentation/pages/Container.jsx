import InteractiveGridCanvas from "../components/InteractiveGridCanvas";
import { PixelCornerMark } from "../components/PixelIcons";

export default function Container({ children, activeRoute }) {
  return (
    <div className="canvas-semi-grid relative min-h-screen text-on-surface">
      {/* Tactile Cursor-Reactive 32px Grid Layer */}
      <InteractiveGridCanvas />

      {/* Subtle Top Technical Drafting Bar */}
      <header className="relative z-10 border-b border-neutral bg-surface/85">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 h-11 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <PixelCornerMark className="w-2.5 h-2.5 text-primary shrink-0" />
            <span className="caption-pixel text-secondary truncate">
              FAUZI.FOLIO
            </span>
            <span className="hidden sm:inline caption-mono text-ink-muted text-[11px]">
              // SOFTWARE ENGINEERING MANUAL
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden md:inline caption-mono text-[11px] text-ink-muted">
              GRID: 32PX
            </span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 border border-neutral rounded-[3px] bg-sheet caption-pixel text-[10px] text-primary">
              <span className="w-1.5 h-1.5 bg-primary inline-block" />
              {activeRoute ? activeRoute.code : "01_OVERVIEW.DOC"}
            </span>
          </div>
        </div>
      </header>

      {/* Main Two-Column Editorial Workspace */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-start gap-8 lg:gap-10">
          {children}
        </div>
      </div>
    </div>
  );
}
