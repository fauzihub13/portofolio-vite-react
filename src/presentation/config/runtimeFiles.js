export const RUNTIME_FILES = [
  {
    id: "overview",
    layerCode: "01",
    fileName: "overview.mdx",
    label: "Overview",
    path: "/",
    summary: "Profile & Core Skills",
  },
  {
    id: "resume",
    layerCode: "02",
    fileName: "resume.log",
    label: "Resume",
    path: "/resume",
    summary: "Education & Experience",
  },
  {
    id: "project",
    layerCode: "03",
    fileName: "projects.manifest",
    label: "Projects",
    path: "/project",
    summary: "Mobile & Software Builds",
  },
];

export function getRuntimeFileByPath(pathname) {
  return (
    RUNTIME_FILES.find((file) => file.path === pathname) || RUNTIME_FILES[0]
  );
}
