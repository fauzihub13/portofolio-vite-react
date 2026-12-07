import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import SiteFooter from "../components/layout/SiteFooter";
import SiteHeader from "../components/layout/SiteHeader";

/**
 * Scrolls to top on route change, or to the hash target for links like
 * `/#contact`. Runs after paint so the target exists.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname, hash]);

  return null;
}

export default function SiteLayout() {
  return (
    <>
      <a href="#main" className="skip-link type-nav">
        Skip to content
      </a>
      <ScrollManager />
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}
