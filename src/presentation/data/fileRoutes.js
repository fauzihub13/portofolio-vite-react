export const FILE_ROUTES = [
  {
    path: "/",
    id: "01",
    code: "01_OVERVIEW.DOC",
    label: "Overview",
    iconKey: "home",
  },
  {
    path: "/resume",
    id: "02",
    code: "02_RESUME.LOG",
    label: "Resume",
    iconKey: "resume",
  },
  {
    path: "/project",
    id: "03",
    code: "03_PROJECTS.DIR",
    label: "Projects",
    iconKey: "project",
  },
];

export function getRouteMeta(pathname) {
  const index = FILE_ROUTES.findIndex((route) => route.path === pathname);
  const safeIndex = index === -1 ? 0 : index;
  return {
    activeIndex: safeIndex,
    activeRoute: FILE_ROUTES[safeIndex],
    inactiveRoutes: FILE_ROUTES.filter((_, idx) => idx !== safeIndex),
  };
}
