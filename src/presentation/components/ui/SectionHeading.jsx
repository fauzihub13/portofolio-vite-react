/**
 * Section heading: mono kicker + H2. Heading level is configurable so the
 * document keeps exactly one H1 per route.
 *
 * @param {{
 *   kicker?: string,
 *   title: string,
 *   as?: "h2" | "h3",
 *   id?: string,
 *   className?: string,
 * }} props
 */
export default function SectionHeading({
  kicker,
  title,
  as = "h2",
  id,
  className = "",
}) {
  const Tag = as;
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {kicker ? <p className="type-label m-0 text-accent">{kicker}</p> : null}
      <Tag id={id} className="type-section-title m-0 text-text">
        {title}
      </Tag>
    </div>
  );
}
