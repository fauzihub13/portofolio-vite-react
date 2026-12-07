export default function SectionHeading({ kicker, id, children, className = "" }) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {kicker ? <p className="type-label text-text-muted">{kicker}</p> : null}
      <h2 id={id} className="type-section-title">
        {children}
      </h2>
    </div>
  );
}
