export default function TechTag({ children }) {
  return (
    <span className="inline-flex items-center type-label text-text-muted bg-surface-raised border border-border px-2 py-1">
      {children}
    </span>
  );
}
