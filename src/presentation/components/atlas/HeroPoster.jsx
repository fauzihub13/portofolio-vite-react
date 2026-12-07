import { useState } from "react";
import { Link } from "react-router-dom";
import { getProject } from "../../../data/projects";
import MediaFrame from "../ui/MediaFrame";

const LITENET = getProject("litenet");

/**
 * Hero poster + Build Inspection disclosure (design §08 hero, §09 interaction).
 *
 * Left: hero copy and CTAs (handled by HomeContent). This component renders the
 * 4:3 poster of the LiteNet app with an "Inspect the build" disclosure directly
 * below it. Uses native <details>/<summary> so it works before JS is ready and
 * opens instantly under reduced motion. The panel animates with opacity and a
 * small translate only — the height is never animated, so the button stays put.
 */
export default function HeroPoster() {
  const [imageFailed, setImageFailed] = useState(false);
  const [inspectOpen, setInspectOpen] = useState(false);

  return (
    <div className="w-full">
      {imageFailed || !LITENET?.evidence?.[0] ? (
        <div
          className="flex w-full flex-col justify-end gap-2 rounded-[var(--radius-media)] border border-border bg-media p-6"
          style={{ aspectRatio: "4 / 3" }}
        >
          <p className="type-label m-0 text-accent">LiteNet</p>
          <p className="type-body m-0 max-w-[42ch] text-text-muted">
            Satellite internet quota, device status, and transactions in one
            Flutter app.
          </p>
        </div>
      ) : (
        <MediaFrame
          src={LITENET.evidence[0].src}
          alt={LITENET.evidence[0].alt}
          width={LITENET.evidence[0].width}
          height={LITENET.evidence[0].height}
          ratio="4 / 3"
          fit="contain"
          tone="light"
          caption={LITENET.evidence[0].caption}
          priority
          onError={() => setImageFailed(true)}
        />
      )}

      <details
        className="build-inspection group mt-4"
        onToggle={(event) => setInspectOpen(event.currentTarget.open)}
      >
        <summary
          className="type-nav inline-flex min-h-12 w-full cursor-pointer list-none items-center justify-between gap-3 rounded-[var(--radius-control)] border border-[var(--color-control-outline)] bg-surface px-5 text-text hover:bg-surface-raised [&::-webkit-details-marker]:hidden"
          aria-expanded={inspectOpen}
          aria-controls="build-inspection-panel"
        >
          Inspect the build
          <span aria-hidden="true" className="type-data text-accent">
            +
          </span>
        </summary>

        <div
          id="build-inspection-panel"
          className="inspect-panel mt-3 rounded-[var(--radius-panel)] border border-border bg-surface p-4 sm:p-6"
        >
          <dl className="m-0 grid gap-5 min-[420px]:grid-cols-2">
            <Detail label="Project" value="LiteNet" />
            <Detail label="Client stack" value="REST · Dio" />
            <Detail label="State" value="Riverpod + Clean Architecture" />
            <Detail label="Screens" value="Quota · Devices · Transactions" />
          </dl>
          <div className="mt-5 flex flex-col gap-2 border-t border-border pt-4">
            <p className="type-label m-0 text-text-muted">What it covers</p>
            <p className="type-body-small m-0 text-text-muted">
              Quota top-up, OTP registration, device monitoring with charts, and
              secure payment flows — wired to a Laravel backend over REST.
            </p>
            <Link
              to="/project/litenet"
              className="type-nav mt-1 inline-flex min-h-11 w-fit items-center text-accent underline underline-offset-[3px]"
            >
              Read the LiteNet case study
            </Link>
          </div>
        </div>
      </details>
    </div>
  );
}

/** @param {{ label: string, value: string }} props */
function Detail({ label, value }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="type-label m-0 text-text-muted">{label}</dt>
      <dd className="type-data m-0 text-text">{value}</dd>
    </div>
  );
}
