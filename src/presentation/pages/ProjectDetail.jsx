import ProjectDetailContent from "../components/ProjectDetailContent";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { getProject } from "../../data/projects";
import { useParams } from "react-router-dom";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  useDocumentTitle(
    project ? `${project.name} — Fauzi Adi Saputra` : "Work — Fauzi Adi Saputra"
  );
  return <ProjectDetailContent />;
}
