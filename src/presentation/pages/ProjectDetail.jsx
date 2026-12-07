import { useEffect } from "react";
import { useParams } from "react-router-dom";
import ProjectDetailContent from "../components/ProjectDetailContent";
import { getProject } from "../../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.name} — Fauzi Adi Saputra`;
    }
  }, [project]);

  return <ProjectDetailContent />;
}
