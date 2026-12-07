/*
  Media frame (design guide section 06): fixed aspect, 1px border, optional
  caption below with an 8px gap. Keeps its box when the image fails so layout
  stays stable (section 07).
*/
export default function MediaFrame({
  media,
  ratio = "4 / 3",
  className = "",
}) {
  if (!media) return null;

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className="w-full overflow-hidden rounded-[var(--radius-media)] border border-border bg-media"
        style={{ aspectRatio: ratio }}
      >
        <img
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </div>
      {media.caption && (
        <figcaption className="type-label mt-2 text-text-muted">
          {media.caption}
        </figcaption>
      )}
    </figure>
  );
}
