import { useEffect, useRef } from "react";

const GRID_SIZE = 32;
const TOUCH_RADIUS = 118;
const CROSSHAIR_RADIUS = 136;
const POINTER_FOLLOW_EASE = 0.085;
const CELL_RISE_EASE = 0.13;
const CELL_DECAY_PER_FRAME = 0.945;
const RIPPLE_SPEED = 148; // px per second (slow, calm propagation)
const RIPPLE_MAX_RADIUS = 196;
const RIPPLE_BAND_WIDTH = 44;

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export default function InteractiveGridCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (reducedMotionQuery.matches) return undefined;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let lastTime = 0;

    // Raw & damped virtual pointer in viewport coordinates
    const pointer = {
      active: false,
      targetX: 0,
      targetY: 0,
      smoothX: 0,
      smoothY: 0,
      presence: 0, // smoothly fades 0..1 on movement and settles calmly when idle
      lastMoveAt: 0,
    };

    // Touched grid cells keyed by world grid coordinates "col,row"
    const cells = new Map();
    // Active click/tap grid waves in document coordinates
    const ripples = [];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function ensureRunning() {
      if (rafId !== null) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }

    function handlePointerMove(event) {
      const x = event.clientX;
      const y = event.clientY;

      if (!pointer.active) {
        pointer.active = true;
        pointer.smoothX = x;
        pointer.smoothY = y;
      }

      pointer.targetX = x;
      pointer.targetY = y;
      pointer.lastMoveAt = performance.now();
      ensureRunning();
    }

    function handlePointerDown(event) {
      const x = event.clientX;
      const y = event.clientY;
      const scrollY = window.scrollY;

      pointer.active = true;
      pointer.targetX = x;
      pointer.targetY = y;
      pointer.lastMoveAt = performance.now();
      if (pointer.presence < 0.05) {
        pointer.smoothX = x;
        pointer.smoothY = y;
      }

      ripples.push({
        worldX: x,
        worldY: y + scrollY,
        radius: 6,
      });

      if (ripples.length > 5) {
        ripples.shift();
      }

      ensureRunning();
    }

    function handlePointerLeave() {
      pointer.active = false;
      ensureRunning();
    }

    function handleScroll() {
      if (cells.size > 0 || ripples.length > 0 || pointer.presence > 0.005) {
        ensureRunning();
      }
    }

    function tick(now) {
      const rawDt = (now - lastTime) / 1000;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);
      const frameScale = dt * 60;
      lastTime = now;

      const scrollY = window.scrollY;

      // 1. Gently glide smoothed pointer toward cursor
      const followAlpha = 1 - Math.pow(1 - POINTER_FOLLOW_EASE, frameScale);
      pointer.smoothX += (pointer.targetX - pointer.smoothX) * followAlpha;
      pointer.smoothY += (pointer.targetY - pointer.smoothY) * followAlpha;

      const isRecentlyMoved = pointer.active && now - pointer.lastMoveAt < 950;
      const presenceTarget = isRecentlyMoved ? 1 : 0;
      const presenceRate = isRecentlyMoved ? 0.09 : 0.045;
      const presenceAlpha = 1 - Math.pow(1 - presenceRate, frameScale);
      pointer.presence += (presenceTarget - pointer.presence) * presenceAlpha;
      if (!isRecentlyMoved && pointer.presence < 0.002) {
        pointer.presence = 0;
      }

      // 2. Feed smooth proximity touch energy into nearby 32px grid cells
      const riseAlpha = 1 - Math.pow(1 - CELL_RISE_EASE, frameScale);
      const decayFactor = Math.pow(CELL_DECAY_PER_FRAME, frameScale);

      if (pointer.presence > 0.01) {
        const worldPointerX = pointer.smoothX;
        const worldPointerY = pointer.smoothY + scrollY;

        const minCol = Math.floor((worldPointerX - TOUCH_RADIUS) / GRID_SIZE);
        const maxCol = Math.floor((worldPointerX + TOUCH_RADIUS) / GRID_SIZE);
        const minRow = Math.floor((worldPointerY - TOUCH_RADIUS) / GRID_SIZE);
        const maxRow = Math.floor((worldPointerY + TOUCH_RADIUS) / GRID_SIZE);

        for (let col = minCol; col <= maxCol; col += 1) {
          const cellCenterX = col * GRID_SIZE + GRID_SIZE * 0.5;
          const dx = cellCenterX - worldPointerX;

          for (let row = minRow; row <= maxRow; row += 1) {
            const cellCenterY = row * GRID_SIZE + GRID_SIZE * 0.5;
            const dy = cellCenterY - worldPointerY;
            const dist = Math.hypot(dx, dy);

            if (dist < TOUCH_RADIUS) {
              const normalized = 1 - dist / TOUCH_RADIUS;
              const targetEnergy =
                Math.pow(normalized, 2.15) * pointer.presence;

              if (targetEnergy > 0.006) {
                const key = `${col},${row}`;
                let cell = cells.get(key);
                if (!cell) {
                  cell = { col, row, energy: 0, wave: 0 };
                  cells.set(key, cell);
                }
                if (targetEnergy > cell.energy) {
                  cell.energy += (targetEnergy - cell.energy) * riseAlpha;
                }
              }
            }
          }
        }
      }

      // 3. Advance calm grid ripples & feed wave touch into intersected cells
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const ripple = ripples[i];
        ripple.radius += RIPPLE_SPEED * dt;

        const progress = ripple.radius / RIPPLE_MAX_RADIUS;
        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }

        const fade = Math.pow(1 - progress, 1.45);
        const outer = ripple.radius + RIPPLE_BAND_WIDTH;
        const inner = Math.max(0, ripple.radius - RIPPLE_BAND_WIDTH);

        const minCol = Math.floor((ripple.worldX - outer) / GRID_SIZE);
        const maxCol = Math.floor((ripple.worldX + outer) / GRID_SIZE);
        const minRow = Math.floor((ripple.worldY - outer) / GRID_SIZE);
        const maxRow = Math.floor((ripple.worldY + outer) / GRID_SIZE);

        for (let col = minCol; col <= maxCol; col += 1) {
          const cellCenterX = col * GRID_SIZE + GRID_SIZE * 0.5;
          const dx = cellCenterX - ripple.worldX;

          for (let row = minRow; row <= maxRow; row += 1) {
            const cellCenterY = row * GRID_SIZE + GRID_SIZE * 0.5;
            const dy = cellCenterY - ripple.worldY;
            const dist = Math.hypot(dx, dy);

            if (dist >= inner && dist <= outer) {
              const ringProximity =
                1 - Math.abs(dist - ripple.radius) / RIPPLE_BAND_WIDTH;
              const waveEnergy = Math.pow(ringProximity, 1.8) * fade * 0.72;

              if (waveEnergy > 0.01) {
                const key = `${col},${row}`;
                let cell = cells.get(key);
                if (!cell) {
                  cell = { col, row, energy: 0, wave: 0 };
                  cells.set(key, cell);
                }
                if (waveEnergy > cell.wave) {
                  cell.wave += (waveEnergy - cell.wave) * 0.25;
                }
              }
            }
          }
        }
      }

      // 4. Render crisp touched cells & awakened pixel intersection marks
      ctx.clearRect(0, 0, width, height);

      for (const [key, cell] of cells.entries()) {
        cell.energy *= decayFactor;
        cell.wave *= Math.pow(0.92, frameScale);

        const combined = Math.min(1, cell.energy + cell.wave);
        if (combined < 0.004) {
          cells.delete(key);
          continue;
        }

        const screenX = cell.col * GRID_SIZE;
        const screenY = cell.row * GRID_SIZE - scrollY;

        // Cull off-screen cells
        if (
          screenX + GRID_SIZE < 0 ||
          screenX > width ||
          screenY + GRID_SIZE < 0 ||
          screenY > height
        ) {
          continue;
        }

        const eased = easeOutCubic(combined);

        // Soft inset tile impression (gently presses into the 32px cell)
        const inset = 1 + (1 - eased) * 3.5;
        const tileSize = GRID_SIZE - inset * 2;

        if (tileSize > 2) {
          // Subtle electric-blue paper wash
          ctx.fillStyle = `rgba(30, 76, 255, ${(eased * 0.078).toFixed(4)})`;
          ctx.fillRect(screenX + inset, screenY + inset, tileSize, tileSize);

          // Crisp pressed-tile inner border
          ctx.strokeStyle = `rgba(109, 140, 255, ${(eased * 0.34).toFixed(4)})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(
            Math.round(screenX + inset) + 0.5,
            Math.round(screenY + inset) + 0.5,
            Math.max(1, Math.round(tileSize) - 1),
            Math.max(1, Math.round(tileSize) - 1)
          );
        }

        // Awakened outer cell hairline border on strongly touched tiles
        if (eased > 0.18) {
          ctx.strokeStyle = `rgba(30, 76, 255, ${((eased - 0.18) * 0.36).toFixed(4)})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(
            screenX + 0.5,
            screenY + 0.5,
            GRID_SIZE - 1,
            GRID_SIZE - 1
          );
        }
      }

      // 5. Delicate pixel registration crosshairs (+) at grid intersections around pointer
      if (pointer.presence > 0.01) {
        const worldPointerX = pointer.smoothX;
        const worldPointerY = pointer.smoothY + scrollY;

        const minIx = Math.floor((worldPointerX - CROSSHAIR_RADIUS) / GRID_SIZE);
        const maxIx = Math.ceil((worldPointerX + CROSSHAIR_RADIUS) / GRID_SIZE);
        const minIy = Math.floor((worldPointerY - CROSSHAIR_RADIUS) / GRID_SIZE);
        const maxIy = Math.ceil((worldPointerY + CROSSHAIR_RADIUS) / GRID_SIZE);

        for (let ix = minIx; ix <= maxIx; ix += 1) {
          const vx = ix * GRID_SIZE;
          const dx = vx - worldPointerX;

          for (let iy = minIy; iy <= maxIy; iy += 1) {
            const worldVy = iy * GRID_SIZE;
            const dy = worldVy - worldPointerY;
            const dist = Math.hypot(dx, dy);

            if (dist < CROSSHAIR_RADIUS) {
              const proximity = Math.pow(1 - dist / CROSSHAIR_RADIUS, 2);
              const alpha = proximity * pointer.presence * 0.52;

              if (alpha > 0.03) {
                const screenVy = worldVy - scrollY;
                ctx.fillStyle = `rgba(30, 76, 255, ${alpha.toFixed(4)})`;
                // Crisp 5px pixel crosshair centered on grid intersection
                ctx.fillRect(vx - 2, screenVy, 5, 1);
                ctx.fillRect(vx, screenVy - 2, 1, 5);
              }
            }
          }
        }
      }

      // 6. Sleep animation loop cleanly when settled (zero idle CPU)
      const pointerStillMoving =
        pointer.active &&
        (Math.abs(pointer.targetX - pointer.smoothX) > 0.35 ||
          Math.abs(pointer.targetY - pointer.smoothY) > 0.35);

      const shouldContinue =
        pointerStillMoving ||
        pointer.presence > 0.004 ||
        cells.size > 0 ||
        ripples.length > 0;

      if (shouldContinue) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
