import { useEffect, useRef } from "react";

const TOUCH_RADIUS = 200;
const CURSOR_LERP = 0.11;
const SPRING_STIFFNESS = 0.048;
const DAMPING = 0.84;

function createParticles(width, height) {
  const area = width * height;
  const count = Math.max(140, Math.min(420, Math.floor(area / 3400)));
  const particles = [];

  for (let i = 0; i < count; i += 1) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const isAccent = Math.random() < 0.18;

    particles.push({
      homeX: x,
      homeY: y,
      x,
      y,
      vx: 0,
      vy: 0,
      size: 0.75 + Math.random() * 1.15,
      baseAlpha: 0.1 + Math.random() * 0.16,
      energy: 0,
      isAccent,
    });
  }

  return particles;
}

export default function InteractiveNoiseCanvas() {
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

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let particles = createParticles(width, height);
    let ripples = [];
    let rafId = null;

    const pointer = {
      active: false,
      targetX: width * 0.5,
      targetY: height * 0.5,
      smoothX: width * 0.5,
      smoothY: height * 0.5,
      prevSmoothX: width * 0.5,
      prevSmoothY: height * 0.5,
      auraOpacity: 0,
      lastMoveTime: 0,
    };

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
      drawFrame(performance.now());
    }

    function startLoop() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function drawFrame(now) {
      ctx.clearRect(0, 0, width, height);

      // Smooth cursor interpolation
      pointer.prevSmoothX = pointer.smoothX;
      pointer.prevSmoothY = pointer.smoothY;
      pointer.smoothX += (pointer.targetX - pointer.smoothX) * CURSOR_LERP;
      pointer.smoothY += (pointer.targetY - pointer.smoothY) * CURSOR_LERP;

      const cursorVx = pointer.smoothX - pointer.prevSmoothX;
      const cursorVy = pointer.smoothY - pointer.prevSmoothY;
      const cursorSpeed = Math.hypot(cursorVx, cursorVy);

      const recentlyMoved = now - pointer.lastMoveTime < 1400;
      const targetAura = pointer.active && recentlyMoved ? 1 : 0;
      pointer.auraOpacity +=
        (targetAura - pointer.auraOpacity) * (targetAura ? 0.1 : 0.05);

      // Soft radial illumination on the noise canvas under the touched area
      if (pointer.auraOpacity > 0.008) {
        const dynamicRadius = 240 + Math.min(90, cursorSpeed * 4.5);
        const aura = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          dynamicRadius
        );
        aura.addColorStop(
          0,
          `rgba(246, 92, 79, ${(0.075 * pointer.auraOpacity).toFixed(4)})`
        );
        aura.addColorStop(
          0.38,
          `rgba(246, 246, 246, ${(0.055 * pointer.auraOpacity).toFixed(4)})`
        );
        aura.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = aura;
        ctx.fillRect(
          pointer.smoothX - dynamicRadius,
          pointer.smoothY - dynamicRadius,
          dynamicRadius * 2,
          dynamicRadius * 2
        );
      }

      // Expanding tactile touch ripples (from pointerdown or fast sweeps)
      if (ripples.length > 0) {
        const nextRipples = [];
        for (let i = 0; i < ripples.length; i += 1) {
          const r = ripples[i];
          r.radius += r.speed;
          r.alpha *= 0.94;
          if (r.alpha > 0.01 && r.radius < r.maxRadius) {
            ctx.beginPath();
            ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(246, 246, 246, ${r.alpha.toFixed(4)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
            nextRipples.push(r);
          }
        }
        ripples = nextRipples;
      }

      // Update & draw touched noise grain speckles
      let hasMotion =
        pointer.auraOpacity > 0.01 ||
        ripples.length > 0 ||
        Math.abs(pointer.targetX - pointer.smoothX) > 0.25 ||
        Math.abs(pointer.targetY - pointer.smoothY) > 0.25;

      const touchRadiusSq = TOUCH_RADIUS * TOUCH_RADIUS;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (pointer.auraOpacity > 0.02) {
          const dx = p.x - pointer.smoothX;
          const dy = p.y - pointer.smoothY;
          const distSq = dx * dx + dy * dy;

          if (distSq < touchRadiusSq && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / TOUCH_RADIUS;
            const eased = falloff * falloff;

            // Gentle radial displacement + directional wake along cursor path
            const push = eased * (1.35 + Math.min(2.2, cursorSpeed * 0.14));
            p.vx += (dx / dist) * push + cursorVx * eased * 0.09;
            p.vy += (dy / dist) * push + cursorVy * eased * 0.09;

            const targetEnergy = eased * pointer.auraOpacity;
            if (targetEnergy > p.energy) {
              p.energy += (targetEnergy - p.energy) * 0.3;
            }
          }
        }

        // Apply subtle ripple wave push
        for (let j = 0; j < ripples.length; j += 1) {
          const r = ripples[j];
          const rdx = p.x - r.x;
          const rdy = p.y - r.y;
          const rDist = Math.hypot(rdx, rdy);
          const band = Math.abs(rDist - r.radius);
          if (band < 28 && rDist > 0.01) {
            const wave = (1 - band / 28) * r.alpha * 3.2;
            p.vx += (rdx / rDist) * wave;
            p.vy += (rdy / rDist) * wave;
            p.energy = Math.min(1, p.energy + wave * 0.35);
          }
        }

        // Smooth spring back to home position
        p.vx = (p.vx + (p.homeX - p.x) * SPRING_STIFFNESS) * DAMPING;
        p.vy = (p.vy + (p.homeY - p.y) * SPRING_STIFFNESS) * DAMPING;
        p.x += p.vx;
        p.y += p.vy;
        p.energy *= 0.93;

        if (
          Math.abs(p.vx) > 0.03 ||
          Math.abs(p.vy) > 0.03 ||
          Math.abs(p.homeX - p.x) > 0.15 ||
          Math.abs(p.homeY - p.y) > 0.15 ||
          p.energy > 0.01
        ) {
          hasMotion = true;
        }

        const alpha = Math.min(0.82, p.baseAlpha + p.energy * 0.56);
        const radius = p.size + p.energy * 0.85;

        if (p.isAccent && p.energy > 0.08) {
          ctx.fillStyle = `rgba(246, 92, 79, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(246, 246, 246, ${alpha.toFixed(3)})`;
        }

        ctx.fillRect(p.x - radius * 0.5, p.y - radius * 0.5, radius, radius);
      }

      return hasMotion;
    }

    function tick(now) {
      const keepGoing = drawFrame(now);
      if (keepGoing) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function handlePointerMove(event) {
      if (event.pointerType === "touch") return;
      if (!pointer.active) {
        pointer.smoothX = event.clientX;
        pointer.smoothY = event.clientY;
        pointer.prevSmoothX = event.clientX;
        pointer.prevSmoothY = event.clientY;
      }
      pointer.active = true;
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      pointer.lastMoveTime = performance.now();
      startLoop();
    }

    function handlePointerDown(event) {
      if (event.pointerType === "touch") return;
      pointer.active = true;
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      pointer.lastMoveTime = performance.now();
      if (ripples.length < 4) {
        ripples.push({
          x: event.clientX,
          y: event.clientY,
          radius: 10,
          maxRadius: 210,
          speed: 5.5,
          alpha: 0.22,
        });
      }
      startLoop();
    }

    function handlePointerLeave() {
      pointer.active = false;
      startLoop();
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave
      );
      window.removeEventListener("blur", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="interactive-noise-canvas"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}
