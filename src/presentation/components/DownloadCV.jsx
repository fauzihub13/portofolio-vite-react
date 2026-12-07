import { PixelDownloadIcon } from "./PixelIcons";

export default function DownloadCV() {
  const cvUrl = "/cv/CV_Fauzi_Adi_Saputra_Mobile.pdf";

  return (
    <a
      href={cvUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-editorial-primary w-full no-underline"
    >
      <PixelDownloadIcon className="w-4 h-4 shrink-0" />
      <span>Curriculum Vitae</span>
    </a>
  );
}
