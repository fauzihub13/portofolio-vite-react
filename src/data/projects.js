/*
  Portfolio content model (design/05-build-atlas.design.md section 10).

  `featured: true` marks the three atlas case studies (LiteNet, DermaScan,
  Sunify). The same data feeds Selected work, the atlas selector, the catalog,
  and case-study detail. Optional fields are omitted (not emptied) so the UI can
  drop their labels and space when absent.
*/

/** @typedef {import('./types').PortfolioProject} PortfolioProject */

const contact = {
  email: "fauzisaputra.it@gmail.com",
  github: "https://github.com/fauzihub13",
  linkedin: "https://www.linkedin.com/in/fauziaditra/",
};

export const profile = {
  name: "Fauzi Adi Saputra",
  role: "Certified Mobile Apps Developer | Flutter Enthusiast",
  location: "Bogor, West Java",
  email: contact.email,
  github: contact.github,
  linkedin: contact.linkedin,
  cv: "/cv/CV_Fauzi_Adi_Saputra_Mobile.pdf",
};

export const contactLinks = [
  { label: "Email", href: `mailto:${contact.email}` },
  { label: "GitHub", href: contact.github, external: true },
  { label: "LinkedIn", href: contact.linkedin, external: true },
];

/** The three engineering challenges the atlas maps to projects. */
export const atlasNodes = [
  {
    id: "connectivity",
    label: "Connectivity",
    challenge: "Satellite internet quota, devices, and billing",
    slug: "litenet",
  },
  {
    id: "on-device-ml",
    label: "On-device ML",
    challenge: "Image classification running on the phone",
    slug: "dermascan",
  },
  {
    id: "location",
    label: "Location",
    challenge: "Solar options from location and weather data",
    slug: "sunify",
  },
];

