import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  PixelArrowLeftIcon,
  PixelArrowRightIcon,
  PixelCloseIcon,
  PixelGridIcon,
  PixelLayersIcon,
} from "./PixelIcons";
import ProjectCard from "./ProjectCard";
import TechIcon from "./TechIcon";

const PROJECTS = [
  {
    thumbnail: "LiteNet.png",
    category: "Mobile Development",
    title: "LiteNet",
    slug: "litenet",
    description:
      "LiteNet Mobile Application is a cross-platform solution developed with Flutter to automate satellite internet quota management. The project applies Clean Architecture principles to ensure scalability, maintainability, and modularity, while Riverpod provides efficient and reactive state management. Network communication is optimized through Dio, enabling reliable REST API integration. The app delivers a seamless experience with responsive and user-friendly interfaces, designed to simplify complex tasks such as quota top-ups, promo code usage, and secure payment flows. \n Beyond its technical foundation, LiteNet emphasizes practicality and innovation by offering features like OTP-based account registration, device monitoring with visual charts, and transaction history tracking. The design prioritizes clarity and usability, ensuring that users can manage satellite internet services effortlessly. Completed within a short timeframe, LiteNet demonstrates both technical execution and user-centered design, making it a strong showcase of modern mobile development.",
    icons: [
      { path: "flutter.svg", label: "Flutter" },
      { path: "riverpod.svg", label: "Riverpod" },
      { path: "laravel.svg", label: "Laravel" },
    ],
  },
  {
    thumbnail: "DermaScan.png",
    category: "Mobile Development",
    title: "DermaScan",
    slug: "dermascan",
    description:
      "DermaScan is a sophisticated mobile application built with Flutter, adhering to Clean Architecture, the MVVM pattern, and BLoC with Freezed for robust and maintainable code. At its core, DermaScan integrates a Convolutional Neural Network (CNN) model, implemented using TFLite Flutter, to provide accurate skin disease classification based on user-uploaded images.\n The application communicates with a backend infrastructure via REST APIs using the Dio library to fetch detailed information about identified skin conditions. To ensure user privacy, scan results are securely stored locally using Flutter Secure Storage. Key features include the ability to upload images via the device camera or gallery, perform rapid disease classification, and prioritize the presentation of results. The entire end-to-end development process, from initial model development to full application integration, was completed efficiently within a period of 1.5 months.",
    icons: [
      { path: "flutter.svg", label: "Flutter" },
      { path: "bloc.svg", label: "BLoC" },
      { path: "python.svg", label: "Python" },
      { path: "tensorflow.svg", label: "Tensorflow" },
      { path: "laravel.svg", label: "Laravel" },
    ],
  },
  {
    thumbnail: "LumbungData.png",
    category: "Mobile Development",
    title: "Lumbung Data",
    slug: "lumbung-data",
    description:
      "Lumbung Data is an Android mobile application meticulously developed using Flutter to streamline the process of digital letter submissions for village devices and residents. The application offers a user-friendly interface for creating and submitting various types of official letters, such as statements and requests, digitally. A key feature is the real-time status tracking, allowing users to monitor the progress of their submissions through different stages, including processing, completion, or rejection.\n Employing the GetX state management library, Lumbung Data ensures efficient and responsive application flow, providing a seamless user experience. The application seamlessly integrates with a REST API to handle all data interactions between the mobile app and the server infrastructure. This end-to-end project, encompassing everything from design implementation to the final build, was successfully completed within a focused timeframe of 1.5 months, demonstrating rapid and effective development capabilities.",
    icons: [
      { path: "flutter.svg", label: "Flutter" },
      { path: "getx.svg", label: "GetX" },
    ],
  },
  {
    thumbnail: "EmployMe.png",
    category: "Mobile Development",
    title: "EmployMe",
    slug: "employme",
    description:
      "EmployMe is a robust job portal application developed using Flutter, following the Model-View-ViewModel (MVVM) architectural pattern. The application leverages BLoC for efficient state management, ensuring a clean and well-structured flow of data throughout the application. Integration with REST APIs, utilizing the http package, facilitates secure user authentication and the retrieval of comprehensive job listings.\n User login data is securely managed through Flutter Secure Storage, prioritizing user privacy and data protection. The entire user interface was meticulously sliced from Figma designs, and core backend endpoint integrations were completed within a focused six-day timeframe. Significant attention was paid to optimizing performance and code structure to ensure the application's scalability and maintainability for future enhancements.",
    icons: [
      { path: "flutter.svg", label: "Flutter" },
      { path: "bloc.svg", label: "BLoC" },
      { path: "laravel.svg", label: "Laravel" },
    ],
  },
  {
    thumbnail: "Sunify.png",
    category: "Mobile Development",
    title: "Sunify",
    slug: "sunify",
    description:
      "Sunify is a user-centric mobile application designed to simplify the adoption of solar energy solutions. By integrating the OpenWeather API and the user's GPS location, Sunify provides accurate, real-time weather predictions, crucial for assessing solar energy potential. The application also incorporates Flutter Map with OpenStreetMap to display the locations of nearby solar panel vendors, making it easy for users to find local resources.\nA key feature of Sunify is its integrated cost estimation calculator, which allows users to determine the potential installation costs of solar panels based on their individual home energy consumption. The application employs BLoC state management to ensure a smooth and responsive user experience and utilizes FCM Firebase for delivering timely and relevant notifications. Rigorous unit testing was conducted throughout the development process to guarantee the reliability and intended functionality of all features.",
    icons: [
      { path: "flutter.svg", label: "Flutter" },
      { path: "bloc.svg", label: "BLoC" },
      { path: "firebase.svg", label: "Firebase" },
      { path: "osm.svg", label: "OpenStreetMap" },
      { path: "laravel.svg", label: "Laravel" },
    ],
  },
  {
    thumbnail: "OneHomeFarm.png",
    category: "Mobile Development",
    title: "One Home Farm",
    slug: "one-home-farm",
    description:
      "One Home Farm is a comprehensive Android mobile application that blends modern agricultural practices with advanced technology to support and enhance farmer productivity. This application offers a suite of powerful features, including AI-powered consultations, precise calculations for gardening needs, efficient plant record-keeping, a community forum for farmers to connect and share knowledge, and an e-learning platform enriched with educational videos.\n Developed using Java for the Android platform, One Home Farm includes functionalities for simulating agricultural needs and assessing agricultural quality standards. The intuitive interface allows for seamless management of farm records and activities. Furthermore, the integration of AI-based consultations aims to boost efficiency and promote awareness of sustainable farming methods, making One Home Farm a valuable tool for both novice and experienced farmers.",
    icons: [
      { path: "android_studio.svg", label: "Android Studio" },
      { path: "java.svg", label: "Java" },
      { path: "laravel.svg", label: "Laravel" },
      { path: "mongodb.svg", label: "MongoDB" },
      { path: "openai.svg", label: "OpenAI" },
    ],
  },
  {
    thumbnail: "Harvest.png",
    category: "Mobile Development",
    title: "Harvest",
    slug: "harvest",
    description:
      "Harvest is an innovative Android mobile application developed to engage and educate children about the world of fruits and vegetables through interactive and immersive experiences. Utilizing cutting-edge technologies such as Augmented Reality (AR) and 3D objects created with Blender, Harvest transforms learning into an exciting adventure. This approach fosters a deeper understanding and appreciation for agriculture in a digitally native generation.\n The application features interactive 3D visualizations of various fruits and vegetables, allowing children to explore their characteristics in detail. By implementing Augmented Reality, Harvest overlays these digital objects onto the real world, creating engaging and memorable learning scenarios directly within the user's environment. Developed using the Unity game engine for the Android platform, Harvest makes agricultural education both fun and accessible.",
    icons: [
      { path: "unity.svg", label: "Unity" },
      { path: "blender.svg", label: "Blender" },
    ],
  },
  {
    thumbnail: "SimPet.png",
    category: "Mobile Development",
    title: "SimPet",
    slug: "simpet",
    description:
      "SimPet is an advanced Android mobile application designed to empower livestock farmers with intelligent tools for efficient farm management. Leveraging the power of Artificial Intelligence, the application offers smart consultations, providing tailored recommendations for livestock needs. Farmers can also benefit from detailed cost calculations for various resources and an integrated e-commerce system that streamlines the procurement of essential farming supplies and livestock\n. The application's core features include a simulation module for predicting livestock requirements and resource allocation, a comprehensive e-commerce platform for purchasing tools and livestock, and AI-driven consulting services aimed at optimizing farm management practices and increasing overall production yields. Built natively using Java for the Android platform, SimPet aims to modernize livestock farming by providing data-driven insights and convenient solutions directly to farmers' fingertips",
    icons: [
      { path: "android_studio.svg", label: "Android Studio" },
      { path: "java.svg", label: "Java" },
      { path: "mongodb.svg", label: "MongoDB" },
      { path: "openai.svg", label: "OpenAI" },
    ],
  },
];

