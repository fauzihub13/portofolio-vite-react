/**
 * Content model and content for the portfolio.
 * Single source for Selected work, the Build Atlas selector, the catalog,
 * and the case-study detail routes.
 */

/**
 * @type {{ name: string, headline: string, intro: string, location: string, avatar: { src: string, webp: string, width: number, height: number, alt: string } }}
 */
export const profile = {
  name: "Fauzi Adi Saputra",
  headline: "Mobile apps, built to work.",
  intro:
    "I am Fauzi Adi Saputra, a Flutter and mobile app developer. I build apps where connectivity, location, and on-device intelligence have to hold up in the real world.",
  location: "Bogor, West Java",
  avatar: {
    src: "/images/profile.JPG",
    webp: "/images/profile-720.webp",
    width: 2682,
    height: 2682,
    alt: "Portrait of Fauzi Adi Saputra",
  },
};

/**
 * Verified contact channels published on the current site.
 * @type {import("./types").ContactLink[]}
 */
export const contactLinks = [
  {
    label: "Email",
    href: "mailto:fauzisaputra.it@gmail.com",
    note: "fauzisaputra.it@gmail.com",
  },
  {
    label: "GitHub",
    href: "https://github.com/fauzihub13",
    note: "github.com/fauzihub13",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/fauziaditra/",
    note: "linkedin.com/in/fauziaditra",
  },
];

/** Public CV already used by the current site. */
export const cv = {
  href: "/cv/CV_Fauzi_Adi_Saputra_Mobile.pdf",
  label: "View CV",
};

const SHOT_W = 1920;
const SHOT_H = 1080;

/** @param {string} file @param {string} caption */
function shot(file, caption) {
  return {
    src: `/images/projects/${file}`,
    width: SHOT_W,
    height: SHOT_H,
    caption,
    alt: `${caption} screen from the project.`,
  };
}

/**
 * @type {import("./types").PortfolioProject[]}
 */
