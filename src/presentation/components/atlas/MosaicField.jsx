import { useEffect, useRef } from "react";

/**
 * Raster mosaic field (§01, §08, §09).
 *
 * Two original patterns built from diagonal streaks and arcs of coloured cells
 * over a white ground, using only #F4C521, #DC5029, #3151CC and #161C35.
 * The pattern is drawn once per size on a canvas; no continuous animation, so
 * it is inherently reduced-motion safe.
 */
const PALETTE = ["#F4C521", "#DC5029", "#3151CC", "#161C35"];

/** Deterministic hash so a given (col,row,pattern) always yields the same cell. */
function noise(col, row, seed) {
  const n = Math.sin(col * 127.1 + row * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function paintDiagonal(ctx, cols, rows, cell) {
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const v = noise(col, row, 1);
      const band = (col + row) % 11;
      const idx = (col * 7 + row * 3) % PALETTE.length;
      if (band < 3 && v > 0.34) {
        ctx.fillStyle = PALETTE[idx];
        ctx.fillRect(col * cell, row * cell, cell, cell);
      }
    }
  }
  // A narrow white diagonal so the field reads even at a glance.
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  ctx.translate(cols * cell * 0.5, rows * cell * 0.5);
  ctx.rotate(-Math.PI / 5);
  ctx.fillStyle = "#fff";
  const w = Math.max(cell * 1.6, cols * cell * 0.12);
  ctx.fillRect(-w / 2, -rows * cell, w, rows * cell * 2);
  ctx.restore();
}

function paintArc(ctx, cols, rows, cell) {
  const cx = cols * cell * 0.5;
  const cy = rows * cell * 0.86;
  const maxR = Math.hypot(cols * cell, rows * cell * 0.9);
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const dx = col * cell - cx;
      const dy = row * cell - cy;
      const r = Math.hypot(dx, dy);
      const ring = Math.floor(r / (cell * 3.2));
      const v = noise(col, row, 2);
      if (r < maxR && ring % 2 === 0 && v > 0.3) {
        ctx.fillStyle = PALETTE[(ring + col) % PALETTE.length];
        ctx.fillRect(col * cell, row * cell, cell, cell);
      }
    }
  }
}

export default function MosaicField({ pattern = 0, className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const cols = Math.max(24, Math.round(rect.width / 13));
      const rows = Math.max(10, Math.round(rect.height / 13));
      const cell = 13;

      canvas.width = Math.round(cols * cell * dpr);
      canvas.height = Math.round(rows * cell * dpr);
      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cols * cell, rows * cell);

      if (pattern === 1) paintArc(ctx, cols, rows, cell);
      else paintDiagonal(ctx, cols, rows, cell);
    };

    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [pattern]);

  return (
    <div className={`mosaic-field ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
