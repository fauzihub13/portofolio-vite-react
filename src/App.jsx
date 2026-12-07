import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Link, useLocation, useOutlet } from "react-router-dom";
import NavBar from "./presentation/components/NavBar";
import {
  PixelArrowRightIcon,
  PixelCornerMark,
  PixelLayersIcon,
} from "./presentation/components/PixelIcons";
import Sidebar from "./presentation/components/Sidebar";
import { FILE_ROUTES, getRouteMeta } from "./presentation/data/fileRoutes";
import Container from "./presentation/pages/Container";

const sheetVariants = {
  initial: (custom) =>
    custom.reduced
      ? { opacity: 0 }
      : {
          opacity: 0,
          y: 16,
          x: custom.direction >= 0 ? 12 : -12,
          scale: 0.985,
        },
  animate: (custom) =>
    custom.reduced
      ? { opacity: 1, transition: { duration: 0.12 } }
      : {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          transition: {
            duration: 0.3,
            ease: [0.22, 1, 0.36, 1],
          },
        },
  exit: (custom) =>
    custom.reduced
      ? { opacity: 0, transition: { duration: 0.1 } }
      : {
          opacity: 0,
          y: -10,
          x: custom.direction >= 0 ? -10 : 10,
          scale: 0.985,
          transition: {
            duration: 0.2,
            ease: [0.4, 0, 1, 1],
          },
        },
};

function App() {
  const location = useLocation();
  const outlet = useOutlet();
  const prefersReducedMotion = useReducedMotion();

  const { activeIndex, activeRoute, inactiveRoutes } = getRouteMeta(
    location.pathname
  );

  const [navTrack, setNavTrack] = useState({
    index: activeIndex,
    direction: 1,
  });

  let direction = navTrack.direction;
  if (navTrack.index !== activeIndex) {
    direction = activeIndex >= navTrack.index ? 1 : -1;
    setNavTrack({ index: activeIndex, direction });
  }

  const nextRoute = FILE_ROUTES[(activeIndex + 1) % FILE_ROUTES.length];

  return (
    <Container activeRoute={activeRoute}>
      <Sidebar />

      <main className="flex flex-col flex-1 min-w-0">
        {/* Docked File Folder Index Navigation */}
        <NavBar />

        {/* Layered File Stack Stage */}
        <div className="relative mb-5 mr-2.5 sm:mr-4">
          {/* Background Layer 3 (deepest sheet in stack) */}
          <motion.div
            key={`layer-back-2-${activeRoute.id}`}
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { x: 8, y: 8 }}
            animate={{ x: 0, y: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 sm:translate-x-4 sm:translate-y-4 rounded-md border border-neutral bg-surface z-0"
          />

          {/* Background Layer 2 (middle sheet in stack) */}
          <motion.div
            key={`layer-back-1-${activeRoute.id}`}
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { x: 4, y: 4 }}
            animate={{ x: 0, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 sm:translate-x-2 sm:translate-y-2 rounded-md border border-neutral-strong bg-surface z-10"
          >
            <div className="h-[2px] w-full bg-primary-70/70" />
          </motion.div>

          {/* Active Foreground Document Sheet */}
          <div className="relative z-20">
            <AnimatePresence
              mode="wait"
              custom={{ direction, reduced: prefersReducedMotion }}
            >
              <motion.section
                key={activeRoute.path}
                custom={{ direction, reduced: prefersReducedMotion }}
                variants={sheetVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                aria-label={activeRoute.label}
                className="relative bg-sheet border border-secondary rounded-b-md rounded-tr-md overflow-hidden"
              >
                {/* Technical File Folio Header Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-8 py-3 border-b border-neutral bg-surface/90">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="inline-flex items-center justify-center w-5 h-5 bg-primary text-tertiary rounded-[2px]">
                      <PixelLayersIcon className="w-3.5 h-3.5" />
                    </span>
                    <span className="caption-pixel text-secondary truncate">
                      {activeRoute.code}
                    </span>
                    <span className="hidden sm:inline-block text-neutral-strong select-none">
                      /
                    </span>
                    <span className="hidden sm:inline-block caption-mono text-ink-muted">
                      LAYER {activeRoute.id} OF 03
                    </span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="hidden xl:flex items-center gap-1.5">
                      {inactiveRoutes.map((route) => (
                        <Link
                          key={route.path}
                          to={route.path}
                          className="caption-mono text-[11px] px-2 py-0.5 border border-neutral rounded-[3px] text-ink-muted hover:border-primary hover:text-primary transition-colors"
                        >
                          +{route.id} {route.label}
                        </Link>
                      ))}
                    </div>

                    <Link
                      to={nextRoute.path}
                      className="inline-flex items-center gap-1.5 caption-mono text-[11px] text-primary hover:underline font-medium min-h-[32px] px-1"
                    >
                      <span>Next: {nextRoute.label}</span>
                      <PixelArrowRightIcon className="w-3 h-3" />
                    </Link>
                  </div>
                </div>

                {/* Sheet Body Content */}
                <div className="relative p-5 sm:p-8 lg:p-10">{outlet}</div>

                {/* Subtle Technical Registration Marks on Bottom Sheet Corners */}
                <div className="flex items-center justify-between px-5 sm:px-8 py-2.5 border-t border-neutral bg-surface/60">
                  <div className="flex items-center gap-2 text-ink-muted">
                    <PixelCornerMark className="w-2.5 h-2.5 text-primary" />
                    <span className="caption-mono text-[11px]">
                      SHEET {activeRoute.id} / STACK READY
                    </span>
                  </div>
                  <span className="caption-pixel text-[10px] text-ink-muted">
                    REV.2026
                  </span>
                </div>
              </motion.section>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </Container>
  );
}

export default App;
