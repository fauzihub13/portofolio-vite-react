import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import TechBadge from "./TechBadge";

const projects = [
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
      "SimPet is an advanced Android mobile application designed to empower livestock farmers with intelligent tools for efficient farm management. Leveraging the power of Artificial Intelligence, the application offers smart consultations, providing tailored recommendations for livestock needs. Farmers can also benefit from detailed cost calculations for various resources and an integrated e-commerce system that streamlines the procurement of essential farming supplies and livestock.\n The application's core features include a simulation module for predicting livestock requirements and resource allocation, a comprehensive e-commerce platform for purchasing tools and livestock, and AI-driven consulting services aimed at optimizing farm management practices and increasing overall production yields. Built natively using Java for the Android platform, SimPet aims to modernize livestock farming by providing data-driven insights and convenient solutions directly to farmers' fingertips.",
    icons: [
      { path: "android_studio.svg", label: "Android Studio" },
      { path: "java.svg", label: "Java" },
      { path: "mongodb.svg", label: "MongoDB" },
      { path: "openai.svg", label: "OpenAI" },
    ],
  },
];

const filters = [
  { id: "all", label: "All" },
  { id: "flutter", label: "Flutter" },
  { id: "java", label: "Java" },
  { id: "laravel", label: "Laravel" },
  { id: "ai", label: "AI / ML" },
  { id: "unity", label: "Unity / AR" },
];

function matchesFilter(project, filterId) {
  if (filterId === "all") return true;
  const labels = project.icons.map((icon) => icon.label.toLowerCase());
  if (filterId === "ai") {
    return labels.includes("tensorflow") || labels.includes("openai");
  }
  return labels.includes(filterId);
}

export default function ProjectContent() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projects.filter((project) =>
    matchesFilter(project, activeFilter)
  );

  useEffect(() => {
    if (!selectedProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const selectedParagraphs = selectedProject
    ? selectedProject.description
        .split("\n")
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
    : [];

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/12">
        <div className="flex flex-col gap-3">
          <span className="type-label-md text-[#f65c4f] tracking-[0.14em]">
            Selected Work
          </span>
          <h1 className="type-headline-lg">Projects</h1>
          <p className="type-body-md text-[#9ca3af] max-w-2xl">
            Mobile applications spanning Flutter, native Android Java, Laravel
            APIs, machine learning, and augmented reality.
          </p>
        </div>

        <p className="type-code-sm text-[#9ca3af] shrink-0">
          Showing{" "}
          <span className="text-[#f6f6f6]">{filteredProjects.length}</span> of{" "}
          {projects.length} projects
        </p>
      </header>

      {/* Filter Bar */}
      <div
        role="group"
        aria-label="Filter projects by technology"
        className="flex flex-wrap items-center gap-2 py-6"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              aria-pressed={isActive}
              className={`px-3.5 min-h-[36px] rounded-full border type-code-sm transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#f65c4f26] text-[#f65c4f] border-[#f65c4f]"
                  : "bg-[#1c1c1c] text-[#9ca3af] border-white/14 hover:text-[#f6f6f6] hover:border-white/30"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      ) : (
        <div className="ops-card p-10 text-center flex flex-col items-center gap-4">
          <p className="type-body-md text-[#9ca3af]">
            No projects match the selected filter.
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className="btn-ops-primary"
          >
            Show all projects
          </button>
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0c0a09]/85"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="ops-card w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-3.5 bg-[#1c1c1c] border-b border-white/14">
              <div className="flex items-center gap-3 min-w-0">
                <span className="type-code-sm text-[#9ca3af] truncate">
                  projects/{selectedProject.slug}
                </span>
                <span className="ops-chip hidden sm:inline-flex shrink-0">
                  {selectedProject.category}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] border border-white/15 bg-[#0c0a09] text-[#f6f6f6] hover:border-[#f65c4f] hover:text-[#f65c4f] transition-colors cursor-pointer shrink-0"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-6 flex flex-col gap-6">
              <figure className="w-full overflow-hidden rounded-[8px] border border-white/14 bg-[#1c1c1c]">
                <img
                  src={`/images/projects/${selectedProject.thumbnail}`}
                  alt={`${selectedProject.title} preview`}
                  className="w-full max-h-[380px] object-cover"
                />
              </figure>

              <div className="flex flex-col gap-2">
                <span className="type-code-sm uppercase text-[#f65c4f] sm:hidden">
                  {selectedProject.category}
                </span>
                <h2 id="project-modal-title" className="type-headline-md">
                  {selectedProject.title}
                </h2>
              </div>

              <div className="flex flex-col gap-4">
                {selectedParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="type-body-md text-[#d1d5db] leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-5 border-t border-white/12 flex flex-col gap-3">
                <span className="type-label-md text-[#9ca3af]">Tech Stack</span>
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

              <div className="pt-4 border-t border-white/12 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="btn-ops-primary min-h-[40px]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
