import { useRef } from "react";

export default function InteractiveCard({
  as = "article",
  className = "",
  tiltStrength = 2.4,
  children,
  ...props
}) {
  const cardRef = useRef(null);

  function handlePointerMove(event) {
    const el = cardRef.current;
    if (!el || event.pointerType === "touch") return;

    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = Math.max(0, Math.min(1, x / rect.width));
    const py = Math.max(0, Math.min(1, y / rect.height));

    const rx = (0.5 - py) * tiltStrength * 2;
    const ry = (px - 0.5) * tiltStrength * 2;

    el.style.setProperty("--mx", `${x.toFixed(1)}px`);
    el.style.setProperty("--my", `${y.toFixed(1)}px`);
    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
  }

  function handlePointerLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
  }

  const Tag = as;

  return (
    <Tag
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group ops-card-interactive ${className}`.trim()}
      {...props}
    >
      <span aria-hidden="true" className="ops-card-spotlight" />
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </Tag>
  );
}
