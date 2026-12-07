export default function DownloadCV({ variant = "primary", className = "" }) {
  const cvUrl = "/cv/CV_Fauzi_Adi_Saputra_Mobile.pdf";

  const variantClass =
    variant === "secondary"
      ? "btn-ops-secondary"
      : variant === "tertiary"
      ? "btn-ops-tertiary"
      : "btn-ops-primary";

  return (
    <a
      href={cvUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${variantClass} ${className}`.trim()}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        aria-hidden="true"
      >
        <path d="M12 3v12" />
        <path d="m7 11 5 5 5-5" />
        <path d="M5 20h14" />
      </svg>
      <span>Curriculum Vitae</span>
    </a>
  );
}
