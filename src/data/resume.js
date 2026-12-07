/** Résumé content pulled from the live portfolio résumé page. */

export const education = [
  {
    organization: "IPB University",
    program: "Software Engineering Technology",
    period: "2022 – 2026",
    logo: "/images/IPB.png",
  },
];

export const experience = [
  {
    organization: "PT Telkom Satelit Indonesia",
    role: "Mobile Developer Internship",
    period: "Jul 2025 – Dec 2025",
    logo: "/images/experiences/telkomsat.png",
    details: [
      "Developed new modules for the Flutter application using Riverpod and Clean Architecture.",
      "Built satellite internet service activation with an optimal user flow.",
      "Implemented device monitoring for the status and performance of satellite devices.",
      "Integrated billing features for user bills and payment history.",
      "Built quota top-up through REST API integration.",
    ],
  },
  {
    organization: "PT Kita Bantu Indonesia",
    role: "Mobile Developer Internship",
    period: "Feb 2025 – Jun 2025",
    logo: "/images/experiences/kbi.png",
    details: [
      "Implemented UI designs into Flutter components from Figma mockups.",
      "Converted design assets into modular, reusable widgets for job search pages.",
      "Collaborated with design and backend teams on user flow and consistency.",
      "Debugged and refined the display for responsive performance across devices.",
    ],
  },
  {
    organization: "Hugo Studio",
    role: "Mobile Developer Internship",
    period: "Feb 2025 – May 2025",
    logo: "/images/experiences/hugo_studio.png",
    details: [
      "Developed the Lumbung Data mobile app in Flutter to digitalise village letter services.",
      "Implemented GetX for responsive state management.",
      "Integrated REST API for letter submission and tracking.",
      "Designed a status-tracking feature for service transparency.",
      "Delivered from design slicing to final build within 1.5 months.",
    ],
  },
  {
    organization: "Elite Home Creations",
    role: "Web Developer Internship",
    period: "Jul 2024 – Sep 2024",
    logo: "/images/experiences/elite_home.png",
    details: [
      "Built a hotel company profile site with Laravel, dynamic room pages, and articles.",
      "Built an admin dashboard with Laravel Filament for content management.",
      "Created APIs to expose room and article data.",
      "Applied MVC for a modular, maintainable system.",
    ],
  },
  {
    organization: "PT Moku Ferment House",
    role: "Web Developer Internship",
    period: "Mar 2024 – Jun 2024",
    logo: "/images/experiences/moku.png",
    details: [
      "Designed intuitive UI/UX focused on navigation and experience.",
      "Developed custom WordPress elements with Elementor, HTML, CSS, and JavaScript.",
      "Created a kombucha calculator from millilitre input.",
      "Built a responsive site with conversion-focused calls to action.",
    ],
  },
];

export const skillGroups = [
  { title: "Mobile", items: ["Flutter", "Dart", "Java", "Android"] },
  { title: "Front end", items: ["HTML", "CSS", "JavaScript", "React", "Tailwind"] },
  { title: "Back end", items: ["PHP", "Laravel", "CodeIgniter"] },
  { title: "Data", items: ["MySQL", "Firebase", "MongoDB"] },
];
