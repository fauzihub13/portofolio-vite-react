import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion as Motion } from "motion/react";
import ProjectCard from "./ProjectCard";
import TechBadge from "./TechBadge";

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

const TECH_FILTERS = [
  "All",
  "Flutter",
  "BLoC",
  "Laravel",
  "Java",
  "Unity",
  "OpenAI",
];

export default function ProjectContent() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedSlug, setSelectedSlug] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((project) =>
      project.icons.some((icon) => icon.label === activeFilter)
    );
  }, [activeFilter]);

  const selectedIndex = useMemo(() => {
    if (!selectedSlug) return -1;
    return filteredProjects.findIndex((p) => p.slug === selectedSlug);
  }, [filteredProjects, selectedSlug]);

  const selectedProject =
    selectedIndex >= 0 ? filteredProjects[selectedIndex] : null;

  useEffect(() => {
    if (!selectedProject) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedSlug(null);
      } else if (event.key === "ArrowRight" && filteredProjects.length > 1) {
        const next =
          filteredProjects[(selectedIndex + 1) % filteredProjects.length];
        setSelectedSlug(next.slug);
      } else if (event.key === "ArrowLeft" && filteredProjects.length > 1) {
        const prev =
          filteredProjects[
            (selectedIndex - 1 + filteredProjects.length) %
              filteredProjects.length
          ];
        setSelectedSlug(prev.slug);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, selectedIndex, filteredProjects]);

  function stepModal(delta) {
    if (filteredProjects.length <= 1 || selectedIndex < 0) return;
    const nextIdx =
      (selectedIndex + delta + filteredProjects.length) %
      filteredProjects.length;
    setSelectedSlug(filteredProjects[nextIdx].slug);
  }

  const selectedParagraphs = selectedProject
    ? selectedProject.description
        .split("\n")
        .map((p) => p.trim())
        .filter((p) => p !== "")
    : [];

  return (
    <div className="flex flex-col gap-8">
      {/* Header & Filter Bar */}
      <div className="flex flex-col gap-5 pb-6 border-b border-[#374151]">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 type-overline mb-2">
              <span className="text-[#8a8a8a]" aria-hidden="true">
                {"//"}
              </span>
              <span className="text-[#34e3a0]">ARCHIVE / BUILDS</span>
              <span className="text-[#8a8a8a]" aria-hidden="true">
                {"//"}
              </span>
            </div>
            <h1 className="type-headline-lg text-[#ededed]">Projects</h1>
          </div>
          <span className="type-label-sm text-[#8a8a8a]">
            {String(filteredProjects.length).padStart(2, "0")} /{" "}
            {String(PROJECTS.length).padStart(2, "0")} MODULES
          </span>
        </div>

        {/* Interactive Tech Stack Filter */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects by technology"
        >
          {TECH_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                data-cursor="FILTER"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={[
                  "min-h-[36px] px-3 py-1.5 type-label-sm border rounded-none cursor-pointer transition-colors",
                  isActive
                    ? "bg-[#ededed] text-[#121212] border-[#ededed]"
                    : "bg-[#121212] text-[#8a8a8a] border-[#374151] hover:text-[#ededed] hover:border-[#8a8a8a]",
                ].join(" ")}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtered Project Grid */}
      {filteredProjects.length === 0 ? (
        <div className="os-card p-8 text-center flex flex-col items-center gap-4">
          <p className="type-body-md text-[#8a8a8a]">
            No projects match the selected stack filter.
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter("All")}
            className="os-btn-secondary"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <Motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              let spanClass = "md:col-span-6";
              const isAllFeaturedRow =
                filteredProjects.length >= 2 && filteredProjects.length % 2 === 0;
              if (filteredProjects.length === 1) {
                spanClass = "md:col-span-12";
              } else if (isAllFeaturedRow && index === 0) {
                spanClass = "md:col-span-7";
              } else if (isAllFeaturedRow && index === 1) {
                spanClass = "md:col-span-5";
              }

              return (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                  featured={index === 0 && filteredProjects.length >= 2}
                  spanClass={spanClass}
                  onSelect={() => setSelectedSlug(project.slug)}
                />
              );
            })}
          </AnimatePresence>
        </Motion.div>
      )}

      {/* Layered File Inspector Modal */}
      <AnimatePresence>
        {selectedProject && (
          <Motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedSlug(null)}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <Motion.div
              key={selectedProject.slug}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[88vh] flex flex-col"
            >
              {/* Recessed layer hint peeking above the modal */}
              <div
                className="mx-4 h-2.5 bg-[#151515] border border-b-0 border-[#2f3744] rounded-t-[8px]"
                aria-hidden="true"
              />

              <div className="os-surface-panel flex flex-col max-h-[calc(88vh-10px)] overflow-hidden">
                {/* Modal file header */}
                <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-[#374151] bg-[#161616] shrink-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="os-badge shrink-0">
                      {String(selectedIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="type-label-sm text-[#ededed] truncate">
                      {selectedProject.slug}.spec
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {filteredProjects.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() => stepModal(-1)}
                          className="min-h-[34px] px-2.5 border border-[#374151] bg-[#121212] text-[#8a8a8a] hover:text-[#ededed] hover:border-[#ededed] type-label-sm cursor-pointer transition-colors"
                          aria-label="Previous project"
                        >
                          PREV
                        </button>
                        <button
                          type="button"
                          onClick={() => stepModal(1)}
                          className="min-h-[34px] px-2.5 border border-[#374151] bg-[#121212] text-[#8a8a8a] hover:text-[#ededed] hover:border-[#ededed] type-label-sm cursor-pointer transition-colors"
                          aria-label="Next project"
                        >
                          NEXT
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedSlug(null)}
                      className="min-h-[34px] px-3 border border-[#374151] bg-[#1a1a1a] text-[#ededed] hover:bg-[#ededed] hover:text-[#121212] type-label-sm cursor-pointer transition-colors"
                      aria-label="Close project details"
                    >
                      CLOSE
                    </button>
                  </div>
                </div>

                {/* Modal scrollable content */}
                <div className="p-5 sm:p-6 overflow-y-auto os-scroll flex flex-col gap-5">
                  <figure className="shrink-0 w-full aspect-[16/10] max-h-[340px] overflow-hidden rounded-[6px] border border-[#374151] bg-[#121212]">
                    <img
                      src={`/images/projects/${selectedProject.thumbnail}`}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                    />
                  </figure>

                  <div className="flex flex-col gap-2">
                    <span className="type-overline text-[#34e3a0]">
                      {selectedProject.category}
                    </span>
                    <h2
                      id="project-modal-title"
                      className="type-headline-lg text-[#ededed]"
                    >
                      {selectedProject.title}
                    </h2>
                  </div>

                  <div className="flex flex-col gap-3">
                    {selectedParagraphs.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className="type-body-lg text-[#c7c7c7] leading-[1.7]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#262b33] flex flex-col gap-3">
                    <span className="type-overline text-[#8a8a8a]">
                      STACK MODULES
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.icons.map((icon) => (
                        <TechBadge
                          key={icon.label}
                          icon={icon.path}
                          label={icon.label}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