export const projects = [
  {
    slug: "litenet",
    name: "LiteNet",
    summary: "A mobile app for managing satellite internet quota.",
    stack: ["Flutter", "Riverpod", "Laravel"],
    featured: true,
    role: "Mobile Developer (Internship)",
    period: "2025",
    context:
      "LiteNet is a cross-platform Flutter app for satellite internet customers. It automates quota management so users can register, monitor devices, top up, and pay without contacting support.",
    decisions: [
      {
        title: "Clean Architecture with Riverpod for reactive state",
        body: "The app is split into clear layers to keep features modular and testable. Riverpod drives state so quota, device, and transaction data update reactively across screens.",
      },
      {
        title: "REST integration through Dio",
        body: "All network communication runs through Dio for reliable request handling, making account, quota, and payment flows predictable end to end.",
      },
      {
        title: "UI that makes complex tasks clear",
        body: "OTP registration, device monitoring with visual charts, and transaction history are grouped so users can manage satellite internet services with a short learning curve.",
      },
    ],
    outcome:
      "Delivered within a short timeframe, covering OTP registration, device monitoring, promo codes, and secure payments.",
    evidence: [shot("LiteNet.png", "LiteNet app preview")],
  },
  {
    slug: "dermascan",
    name: "DermaScan",
    summary: "A Flutter prototype for on-device image classification.",
    stack: ["Flutter", "BLoC", "Python", "TensorFlow"],
    featured: true,
    role: "Mobile Developer",
    period: "2025",
    context:
      "DermaScan is a Flutter app that classifies skin conditions from user-uploaded images. It runs a Convolutional Neural Network on device so results come back quickly, even without a stable connection.",
    decisions: [
      {
        title: "On-device inference with TFLite",
        body: "A CNN model is integrated through TFLite Flutter so classification runs on the phone, reducing round trips and keeping the core scan responsive.",
      },
      {
        title: "Input flow that guides the user",
        body: "Users capture or pick an image, then get a prioritized result screen. The flow keeps the primary action — a scan — obvious from the first screen.",
      },
      {
        title: "Private result storage",
        body: "Scan results are stored locally with Flutter Secure Storage to keep sensitive history on the device.",
      },
      {
        title: "Clean Architecture and MVVM with BLoC",
        body: "The app follows Clean Architecture and MVVM using BLoC with Freezed, keeping classification, content fetch, and storage concerns separated and maintainable.",
      },
    ],
    outcome:
      "End-to-end development — from model work to full app integration — completed in about 1.5 months. Accuracy figures require a cited source before publishing.",
    evidence: [shot("DermaScan.png", "DermaScan app preview")],
  },
  {
    slug: "sunify",
    name: "Sunify",
    summary:
      "A mobile app for exploring solar options using location and weather data.",
    stack: ["Flutter", "BLoC", "Firebase", "OpenStreetMap"],
    featured: true,
    role: "Mobile Developer",
    period: "2025",
    context:
      "Sunify helps people adopt solar energy by combining weather forecasts, the user's location, and nearby vendors into a single decision aid.",
    decisions: [
      {
        title: "Location, weather, and vendor data together",
        body: "The OpenWeather API and GPS location produce real-time solar potential estimates, while Flutter Map with OpenStreetMap shows nearby solar panel vendors.",
      },
      {
        title: "Cost estimation from home usage",
        body: "An integrated calculator turns home energy consumption into a potential installation cost, so users get a concrete number instead of a vague estimate.",
      },
      {
        title: "BLoC for a responsive flow",
        body: "BLoC state management keeps the multi-step exploration smooth, with FCM Firebase notifications to bring users back to relevant updates.",
      },
    ],
    outcome:
      "Weather, vendor, and estimation features were unit-tested to keep behaviour reliable. All figures need a cited source before publishing.",
    evidence: [shot("Sunify.png", "Sunify app preview")],
  },
  {
    slug: "lumbung-data",
    name: "Lumbung Data",
    summary:
      "Digital letter submission for village offices and residents, with real-time status tracking.",
    stack: ["Flutter", "GetX"],
    role: "Mobile Developer (Internship)",
    period: "2025",
    evidence: [shot("LumbungData.png", "Lumbung Data app preview")],
  },
  {
    slug: "employme",
    name: "EmployMe",
    summary:
      "A job portal app with secure authentication, job listings, and reusable widgets built from Figma designs.",
    stack: ["Flutter", "BLoC", "Laravel"],
    role: "Mobile Developer (Internship)",
    period: "2025",
    evidence: [shot("EmployMe.png", "EmployMe app preview")],
  },
  {
    slug: "one-home-farm",
    name: "One Home Farm",
    summary:
      "An Android app pairing AI consultations, garden calculations, records, a community forum, and e-learning.",
    stack: ["Java", "Android Studio", "Laravel", "MongoDB"],
    evidence: [shot("OneHomeFarm.png", "One Home Farm app preview")],
  },
  {
    slug: "harvest",
    name: "Harvest",
    summary:
      "An Android app that teaches children about fruits and vegetables through AR and 3D objects.",
    stack: ["Unity", "Blender"],
    evidence: [shot("Harvest.png", "Harvest app preview")],
  },
  {
    slug: "simpet",
    name: "SimPet",
    summary:
      "An Android app for livestock farmers with AI consultations, cost calculation, and integrated e-commerce.",
    stack: ["Java", "Android Studio", "MongoDB"],
    evidence: [shot("SimPet.png", "SimPet app preview")],
  },
];

/**
 * Build Atlas challenge nodes. Each maps a challenge to a featured project.
 * @type {import("./types").AtlasNode[]}
 */
export const atlasNodes = [
  {
    id: "connectivity",
    label: "Connectivity",
    slug: "litenet",
    kicker: "REST + reactive state",
  },
  {
    id: "on-device-ml",
    label: "On-device ML",
    slug: "dermascan",
    kicker: "TFLite on the phone",
  },
  {
    id: "location",
    label: "Location",
    slug: "sunify",
    kicker: "GPS, weather, maps",
  },
];

/** Default node id for the atlas selector. */
export const defaultAtlasNodeId = "connectivity";

/** @type {import("./types").PortfolioProject[]} */
export const featuredProjects = projects.filter((project) => project.featured);

/**
 * @param {string} slug
 * @returns {import("./types").PortfolioProject | undefined}
 */
export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}

/**
 * @param {string} nodeId
 * @returns {import("./types").PortfolioProject | undefined}
 */
export function getAtlasProject(nodeId) {
  const node = atlasNodes.find((entry) => entry.id === nodeId);
  return node ? getProject(node.slug) : undefined;
}