function splitParagraphs(text) {
  return text
    .split("\n")
    .map((p) => p.trim())
    .filter(Boolean);
}

export default function ProjectContent() {
  const prefersReducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState("grid"); // "grid" | "stack"
  const [activeStackIndex, setActiveStackIndex] = useState(0);
  const [selectedSlug, setSelectedSlug] = useState(null);

  const selectedIndex = PROJECTS.findIndex((p) => p.slug === selectedSlug);
  const selectedProject = selectedIndex >= 0 ? PROJECTS[selectedIndex] : null;
  const stackedProject = PROJECTS[activeStackIndex];

  const handleCloseModal = useCallback(() => {
    setSelectedSlug(null);
  }, []);

  const handleStepModal = useCallback(
    (delta) => {
      if (selectedIndex < 0) return;
      const nextIndex =
        (selectedIndex + delta + PROJECTS.length) % PROJECTS.length;
      setSelectedSlug(PROJECTS[nextIndex].slug);
    },
    [selectedIndex]
  );

  // Keyboard support (Escape to close, ArrowLeft / ArrowRight to flip files)
  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event) {
      if (event.key === "Escape") {
        handleCloseModal();
      } else if (event.key === "ArrowRight") {
        handleStepModal(1);
      } else if (event.key === "ArrowLeft") {
        handleStepModal(-1);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject, handleCloseModal, handleStepModal]);

  return (
    <div className="space-y-8">
      {/* Header & View Mode Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span
              className="inline-block w-2 h-2 bg-primary"
              aria-hidden="true"
            />
            <span className="caption-pixel text-primary">
              FIG. 03 // PROJECT ARCHIVE ({PROJECTS.length} FILES)
            </span>
          </div>

          <h1 className="font-sans text-[26px] sm:text-[30px] font-bold leading-[1.2] tracking-tight text-secondary">
            PROJECT
          </h1>
        </div>

        {/* Interactive View Toggle: Grid vs Layered File Stack */}
        <div
          role="group"
          aria-label="Project layout mode"
          className="inline-flex items-center p-1 border border-neutral rounded-[4px] bg-surface gap-1"
        >
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            aria-pressed={viewMode === "grid"}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-[3px] font-sans text-xs font-semibold cursor-pointer transition-colors ${
              viewMode === "grid"
                ? "bg-secondary text-tertiary"
                : "text-ink-muted hover:text-secondary"
            }`}
          >
            <PixelGridIcon className="w-3.5 h-3.5" />
            <span>Grid</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("stack")}
            aria-pressed={viewMode === "stack"}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-[3px] font-sans text-xs font-semibold cursor-pointer transition-colors ${
              viewMode === "stack"
                ? "bg-primary text-tertiary"
                : "text-ink-muted hover:text-secondary"
            }`}
          >
            <PixelLayersIcon className="w-3.5 h-3.5" />
            <span>File Stack</span>
          </button>
        </div>
      </div>

      {/* Mode 1: Editorial 2-Column Index Grid */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 12, x: 4 }
              }
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{
                duration: 0.25,
                delay: prefersReducedMotion ? 0 : index * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <ProjectCard
                project={project}
                index={index}
                onInspect={(item) => setSelectedSlug(item.slug)}
              />
            </motion.div>
          ))}
        </div>
      ) : (
        /* Mode 2: Interactive Layered File Deck */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* File Index Spines */}
          <div
            role="tablist"
            aria-label="Select project file layer"
            className="lg:col-span-5 flex flex-col gap-2"
          >
            {PROJECTS.map((project, idx) => {
              const isSelected = idx === activeStackIndex;
              const code = `PRJ.${String(idx + 1).padStart(2, "0")}`;

              return (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStackIndex(idx)}
                  className={`flex items-center justify-between gap-2.5 w-full min-h-[44px] px-3 py-2.5 rounded-[4px] border text-left cursor-pointer transition-all ${
                    isSelected
                      ? "bg-sheet border-secondary text-secondary shadow-[3px_3px_0_0_#1E4CFF] -translate-x-0.5 -translate-y-0.5"
                      : "bg-surface/80 border-neutral text-ink-muted hover:border-secondary/60 hover:text-secondary"
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`caption-pixel text-[10px] shrink-0 ${
                        isSelected ? "text-primary" : "text-ink-muted"
                      }`}
                    >
                      {code}
                    </span>
                    <span className="font-sans text-sm font-semibold truncate">
                      {project.title}
                    </span>
                  </div>
                  <span className="caption-mono text-[10px] text-ink-muted shrink-0">
                    {project.icons.length}T
                  </span>
                </button>
              );
            })}
          </div>

          {/* Stacked Foreground Dossier Preview */}
          <div className="lg:col-span-7 relative mb-4 mr-3 sm:mr-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-[6px] border border-neutral bg-surface z-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-[6px] border border-neutral-strong bg-surface z-10"
            >
              <div className="h-[2px] w-full bg-primary-70/80" />
            </div>

            <div className="relative z-20">
              <AnimatePresence mode="wait">
                <motion.article
                  key={stackedProject.slug}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 14, x: 8, scale: 0.985 }
                  }
                  animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -10, x: -8, scale: 0.985 }
                  }
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-sheet border border-secondary rounded-[6px] overflow-hidden"
                >
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-neutral bg-surface">
                    <span className="caption-pixel text-[10px] text-primary">
                      PRJ.{String(activeStackIndex + 1).padStart(2, "0")} //{" "}
                      {stackedProject.slug.toUpperCase()}
                    </span>
                    <span className="caption-mono text-[11px] text-ink-muted">
                      {stackedProject.category}
                    </span>
                  </div>

                  <div className="pixel-subgrid h-56 sm:h-64 w-full overflow-hidden border-b border-neutral">
                    <img
                      src={`/images/projects/${stackedProject.thumbnail}`}
                      alt={`${stackedProject.title} preview`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-5 space-y-4">
                    <div>
                      <h2 className="font-sans text-[22px] font-bold text-secondary">
                        {stackedProject.title}
                      </h2>
                      <p className="font-serif text-[15px] leading-[1.68] text-secondary/90 mt-2 line-clamp-4">
                        {splitParagraphs(stackedProject.description)[0]}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {stackedProject.icons.map((icon) => (
                        <TechIcon
                          key={icon.label}
                          path={icon.path}
                          label={icon.label}
                          iconSize={16}
                          showLabel
                        />
                      ))}
                    </div>

                    <div className="pt-3 border-t border-neutral flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedSlug(stackedProject.slug)}
                        className="btn-editorial-primary"
                      >
                        <span>Open Full Dossier</span>
                        <PixelArrowRightIcon className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label="Previous project in stack"
                          onClick={() =>
                            setActiveStackIndex(
                              (activeStackIndex - 1 + PROJECTS.length) %
                                PROJECTS.length
                            )
                          }
                          className="btn-editorial-secondary px-3 min-h-[40px]"
                        >
                          <PixelArrowLeftIcon className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next project in stack"
                          onClick={() =>
                            setActiveStackIndex(
                              (activeStackIndex + 1) % PROJECTS.length
                            )
                          }
                          className="btn-editorial-secondary px-3 min-h-[40px]"
                        >
                          <PixelArrowRightIcon className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      )}

      {/* Layered Project Dossier Inspection Modal (portaled to body above all z-layers) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                key="project-modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                onClick={handleCloseModal}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-secondary/45"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="project-modal-title"
                  onClick={(e) => e.stopPropagation()}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 20, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 12, scale: 0.98 }
                  }
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full max-w-2xl mb-2 mr-2"
                >
                  {/* Layered paper back-sheet behind modal */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 rounded-[6px] border border-secondary bg-primary-70/40 z-0"
                  />

                  <div className="relative z-10 flex flex-col max-h-[calc(100vh-3rem)] bg-sheet border border-secondary rounded-[6px] overflow-hidden">
                    {/* Modal File Header */}
                    <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-neutral bg-surface shrink-0">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="caption-pixel text-[10px] px-2 py-0.5 bg-primary text-tertiary rounded-[2px]">
                          PRJ.{String(selectedIndex + 1).padStart(2, "0")}
                        </span>
                        <span className="caption-mono text-xs text-ink-muted truncate">
                          {selectedProject.category}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={handleCloseModal}
                        aria-label="Close project dossier"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-[4px] border border-neutral bg-sheet text-secondary hover:border-secondary hover:bg-secondary hover:text-tertiary transition-colors cursor-pointer shrink-0"
                      >
                        <PixelCloseIcon className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Scrollable Modal Body */}
                    <div className="sheet-scroll overflow-y-auto p-5 sm:p-6 space-y-5">
                      <div className="pixel-subgrid border border-neutral rounded-[4px] overflow-hidden bg-surface">
                        <img
                          src={`/images/projects/${selectedProject.thumbnail}`}
                          alt={`${selectedProject.title} preview`}
                          className="w-full max-h-80 object-cover"
                        />
                      </div>

                      <div>
                        <h2
                          id="project-modal-title"
                          className="font-sans text-[24px] sm:text-[26px] font-bold text-secondary leading-tight"
                        >
                          {selectedProject.title}
                        </h2>
                      </div>

                      <div className="space-y-3.5">
                        {splitParagraphs(selectedProject.description).map(
                          (paragraph, idx) => (
                            <p
                              key={idx}
                              className="font-serif text-[15.5px] leading-[1.72] text-secondary/90"
                            >
                              {paragraph}
                            </p>
                          )
                        )}
                      </div>

                      <div className="pt-4 border-t border-neutral">
                        <p className="caption-pixel text-[10px] text-ink-muted mb-2.5">
                          STACK // TECHNOLOGIES
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.icons.map((icon) => (
                            <TechIcon
                              key={icon.label}
                              path={icon.path}
                              label={icon.label}
                              iconSize={18}
                              showLabel
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Modal Footer File Stepper */}
                    <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-t border-neutral bg-surface shrink-0">
                      <button
                        type="button"
                        onClick={() => handleStepModal(-1)}
                        className="btn-editorial-secondary min-h-[40px] px-3 text-xs"
                      >
                        <PixelArrowLeftIcon className="w-3.5 h-3.5" />
                        <span>Prev File</span>
                      </button>

                      <span className="caption-mono text-[11px] text-ink-muted">
                        {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                        {String(PROJECTS.length).padStart(2, "0")}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleStepModal(1)}
                        className="btn-editorial-secondary min-h-[40px] px-3 text-xs"
                      >
                        <span>Next File</span>
                        <PixelArrowRightIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
