import ProjectContent from "../components/ProjectContent";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Project() {
  useDocumentTitle("Work — Fauzi Adi Saputra");
  return <ProjectContent />;
}
