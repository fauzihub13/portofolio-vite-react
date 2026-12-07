import { useState } from "react";
import { AnimatePresence, motion as Motion } from "motion/react";
import { useLocation, useNavigate, useOutlet } from "react-router-dom";
import {
  getRuntimeFileByPath,
  RUNTIME_FILES,
} from "../config/runtimeFiles";

function FrozenOutlet() {
  const outlet = useOutlet();
  const [frozenOutlet] = useState(outlet);
  return frozenOutlet;
}

export default function FileLayerStage() {
  const location = useLocation();
  const navigate = useNavigate();

  const activeFile = getRuntimeFileByPath(location.pathname);
  const activeIndex = RUNTIME_FILES.findIndex(
    (file) => file.path === activeFile.path
  );

  const backgroundLayers = RUNTIME_FILES.filter(
    (file) => file.path !== activeFile.path
  );

  const prevFile =
    RUNTIME_FILES[
      (activeIndex - 1 + RUNTIME_FILES.length) % RUNTIME_FILES.length
    ];
  const nextFile = RUNTIME_FILES[(activeIndex + 1) % RUNTIME_FILES.length];

  return (
    <div className="relative flex flex-col [perspective:1200px]">
      {/* Recessed stacked background file layers (clickable to pull forward) */}
      <div
        className="flex flex-col items-center select-none"
        aria-label="Stacked runtime layers"
      >
        {backgroundLayers
          .slice()
          .reverse()
          .map((file, idx) => {
            const isBackmost = idx === 0;
            return (
              <Motion.button
                key={file.id}
                type="button"
                layout
                data-cursor="MOUNT"
                onClick={() => navigate(file.path)}
                whileHover={{ y: -5 }}
                whileTap={{ y: -1 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className={[
                  "group relative flex items-center justify-between text-left border border-b-0 rounded-t-[8px] px-4 sm:px-5 pt-2.5 pb-4 -mb-2.5 cursor-pointer transition-colors os-hatch-45",
                  isBackmost
                    ? "w-[92%] z-0 bg-[#141414] border-[#262b33] hover:border-[#374151] hover:bg-[#171717]"
                    : "w-[96%] z-10 bg-[#171717] border-[#2f3744] hover:border-[#34e3a0]/70 hover:bg-[#1a1a1a]",
                ].join(" ")}
                aria-label={`Mount ${file.fileName} (${file.label})`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="type-label-sm text-[#8a8a8a] group-hover:text-[#34e3a0] transition-colors">
                    {file.layerCode}
                  </span>
                  <span className="type-label-sm text-[#8a8a8a] group-hover:text-[#ededed] truncate transition-colors">
                    {file.fileName}
                  </span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-2 type-label-sm text-[#8a8a8a]/80 group-hover:text-[#34e3a0] transition-colors">
                  <span>STANDBY</span>
                </span>
              </Motion.button>
            );
          })}
      </div>

      {/* Active foreground mounted file sheet */}
      <div className="relative z-20">
        <AnimatePresence mode="wait" initial={false}>
          <Motion.section
            key={activeFile.path}
            initial={{ opacity: 0, y: 24, scale: 0.98, rotateX: 1.5 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: -14, scale: 0.975, rotateX: -1 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative os-surface-panel overflow-hidden"
            aria-label={`${activeFile.label} layer`}
          >
            {/* Active file chrome bar */}
            <header className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-[#374151] bg-[#161616]">
              <div className="flex items-center gap-3 min-w-0">
                <span className="os-badge shrink-0">{activeFile.layerCode}</span>
                <span className="type-label-sm text-[#ededed] truncate">
                  {activeFile.fileName}
                </span>
                <span
                  className="hidden md:inline-block h-3 w-px bg-[#374151]"
                  aria-hidden="true"
                />
                <span className="hidden md:inline type-label-sm text-[#8a8a8a] truncate">
                  {activeFile.summary}
                </span>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <span className="hidden sm:inline-flex items-center gap-1.5 type-label-sm text-[#34e3a0] mr-1">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#34e3a0]"
                    aria-hidden="true"
                  />
                  ACTIVE
                </span>

                <button
                  type="button"
                  data-cursor="STEP"
                  onClick={() => navigate(prevFile.path)}
                  className="inline-flex items-center justify-center min-h-[32px] min-w-[32px] px-2 border border-[#374151] bg-[#121212] text-[#8a8a8a] hover:text-[#ededed] hover:border-[#34e3a0] transition-colors type-label-sm cursor-pointer"
                  aria-label={`Previous layer: ${prevFile.label}`}
                  title={`Previous: ${prevFile.fileName}`}
                >
                  PREV
                </button>
                <button
                  type="button"
                  data-cursor="STEP"
                  onClick={() => navigate(nextFile.path)}
                  className="inline-flex items-center justify-center min-h-[32px] min-w-[32px] px-2 border border-[#374151] bg-[#121212] text-[#8a8a8a] hover:text-[#ededed] hover:border-[#34e3a0] transition-colors type-label-sm cursor-pointer"
                  aria-label={`Next layer: ${nextFile.label}`}
                  title={`Next: ${nextFile.fileName}`}
                >
                  NEXT
                </button>
              </div>
            </header>

            {/* Mounted page content */}
            <div className="p-5 sm:p-7 lg:p-10">
              <FrozenOutlet />
            </div>
          </Motion.section>
        </AnimatePresence>
      </div>
    </div>
  );
}
