/**
 * Non-interactive stack label. Mono, muted, surface-raised.
 * @param {{ label: string }} props
 */
export default function TechTag({ label }) {
  return (
    <span className="type-data inline-flex min-h-7 items-center rounded-[var(--radius-control)] border border-border bg-surface-raised px-2 text-text-muted">
      {label}
    </span>
  );
}
