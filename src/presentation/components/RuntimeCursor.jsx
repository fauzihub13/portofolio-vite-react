import { useEffect, useState } from "react";
import { motion as Motion, useMotionValue, useSpring } from "motion/react";

function canUseRuntimeCursor() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function RuntimeCursor() {
  const [enabled] = useState(canUseRuntimeCursor);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [hoverLabel, setHoverLabel] = useState("");
  const [isInteractive, setIsInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 30, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 30, mass: 0.45 });

  const glowX = useSpring(mouseX, { stiffness: 180, damping: 28, mass: 0.7 });
  const glowY = useSpring(mouseY, { stiffness: 180, damping: 28, mass: 0.7 });

  useEffect(() => {
    if (!enabled) return undefined;

    function handleMove(event) {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target;
      if (target instanceof Element) {
        const interactive = target.closest(
          "[data-cursor], a, button, [role='button']"
        );
        if (interactive) {
          setIsInteractive(true);
          const customLabel = interactive.getAttribute("data-cursor");
          setHoverLabel(customLabel || "");
        } else {
          setIsInteractive(false);
          setHoverLabel("");
        }
      }
    }

    function handleDown() {
      setPressed(true);
    }

    function handleUp() {
      setPressed(false);
    }

    function handleLeave() {
      setVisible(false);
    }

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("pointerleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("pointerleave", handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const size = isInteractive ? 34 : 22;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none overflow-hidden"
    >
      {/* Soft ambient cursor spotlight */}
      <Motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
        }}
        className="fixed top-0 left-0 w-[260px] h-[260px] rounded-full bg-[radial-gradient(circle,rgba(52,227,160,0.09)_0%,rgba(52,227,160,0.02)_42%,transparent_72%)] transition-opacity duration-200"
      />

      {/* Precision corner-bracket reticle */}
      <Motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: size,
          height: size,
          scale: pressed ? 0.82 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0"
      >
        <span
          className={[
            "absolute top-0 left-0 w-2 h-2 border-t border-l transition-colors",
            isInteractive ? "border-[#34e3a0]" : "border-[#ededed]/55",
          ].join(" ")}
        />
        <span
          className={[
            "absolute top-0 right-0 w-2 h-2 border-t border-r transition-colors",
            isInteractive ? "border-[#34e3a0]" : "border-[#ededed]/55",
          ].join(" ")}
        />
        <span
          className={[
            "absolute bottom-0 left-0 w-2 h-2 border-b border-l transition-colors",
            isInteractive ? "border-[#34e3a0]" : "border-[#ededed]/55",
          ].join(" ")}
        />
        <span
          className={[
            "absolute bottom-0 right-0 w-2 h-2 border-b border-r transition-colors",
            isInteractive ? "border-[#34e3a0]" : "border-[#ededed]/55",
          ].join(" ")}
        />

        {/* Telemetry action chip offset below-right so it never covers button labels */}
        {hoverLabel && (
          <Motion.span
            initial={{ opacity: 0, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute left-full top-full ml-1.5 mt-1 px-1.5 py-0.5 bg-[#121212]/95 border border-[#34e3a0]/75 text-[#34e3a0] font-mono text-[10px] leading-none tracking-[0.1em] uppercase whitespace-nowrap"
          >
            {hoverLabel}
          </Motion.span>
        )}
      </Motion.div>
    </div>
  );
}
