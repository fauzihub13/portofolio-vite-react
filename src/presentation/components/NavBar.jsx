import { FILE_ROUTES } from "../data/fileRoutes";
import NavBarItem from "./NavBarItem";

export default function NavBar() {
  return (
    <nav
      aria-label="Portfolio document layers"
      className="relative z-30 grid grid-cols-3 sm:flex sm:items-end gap-1.5 sm:gap-2"
    >
      {FILE_ROUTES.map((route) => (
        <NavBarItem key={route.path} route={route} />
      ))}
    </nav>
  );
}
