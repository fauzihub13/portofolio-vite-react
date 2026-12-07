/**
 * Media frame. Keeps a stable aspect box even when the image fails to load,
 * so layout never collapses. Uses intrinsic width/height when provided.
 *
 * `tone="light"` puts a light paper field behind the image, which is required
 * for project screenshots that carry dark artwork on a transparent background.
 *
 * @param {{
 *   src: string,
 *   alt: string,
 *   width?: number,
 *   height?: number,
 *   ratio?: string,
 *   fit?: "cover" | "contain",
 *   tone?: "dark" | "light",
 *   caption?: string,
 *   priority?: boolean,
 *   className?: string,
 *   onError?: () => void,
 * }} props
 */
export default function MediaFrame({
  src,
  alt,
  width,
  height,
  ratio = "4 / 3",
  fit = "cover",
  tone = "dark",
  caption,
  priority = false,
  className = "",
  onError,
}) {
  const fitClass = fit === "contain" ? "object-contain p-4 sm:p-6" : "object-cover";
  const toneClass = tone === "light" ? "bg-[#F1EEE4]" : "bg-media";

  return (
    <figure className={`m-0 flex flex-col gap-2 ${className}`}>
      <div
        className={`w-full overflow-hidden rounded-[var(--radius-media)] border border-border ${toneClass}`}
        style={{ aspectRatio: ratio }}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onError={onError}
          className={`h-full w-full ${fitClass}`}
        />
      </div>
      {caption ? (
        <figcaption className="type-data text-text-muted">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
