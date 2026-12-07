import { MotionConfig } from "motion/react";
import FileLayerStage from "./presentation/components/FileLayerStage";
import NavBar from "./presentation/components/NavBar";
import Sidebar from "./presentation/components/Sidebar";
import Container from "./presentation/pages/Container";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#121212] text-[#ededed] relative os-ambient-stage flex flex-col">
        <NavBar />
        <main className="flex-1 w-full">
          <Container>
            <Sidebar />
            <div className="flex-1 min-w-0">
              <FileLayerStage />
            </div>
          </Container>
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
