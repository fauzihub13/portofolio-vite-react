/**
 * Single source of truth for the portfolio content.
 * Featured projects (LiteNet, DermaScan, Sunify) carry full case-study detail;
 * the rest keep a catalog summary only.
 */

export const profile = {
  name: "Fauzi Adi Saputra",
  role: "Mobile Apps Developer",
  location: "Bogor, West Java",
  headline: ["Flutter.", "Mobile apps."],
  intro:
    "I build Flutter apps that work with APIs, on-device models, and location data.",
  bio: "Software Engineering Technology graduate of IPB University, focused on mobile application development with Flutter. I ship apps with API integration, Firebase, geolocation, OpenStreetMap, and TFLite machine learning, using MVVM and Clean Architecture.",
};

export const cv = {
  href: "/cv/CV_Fauzi_Adi_Saputra_Mobile.pdf",
  label: "View CV",
};

export const contactLinks = [
  { id: "email", label: "Email", href: "mailto:fauzisaputra.it@gmail.com" },
  { id: "github", label: "GitHub", href: "https://github.com/fauzihub13" },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/fauziaditra/",
  },
];

/**
 * @typedef {{ src: string, alt: string, width: number, height: number, caption?: string }} ProjectMedia
 */

/**
 * @typedef {{
 *   slug: string,
 *   name: string,
 *   summary: string,
 *   featured?: boolean,
 *   stack: string[],
 *   role?: string,
 *   period?: string,
 *   context?: string,
 *   decisions?: { title: string, body: string }[],
 *   outcome?: string,
 *   evidence?: ProjectMedia[],
 *   links?: { demo?: string, repository?: string },
 * }} PortfolioProject
 */

const SHOT_W = 1920;
const SHOT_H = 1080;

