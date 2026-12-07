import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import SiteLayout from "./presentation/pages/SiteLayout";
import Home from "./presentation/pages/Home";
import Project from "./presentation/pages/Project";
import ProjectDetail from "./presentation/pages/ProjectDetail";
import Resume from "./presentation/pages/Resume";
import NotFound from "./presentation/pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <SiteLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "project", element: <Project /> },
      { path: "project/:slug", element: <ProjectDetail /> },
      { path: "resume", element: <Resume /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
