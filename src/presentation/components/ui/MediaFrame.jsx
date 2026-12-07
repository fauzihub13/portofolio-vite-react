import { useState } from "react";

/**
 * Bordered media box that keeps its aspect ratio even when the image fails.
 * Screenshots in this repo are dark artwork on a transparent background, so on
 * failure we show a labelled fallback instead of a broken image.
 */
export default function MediaFrame({
  src,
  alt,
  width,
  height,
  caption,
  className = "",
  tone = "media",
}) {
  const [failed, setFailed] = useState(false);
  const ratio = width && height ? `${width} / ${height}` : "16 / 9";

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`media-frame media-frame--${
          tone === "cover" ? "cover" : "contain"
        }`}
        style={{ aspectRatio: ratio }}
      >
        {failed || !src ? (
          <div
            role="img"
            aria-label={alt}
            className="flex h-full w-full items-center justify-center type-label text-text-muted"
          >
            {alt}
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      {caption ? (
        <figcaption className="mt-2 type-label text-text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
