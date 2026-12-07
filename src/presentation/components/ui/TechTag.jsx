/*
  Non-interactive tech tag (design guide section 06):
  mono 12–13px label, text-muted on a surface-raised fill.
*/
export default function TechTag({ label }) {
  return (
    <span className="type-label inline-flex items-center gap-1.5 rounded-[var(--radius-control)] bg-surface-raised px-2 py-1 text-text-muted">
      {label}
    </span>
  );
}
