/*
  Résumé content (design/05-build-atlas.design.md section 08).
  Image paths are relative to /public/images.
*/

export const education = [
  {
    logo: "/images/IPB.png",
    organisation: "IPB University",
    role: "Software Engineering Technology",
    period: "2022 – 2026",
    details: [],
  },
];

export const experience = [
  {
    logo: "/images/experiences/telkomsat.png",
    organisation: "PT Telkom Satelit Indonesia",
    role: "Mobile Developer Internship",
    period: "Jul 2025 – Dec 2025",
    details: [
      "Developed new Flutter modules using Riverpod and Clean Architecture.",
      "Built satellite internet activation flows with an optimal user journey.",
      "Implemented device monitoring to surface satellite device status and performance.",
      "Integrated billing to display user invoices and payment history.",
      "Built quota top-up flows through REST API integration.",
    ],
  },
  {
    logo: "/images/experiences/kbi.png",
    organisation: "PT Kita Bantu Indonesia",
    role: "Mobile Developer Internship",
    period: "Feb 2025 – Jun 2025",
    details: [
      "Implemented Figma designs as Flutter components.",
      "Converted design assets into modular widgets for job-search pages.",
      "Worked with design and backend teams to keep flows and components consistent.",
      "Debugged and refined responsive UI across devices.",
    ],
  },
  {
    logo: "/images/experiences/hugo_studio.png",
    organisation: "Hugo Studio",
    role: "Mobile Developer Internship",
    period: "Feb 2025 – May 2025",
    details: [
      "Built the Lumbung Data app with Flutter to digitalise village letter services.",
      "Used GetX for responsive state management.",
      "Integrated a REST API for letter submission and tracking.",
      "Designed a status-tracking feature for service transparency.",
      "Delivered from design slicing to final build within 1.5 months.",
    ],
  },
  {
    logo: "/images/experiences/elite_home.png",
    organisation: "Elite Home Creations",
    role: "Web Developer Internship",
    period: "Jul 2024 – Sep 2024",
    details: [
      "Built a hotel company profile site in Laravel with dynamic room and article pages.",
      "Built an admin dashboard with Laravel Filament for flexible content management.",
      "Created APIs to serve room and article data.",
      "Applied an MVC approach for a modular, maintainable system.",
    ],
  },
  {
    logo: "/images/experiences/moku.png",
    organisation: "PT Moku Ferment House",
    role: "Web Developer Internship",
    period: "Mar 2024 – Jun 2024",
    details: [
      "Designed intuitive UI/UX focused on navigation and clarity.",
      "Built custom WordPress elements with Elementor, HTML, CSS, and JavaScript.",
      "Created a kombucha calculator for automatic ingredient calculation.",
      "Built a responsive site with conversion-oriented calls to action.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Mobile Development",
    items: [
      { icon: "flutter.svg", label: "Flutter" },
      { icon: "dart.svg", label: "Dart" },
      { icon: "java.svg", label: "Java" },
    ],
  },
  {
    title: "Front End",
    items: [
      { icon: "html.svg", label: "HTML" },
      { icon: "css.svg", label: "CSS" },
      { icon: "js.svg", label: "JavaScript" },
      { icon: "tailwind.svg", label: "Tailwind" },
      { icon: "bootstrap.svg", label: "Bootstrap" },
      { icon: "react.svg", label: "React" },
    ],
  },
  {
    title: "Back End",
    items: [
      { icon: "php.svg", label: "PHP" },
      { icon: "laravel.svg", label: "Laravel" },
      { icon: "codeigniter.svg", label: "CodeIgniter" },
    ],
  },
  {
    title: "Database",
    items: [
      { icon: "mysql.svg", label: "MySQL" },
      { icon: "firebase.svg", label: "Firebase" },
      { icon: "mongodb.svg", label: "MongoDB" },
    ],
  },
];
