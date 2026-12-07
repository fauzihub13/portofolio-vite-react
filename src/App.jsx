import { motion } from "motion/react";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./App.css";
import NavBar from "./presentation/components/NavBar";
import Stamp from "./presentation/components/Stamp";
import Container from "./presentation/pages/Container";

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: "easeOut" },
  },
};

function App({ children }) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <Container>
      <NavBar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 md:py-16">
        <motion.div
          key={location.pathname}
          initial="initial"
          animate="animate"
          variants={pageVariants}
        >
          {children}
        </motion.div>
      </main>
      <Stamp />
    </Container>
  );
}

export default App;
