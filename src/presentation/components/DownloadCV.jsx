export default function DownloadCV() {
  const cvUrl = "/cv/CV_Fauzi_Adi_Saputra_Mobile.pdf";

  return (
    <a
      href={cvUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="PDF"
      className="os-btn-primary w-full justify-between"
    >
      <span>Curriculum Vitae</span>
      <span className="type-label-sm opacity-75">PDF</span>
    </a>
  );
}
