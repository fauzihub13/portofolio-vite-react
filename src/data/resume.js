/**
 * Résumé content: education, work experience, and skill groups.
 * Sourced from the current portfolio's résumé page.
 */

export const education = [
  {
    logo: "/images/IPB.png",
    institution: "IPB University",
    role: "Software Engineering Technology",
    period: "2022 – 2026",
  },
];

export const experience = [
  {
    logo: "/images/experiences/telkomsat.png",
    organization: "PT Telkom Satelit Indonesia",
    role: "Mobile Developer Internship",
    period: "Jul 2025 – Dec 2025",
    details: [
      "Developed new modules for the Flutter application using Riverpod and Clean Architecture.",
      "Built satellite internet service activation features with a clear user flow.",
      "Implemented device monitoring to show satellite device status and performance.",
      "Integrated billing to display bills and payment history.",
      "Built quota top-up features through REST API integration.",
    ],
  },
  {
    logo: "/images/experiences/kbi.png",
    organization: "PT Kita Bantu Indonesia",
    role: "Mobile Developer Internship",
    period: "Feb 2025 – Jun 2025",
    details: [
      "Implemented UI designs into Flutter components based on Figma mockups.",
      "Converted design assets into modular, reusable widgets for job search pages.",
      "Collaborated with design and backend teams to keep flows and components consistent.",
      "Debugged and refined the display for responsive UI across devices.",
    ],
  },
  {
    logo: "/images/experiences/hugo_studio.png",
    organization: "Hugo Studio",
    role: "Mobile Developer Internship",
    period: "Feb 2025 – May 2025",
    details: [
      "Developed the Lumbung Data mobile app in Flutter to digitalize village letter services.",
      "Implemented GetX for state management to keep user flows responsive.",
      "Integrated a REST API for letter submission and tracking.",
      "Designed a status-tracking feature to improve service transparency.",
      "Delivered from design slicing to final build within 1.5 months.",
    ],
  },
  {
    logo: "/images/experiences/elite_home.png",
    organization: "Elite Home Creations",
    role: "Web Developer Internship",
    period: "Jul 2024 – Sep 2024",
    details: [
      "Built a hotel company profile website with Laravel, including room and article pages.",
      "Built an admin dashboard with Laravel Filament for flexible content management.",
      "Created APIs to serve room and article data.",
      "Applied the Laravel MVC approach for a modular, maintainable system.",
    ],
  },
  {
    logo: "/images/experiences/moku.png",
    organization: "PT Moku Ferment House",
    role: "Web Developer Internship",
    period: "Mar 2024 – Jun 2024",
    details: [
      "Designed intuitive UI/UX focused on easy navigation.",
      "Developed custom WordPress elements with Elementor, HTML, CSS, and JavaScript.",
      "Created a kombucha calculator for automatic ingredient calculation.",
      "Built a responsive website with conversion-focused call-to-actions.",
    ],
  },
];

export const skillGroups = [
  { title: "Mobile Development", items: ["Flutter", "Dart", "Java"] },
  {
    title: "Front End",
    items: ["HTML", "CSS", "JavaScript", "Tailwind", "Bootstrap", "React"],
  },
  { title: "Back End", items: ["PHP", "Laravel", "CodeIgniter"] },
  { title: "Database", items: ["MySQL", "Firebase", "MongoDB"] },
];
