import type { WarpCard } from "@/components/ui/warp-carousel";

const suskii = "/work/suskii-errands";
const suskiiMesh = [
  "#1a0503",
  "#3d0a05",
  "#8f1a0c",
  "#c6300f",
  "#e2541c",
  "#8f1a0c",
  "#3d0a05",
  "#120302",
];

// Hero highlight cards. Figures are only those already stated on the site.
// Keep the count odd: autoplay turns two cards at a time, so an even count would skip half of them.
export const highlightCards: WarpCard[] = [
  {
    // Latest launch, shown as the app itself.
    title: "Latest launch\nSuskii Errands",
    value: "",
    footer: "Live now on Google Play",
    screen: `${suskii}/light-1-home.webp`,
    icon: `${suskii}/icon.webp`,
    glow: "#e2401c",
    mesh: suskiiMesh,
  },
  {
    title: "Years building\nproduction systems",
    value: "3",
    unit: "+",
    footer: "AI, data and software",
    detail: "ring",
    numeral: ["#f3f1e4", "#d5a63a"],
    accent: "#f0d58c",
    glow: "#d5a63a",
    mesh: [
      "#050b14",
      "#0a2038",
      "#14335a",
      "#0a2038",
      "#1d3a5f",
      "#7a5a12",
      "#0a2038",
      "#2c4f78",
      "#d5a63a",
      "#f0d58c",
      "#0a2038",
      "#050b14",
    ],
  },
  {
    // The same launch, as the errand it delivers.
    title: "Suskii Errands\nErrands, one tap away",
    value: "",
    footer: "Built and launched by Faberon",
    image: `${suskii}/hero.webp`,
    imageFocus: [0.7, 0.45],
    icon: `${suskii}/icon.webp`,
    glow: "#e2401c",
    mesh: suskiiMesh,
  },
  {
    // The launch in numbers: the app's own category count (see content/case-studies.ts).
    title: "Suskii Errands\nby the numbers",
    value: "20",
    unit: "+",
    footer: "Service categories, live on Play",
    detail: "wave",
    numeral: ["#fff4ec", "#ffb27a"],
    accent: "#ffb27a",
    glow: "#e2401c",
    mesh: suskiiMesh,
  },
  {
    title: "Projects\ndelivered",
    value: "20",
    unit: "+",
    footer: "And counting",
    detail: "wave",
    numeral: ["#fffdf8", "#f0d58c"],
    accent: "#f0d58c",
    glow: "#f0d58c",
    mesh: ["#1a1204", "#2a1c05", "#7a5a12", "#b8862a", "#d5a63a", "#7a5a12", "#0a2038", "#050b14"],
  },
  {
    title: "Services\nunder one roof",
    value: "9",
    footer: "From SaaS to cloud",
    detail: "cross",
    labels: ["Core and specialist", "5", "4"],
    numeral: ["#f3f1e4", "#ffffff"],
    accent: "#9fb4d6",
    glow: "#5b7ea6",
    mesh: ["#050b14", "#0a2038", "#14335a", "#2c4f78", "#5b7ea6", "#14335a", "#0a2038", "#050b14"],
  },
  {
    title: "Code and docs\nhanded over",
    value: "100",
    unit: "%",
    footer: "You own what we build",
    detail: "slider",
    labels: ["Vendor-held", "Yours"],
    numeral: ["#f3f1e4", "#f0d58c"],
    accent: "#f0d58c",
    glow: "#d5a63a",
    mesh: ["#0a2038", "#14335a", "#7a5a12", "#d5a63a", "#0a2038", "#050b14", "#7a5a12", "#0a2038"],
  },
];
