import { useEffect, useRef } from "react";
import lottie from "lottie-web/build/player/lottie_light";

export default function LottiePlayer({
  animationData,
  loop = true,
  autoplay = true,
  speed = 1,
  className = "",
  ariaLabel = "Animated illustration",
}) {
  const containerRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !animationData) return undefined;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animation = lottie.loadAnimation({
      container,
      renderer: "svg",
      loop,
      autoplay: prefersReducedMotion ? false : autoplay,
      animationData,
      rendererSettings: {
        preserveAspectRatio: "xMidYMid meet",
        progressiveLoad: true,
      },
    });

    animation.setSpeed(speed);
    if (prefersReducedMotion) {
      animation.goToAndStop(0, true);
    }

    animRef.current = animation;

    return () => {
      animation.destroy();
      animRef.current = null;
    };
  }, [animationData, loop, autoplay, speed]);

  return (
    <div
      ref={containerRef}
      className={className}
      role="img"
      aria-label={ariaLabel}
    />
  );
}
