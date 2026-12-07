import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import HomeContent from "./presentation/components/HomeContent";
import ProjectContent from "./presentation/components/ProjectContent";
import ProjectDetailContent from "./presentation/components/ProjectDetailContent";
import ResumeContent from "./presentation/components/ResumeContent";
import NotFound from "./presentation/pages/NotFound";
import SiteLayout from "./presentation/pages/SiteLayout";
import "./App.css";
import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <SiteLayout />,
    children: [
      { index: true, element: <HomeContent /> },
      { path: "project", element: <ProjectContent /> },
      { path: "project/:slug", element: <ProjectDetailContent /> },
      { path: "resume", element: <ResumeContent /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