/** @type {PortfolioProject[]} */
export const projects = [
  {
    slug: "litenet",
    name: "LiteNet",
    summary: "A mobile app for managing satellite internet quota.",
    featured: true,
    node: "connectivity",
    stack: ["Flutter", "Riverpod", "Dio", "Laravel"],
    role: "Mobile Developer Intern",
    period: "Jul 2025 – Dec 2025",
    context:
      "Telkom Satelit customers needed to manage satellite internet services away from a desktop. Quota top-ups, promo codes, device monitoring, and billing lived in separate flows, and the app had to stay readable on unstable connections.",
    decisions: [
      {
        title: "State with Riverpod",
        body: "Reactive providers keep quota, device, and billing state consistent across screens and make the data flow testable without a widget tree.",
      },
      {
        title: "REST integration with Dio",
        body: "A Dio client centralises auth headers, error mapping, and retries so each feature calls one typed service instead of raw requests.",
      },
    ],
    outcome:
      "Shipped activation, device monitoring, billing, and quota top-up modules within a short internship window.",
    evidence: [
      {
        src: "/images/projects/LiteNet.png",
        alt: "LiteNet app screen showing satellite quota and device status.",
        width: 1200,
        height: 900,
        caption: "Quota and device status overview.",
      },
    ],
    links: {},
  },
  {
    slug: "dermascan",
    name: "DermaScan",
    summary: "A Flutter prototype for on-device image classification.",
    featured: true,
    node: "on-device-ml",
    stack: ["Flutter", "BLoC", "TFLite", "Python"],
    role: "Mobile Developer",
    period: "2024",
    context:
      "Skin condition screening often depends on connectivity to a remote service. DermaScan explores classifying a photo on the device itself, then fetching explanation content from a backend.",
    decisions: [
      {
        title: "TFLite inference on device",
        body: "A converted CNN runs locally through tflite_flutter, so a scan returns a result without uploading the image first.",
      },
      {
        title: "Privacy-first storage",
        body: "Scan results are kept locally with secure storage, and the backend is only queried for condition reference data.",
      },
    ],
    outcome:
      "An end-to-end prototype covering model conversion, camera input, classification, and result presentation.",
    evidence: [
      {
        src: "/images/projects/DermaScan.png",
        alt: "DermaScan result screen showing a classification from a synthesized demo image.",
        width: 1200,
        height: 900,
        caption: "Classification result on labeled demo data.",
      },
    ],
    links: {},
  },
  {
    slug: "sunify",
    name: "Sunify",
    summary:
      "A mobile app for exploring solar options using location and weather data.",
    featured: true,
    node: "location",
    stack: ["Flutter", "BLoC", "OpenStreetMap", "Firebase"],
    role: "Mobile Developer",
    period: "2024",
    context:
      "Choosing solar panels is hard without local context. Sunify combines the user's position, live weather, nearby vendors, and an energy-based cost estimate in one place.",
    decisions: [
      {
        title: "Location plus weather in one view",
        body: "GPS coordinates and the OpenWeather API are composed into a single solar-potential read against the user's position.",
      },
      {
        title: "Map-based vendor discovery",
        body: "Flutter Map with OpenStreetMap plots nearby solar panel vendors so users can find local resources.",
      },
    ],
    outcome:
      "A cost-estimation calculator and vendor map backed by unit tests across the core flows.",
    evidence: [
      {
        src: "/images/projects/Sunify.png",
        alt: "Sunify map screen showing solar vendors near the user's location.",
        width: 1200,
        height: 900,
        caption: "Vendor map from location and weather data.",
      },
    ],
    links: {},
  },
  {
    slug: "lumbung-data",
    name: "Lumbung Data",
    summary:
      "An Android app that digitalises village letter submissions and tracking.",
    stack: ["Flutter", "GetX"],
    role: "Mobile Developer Intern",
    period: "Feb 2025 – May 2025",
    context:
      "Village offices handled official letter requests on paper, with no visibility into progress.",
    decisions: [
      {
        title: "Status tracking by stage",
        body: "Each submission moves through processing, completion, or rejection with a clear, real-time state.",
      },
    ],
    outcome:
      "Delivered from design slicing to final build in a focused 1.5-month window.",
    links: {},
  },
  {
    slug: "employme",
    name: "EmployMe",
    summary: "A job portal app with authenticated listings and search.",
    stack: ["Flutter", "BLoC", "Laravel"],
    role: "Mobile Developer Intern",
    period: "Feb 2025 – Jun 2025",
    context: "A job portal needed a mobile client sliced from existing Figma designs.",
    decisions: [
      {
        title: "MVVM UI from Figma",
        body: "Each screen was built as a modular widget with BLoC managing data flow and secure login storage.",
      },
    ],
    outcome: "Core backend endpoints integrated within a six-day focused window.",
    links: {},
  },
  {
    slug: "one-home-farm",
    name: "One Home Farm",
    summary:
      "An Android app combining AI consultation with farm record-keeping and community.",
    stack: ["Java", "Android", "Laravel", "MongoDB", "OpenAI"],
    role: "Android Developer",
    period: "2024",
    context:
      "Farmers needed one tool for consultations, gardening calculations, records, and peer knowledge sharing.",
    decisions: [
      {
        title: "AI consultation with records",
        body: "Consultation output is tied to each farm's stored records so recommendations stay in context.",
      },
    ],
    outcome: "A single app covering consultation, records, community, and e-learning.",
    links: {},
  },
  {
    slug: "harvest",
    name: "Harvest",
    summary:
      "An AR Android app that teaches children about fruits and vegetables.",
    stack: ["Unity", "Blender"],
    role: "Developer",
    period: "2023",
    context:
      "Agricultural education for children worked better as something interactive than as text.",
    decisions: [
      {
        title: "AR over 3D models",
        body: "Unity AR overlays Blender-made fruit and vegetable models onto the real environment.",
      },
    ],
    outcome: "Interactive 3D lessons placed directly in the user's surroundings.",
    links: {},
  },
  {
    slug: "simpet",
    name: "SimPet",
    summary:
      "An Android app giving livestock farmers simulation, e-commerce, and AI consulting.",
    stack: ["Java", "Android", "MongoDB", "OpenAI"],
    role: "Android Developer",
    period: "2023",
    context:
      "Livestock planning relied on guesswork for needs, resources, and supply procurement.",
    decisions: [
      {
        title: "Simulation before purchase",
        body: "A simulation module predicts livestock needs and resource allocation before supplies are ordered.",
      },
    ],
    outcome: "Data-driven planning combined with an in-app procurement flow.",
    links: {},
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getAtlasProject(nodeId) {
  const node = atlasNodes.find((item) => item.id === nodeId);
  return node ? getProject(node.slug) : undefined;
}
