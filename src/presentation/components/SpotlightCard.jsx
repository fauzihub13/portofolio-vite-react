import { useRef } from "react";

export default function SpotlightCard({
  as: Component = "div",
  className = "",
  children,
  ...props
}) {
  const ref = useRef(null);

  function handlePointerMove(event) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }

  return (
    <Component
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`os-spotlight-card ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
