import { PixelCornerMark, PixelPinIcon } from "./PixelIcons";

export default function ProfileCard() {
  const imageSize = 128;

  return (
    <div className="relative mb-1.5 mr-1.5">
      {/* Subtle stacked back-layer sheet behind profile card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-[6px] border border-neutral bg-surface z-0"
      />

      <div className="relative z-10 bg-sheet border border-secondary rounded-[6px] overflow-hidden">
        {/* Technical Dossier Header */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-neutral bg-surface">
          <span className="caption-pixel text-[10px] text-primary">
            ID // 001
          </span>
          <span className="caption-mono text-[10px] text-ink-muted">
            PORTRAIT
          </span>
        </div>

        {/* Portrait on subtle pixel sub-grid */}
        <div className="pixel-subgrid relative flex justify-center py-6 px-4 border-b border-neutral">
          <div className="relative p-1.5 bg-sheet border border-secondary">
            {/* Pixel corner registration ticks */}
            <PixelCornerMark className="w-2 h-2 text-primary absolute -top-1 -left-1" />
            <PixelCornerMark className="w-2 h-2 text-primary absolute -top-1 -right-1" />
            <PixelCornerMark className="w-2 h-2 text-primary absolute -bottom-1 -left-1" />
            <PixelCornerMark className="w-2 h-2 text-primary absolute -bottom-1 -right-1" />

            <img
              src="/images/profile.JPG"
              loading="eager"
              className="block object-cover w-32 h-32"
              height={imageSize}
              width={imageSize}
              alt="Fauzi Adi Saputra"
            />
          </div>
        </div>

        {/* Identity details */}
        <div className="p-4 sm:p-5 text-center">
          <h2 className="font-sans text-lg font-bold tracking-tight text-secondary leading-snug">
            Fauzi Adi Saputra
          </h2>
          <p className="font-serif text-sm text-ink-muted mt-1.5 leading-relaxed">
            Certified Mobile Apps Developer | Flutter Enthusiast
          </p>

          <div className="my-3.5 h-px bg-neutral" />

          <p className="inline-flex items-center justify-center gap-1.5 caption-mono text-xs text-ink-muted">
            <PixelPinIcon className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>Bogor, West Java</span>
          </p>
        </div>
      </div>
    </div>
  );
}