/** @type {PortfolioProject[]} */
export const projects = [
  {
    slug: "litenet",
    name: "LiteNet",
    featured: true,
    summary: "A mobile app for managing satellite internet quota.",
    stack: ["Flutter", "Riverpod", "Dio", "Laravel"],
    role: "Mobile Developer",
    period: "2025",
    context:
      "Satellite internet customers needed a faster way to check and top up their quota, register devices, and follow transactions. LiteNet turns those operator-side tasks into a single mobile flow for everyday users.",
    decisions: [
      {
        title: "Riverpod for reactive state",
        body: "Quota, device status, and transaction data are modelled as providers so the UI reacts to every refresh without manual wiring. State stays testable and scoped to the feature that owns it.",
      },
      {
        title: "Dio for REST integration",
        body: "A single configured Dio client centralises base URL, headers, and error handling, keeping network code out of widgets and consistent across features.",
      },
      {
        title: "Clean Architecture boundaries",
        body: "Features are layered so presentation, domain, and data stay separated. That makes modules such as quota top-up and promo codes independent and easier to maintain.",
      },
    ],
    outcome:
      "Shipped quota top-up, promo code usage, secure payments, OTP registration, device monitoring with charts, and transaction history in one Flutter app.",
    evidence: [
      {
        src: "/images/projects/LiteNet.png",
        alt: "LiteNet app screens showing account registration, quota management, and device monitoring.",
        width: SHOT_W,
        height: SHOT_H,
        caption: "Quota management, device monitoring, and transaction flows.",
      },
    ],
    links: {},
  },
  {
    slug: "dermascan",
    name: "DermaScan",
    featured: true,
    summary: "A Flutter app with an on-device image classification workflow.",
    stack: ["Flutter", "TFLite", "BLoC", "Python"],
    role: "Mobile Developer",
    period: "2025",
    context:
      "DermaScan explores how a skin-image classifier can run directly on the phone. A user uploads a photo and receives a classification plus reading material about the condition, without a round trip to a server for inference.",
    decisions: [
      {
        title: "On-device inference with TFLite",
        body: "The classification model runs locally through the TFLite Flutter plugin, so predictions are fast and the image never has to leave the device for scoring.",
      },
      {
        title: "MVVM with BLoC and Freezed",
        body: "Screens are split into view models driven by BLoC states generated with Freezed, keeping classification and follow-up loading predictable.",
      },
      {
        title: "REST for condition details",
        body: "Once a class is chosen, Dio fetches the descriptive content for that condition and the result is stored with Flutter Secure Storage for privacy.",
      },
    ],
    outcome:
      "Upload from camera or gallery, run classification, and present the result with condition details, built end to end from model to app.",
    evidence: [
      {
        src: "/images/projects/DermaScan.png",
        alt: "DermaScan app screens showing image upload and classification result views.",
        width: SHOT_W,
        height: SHOT_H,
        caption: "Input, classification, and result presentation on device.",
      },
    ],
    links: {},
  },
  {
    slug: "sunify",
    name: "Sunify",
    featured: true,
    summary:
      "A mobile app for exploring solar options using location and weather data.",
    stack: ["Flutter", "BLoC", "Firebase", "OpenStreetMap"],
    role: "Mobile Developer",
    period: "2024",
    context:
      "People considering solar panels often lack simple, local information. Sunify combines the user's location, live weather, nearby vendors, and an installation cost estimate so the decision starts from real data.",
    decisions: [
      {
        title: "Weather plus GPS for potential",
        body: "The OpenWeather API and the device location are combined to show real-time conditions relevant to assessing solar potential.",
      },
      {
        title: "Vendor discovery on a map",
        body: "Flutter Map with OpenStreetMap data plots nearby solar panel vendors, so users can find local resources in context.",
      },
      {
        title: "Cost estimation from usage",
        body: "A calculator estimates installation cost from the household's energy consumption, turning a vague figure into a starting number.",
      },
    ],
    outcome:
      "Delivered weather-based potential, vendor mapping, cost estimation, and FCM notifications, with unit tests covering the core features.",
    evidence: [
      {
        src: "/images/projects/Sunify.png",
        alt: "Sunify app screens showing the solar map, weather estimate, and cost calculator.",
        width: SHOT_W,
        height: SHOT_H,
        caption: "Vendor map, weather-driven estimate, and cost calculator.",
      },
    ],
    links: {},
  },
  {
    slug: "lumbung-data",
    name: "Lumbung Data",
    featured: false,
    summary: "Submit village administrative letters digitally and follow their status.",
    stack: ["Flutter", "GetX"],
    evidence: [
      {
        src: "/images/projects/LumbungData.png",
        alt: "Lumbung Data app screens showing letter submission and status tracking.",
        width: SHOT_W,
        height: SHOT_H,
      },
    ],
    links: {},
  },
  {
    slug: "employme",
    name: "EmployMe",
    featured: false,
    summary: "Browse job listings and sign in through a Flutter job portal.",
    stack: ["Flutter", "BLoC", "Laravel"],
    evidence: [
      {
        src: "/images/projects/EmployMe.png",
        alt: "EmployMe app screens showing job listings and secure sign in.",
        width: SHOT_W,
        height: SHOT_H,
      },
    ],
    links: {},
  },
  {
    slug: "one-home-farm",
    name: "One Home Farm",
    featured: false,
    summary:
      "Access gardening tools, learning materials, and community features in an Android app.",
    stack: ["Java", "Android", "MongoDB"],
    evidence: [
      {
        src: "/images/projects/OneHomeFarm.png",
        alt: "One Home Farm app screens showing gardening tools and community features.",
        width: SHOT_W,
        height: SHOT_H,
      },
    ],
    links: {},
  },
  {
    slug: "harvest",
    name: "Harvest",
    featured: false,
    summary:
      "Explore fruits and vegetables through interactive 3D and augmented reality.",
    stack: ["Unity", "Blender"],
    evidence: [
      {
        src: "/images/projects/Harvest.png",
        alt: "Harvest app screens showing interactive 3D fruit and vegetable models.",
        width: SHOT_W,
        height: SHOT_H,
      },
    ],
    links: {},
  },
  {
    slug: "simpet",
    name: "SimPet",
    featured: false,
    summary: "Explore livestock planning and resource estimates in an Android app.",
    stack: ["Java", "Android", "MongoDB"],
    evidence: [
      {
        src: "/images/projects/SimPet.png",
        alt: "SimPet app screens showing livestock planning and resource estimates.",
        width: SHOT_W,
        height: SHOT_H,
      },
    ],
    links: {},
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

/** @param {string} slug */
export function getProject(slug) {
  return projects.find((project) => project.slug === slug) ?? null;
}
