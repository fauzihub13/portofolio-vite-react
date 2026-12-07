/*
  Section heading: optional mono kicker above an H2 (design guide section 03).
  H2 keeps document hierarchy; the kicker is decorative text, not a heading.
*/
export default function SectionHeading({
  id,
  kicker,
  title,
  className = "",
}) {
  return (
    <header className={className}>
      {kicker && (
        <p className="type-label m-0 uppercase tracking-[0.08em] text-accent">
          {kicker}
        </p>
      )}
      <h2 id={id} className="type-section-title mt-2 mb-0">
        {title}
      </h2>
    </header>
  );
}
