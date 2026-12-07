import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import SiteFooter from "../components/layout/SiteFooter";
import SiteHeader from "../components/layout/SiteHeader";

/*
  Reset scroll on route change; honour in-page hash targets by scrolling the
  element into view. Keeps deep links and the header's /#contact target working.
*/
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

/*
  Site shell: skip link, sticky header, main landmark, footer.
  Route content renders through <Outlet />. A short fade-in respects the
  motion budget (section 11); reduced motion collapses it via CSS tokens.
*/
export default function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollManager />
      <a
        href="#main"
        className="type-nav sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-30 focus:inline-flex focus:min-h-11 focus:items-center focus:bg-accent focus:px-4 focus:text-on-accent focus:no-underline"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main" className="flex-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <Outlet />
        </motion.div>
      </main>

      <SiteFooter />
    </div>
  );
}
