import ResumeContent from "../components/ResumeContent";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Resume() {
  useDocumentTitle("Résumé — Fauzi Adi Saputra");
  return <ResumeContent />;
}
