import { useEffect, useRef } from "react";

const GLYPHS = [" ", ".", ":", "-", "=", "+", "*", "#", "0", "8", "S", "X"];

export default function RuntimeAsciiCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cellSize = 26;
    let cols = 0;
    let rows = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      tx: -9999,
      ty: -9999,
      active: false,
    };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      cellSize = width < 640 ? 30 : 26;
      cols = Math.ceil(width / cellSize) + 1;
      rows = Math.ceil(height / cellSize) + 1;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function handlePointerMove(event) {
      pointer.tx = event.clientX;
      pointer.ty = event.clientY;
      if (!pointer.active) {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
      }
    }

    function handlePointerLeave() {
      pointer.active = false;
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);

    let rafId = 0;
    let startTime = performance.now();

    function drawFrame(now) {
      if (document.hidden) {
        rafId = requestAnimationFrame(drawFrame);
        return;
      }

      const t = (now - startTime) * 0.001;

      // Smooth cursor interpolation
      if (pointer.active) {
        pointer.x += (pointer.tx - pointer.x) * 0.14;
        pointer.y += (pointer.ty - pointer.y) * 0.14;
      } else {
        pointer.x += (-9999 - pointer.x) * 0.05;
        pointer.y += (-9999 - pointer.y) * 0.05;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.font = '11px "Geist Mono", ui-monospace, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const radius = width < 640 ? 150 : 230;
      const radiusSq = radius * radius;

      for (let r = 0; r < rows; r++) {
        const y = r * cellSize + cellSize * 0.5;
        for (let c = 0; c < cols; c++) {
          const x = c * cellSize + cellSize * 0.5;

          // Subtle organic runtime wave across the canvas
          const wave =
            Math.sin(c * 0.24 + t * 0.85) *
            Math.cos(r * 0.21 - t * 0.65) *
            0.5 +
            0.5;

          // Edge & lower density emphasis (echoes openscale.so hero ASCII texture)
          const edgeBias = Math.max(
            0.18,
            (y / height - 0.25) * 0.9 +
              Math.abs(x / width - 0.5) * 0.7
          );

          let proximity = 0;
          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < radiusSq) {
              const dist = Math.sqrt(distSq);
              proximity = 1 - dist / radius;
              proximity = proximity * proximity;
            }
          }

          const energy = wave * 0.52 * edgeBias + proximity * 0.98;
          if (energy < 0.11) continue;

          const glyphIndex = Math.min(
            GLYPHS.length - 1,
            Math.max(1, Math.floor(energy * (GLYPHS.length - 1)))
          );
          const ch = GLYPHS[glyphIndex];
          if (ch === " ") continue;

          if (proximity > 0.1) {
            // Cursor-reactive mint illumination with crisp luminance falloff
            const alpha = Math.min(0.68, 0.18 + proximity * 0.54);
            ctx.fillStyle = `rgba(52, 227, 160, ${alpha.toFixed(3)})`;
          } else {
            const alpha = Math.min(0.16, energy * 0.22);
            ctx.fillStyle = `rgba(237, 237, 237, ${alpha.toFixed(3)})`;
          }

          ctx.fillText(ch, x, y);
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    drawFrame(startTime);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-90"
    />
  );
}
