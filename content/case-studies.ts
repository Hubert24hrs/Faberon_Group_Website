export type CaseStudyDownload = {
  /** Public store page, e.g. the Google Play listing. */
  url: string;
  store: "google-play" | "app-store";
  /** QR code image (in /public) that opens `url`. */
  qr?: string;
};

export type CaseStudyMedia = {
  /** Wide still used as the poster and as the image where video can't play. */
  poster: string;
  posterAlt: string;
  /** Short muted loop; optional. */
  video?: string;
  /** App icon, square. */
  icon?: string;
  /** Phone screenshots, in the order they should appear. */
  screens?: { src: string; alt: string; caption: string }[];
  /** Social share image, 1200x630. */
  ogImage?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  client: string; // Use a description such as "A logistics company" if the name can't be public.
  summary: string;
  service: string;
  link?: string;
  challenge: string;
  solution: string;
  // Verified results only. Leave empty rather than estimating.
  outcomes: string[];
  /** One line for cards and the hero highlight. */
  tagline?: string;
  /** Headline facts, each verifiable from the product itself. */
  facts?: { value: string; label: string }[];
  /** What the product does, as short titled points. */
  features?: { title: string; body: string }[];
  /** What it's built with. */
  stack?: string[];
  media?: CaseStudyMedia;
  download?: CaseStudyDownload;
};

// Every claim below can be checked in the live app, its store listing or its code.
export const caseStudies: CaseStudy[] = [
  {
    slug: "suskii-errands",
    title: "Suskii Errands: a city's errands, one tap away",
    client: "Suskii Errands · our own product",
    service: "Mobile apps · AI · Cloud",
    tagline: "Post an errand, compare offers from verified providers nearby, and watch it get done.",
    summary:
      "We designed, built and launched an on-demand errands marketplace for Nigerian cities. It's one app where customers post anything from grocery runs to queueing at the bank, and verified local providers compete to do it. It's live on Google Play now.",
    link: "https://play.google.com/store/apps/details?id=com.suskiierrands.app",
    challenge:
      "Getting everyday things done in a busy city eats hours: the grocery run, the parcel across town, the queue at the bank. Help exists, but finding someone you can trust, agreeing a fair price and knowing the job is really done usually means phone calls, guesswork and risk. The brief was a marketplace that makes hiring a stranger for an errand feel as safe and simple as ordering a ride, for both sides of the deal.",
    solution:
      "We built Suskii Errands as a single Flutter app with two modes: customers post errands and compare offers, while providers switch to provider mode to find nearby jobs and send offers. An AI assistant, Ask Suskii, turns a rough request into a clear job. Safety runs through the whole flow: ID checks before a provider's first job, a handover PIN that confirms the right person collected and delivered, live trip tracking and one-tap SOS. Behind it sits a Supabase backend with access rules enforced in the database on every table, encryption of sensitive fields and an audit log of staff access, plus Next.js web surfaces and infrastructure kept as code.",
    outcomes: [
      "Live in production on Google Play, published by Faberon Group Technologies Limited.",
      "One app serves both customers and providers, with a mode switch instead of two separate apps.",
      "Over 20 service categories at launch, from errands and shopping to repairs, tutoring and event help.",
      "Users can export their data or delete their account from inside the app.",
    ],
    facts: [
      { value: "20+", label: "Service categories" },
      { value: "2-in-1", label: "Customer and provider modes" },
      { value: "4", label: "Safety layers on every job" },
      { value: "Live", label: "On Google Play" },
    ],
    features: [
      {
        title: "Post an errand in seconds",
        body: "Say what you need, where to pick it up and where it goes. Add a photo or a landmark so the provider finds it first time, or let Ask Suskii write the request for you.",
      },
      {
        title: "Compare offers, not guesses",
        body: "Verified providers nearby send offers. Each one shows the provider's rating, completed jobs and price, so customers can counter or accept the one that suits them.",
      },
      {
        title: "Track and talk",
        body: "Follow the provider on the map, chat in the app and share the trip with someone you trust, from pickup to drop-off.",
      },
      {
        title: "Safety built in",
        body: "ID checks before a provider's first job, a handover PIN at collection and delivery, one-tap SOS on every active job, and trusted contacts who can be told where you are.",
      },
      {
        title: "Earn as a provider",
        body: "The same app becomes a provider's workplace: a feed of requests nearby, offers, active jobs, trust tiers and earnings in one place.",
      },
      {
        title: "Your data, your call",
        body: "Light and dark themes, plus data export and account deletion in Settings. Privacy is part of the product.",
      },
    ],
    stack: [
      "Flutter",
      "Supabase (Postgres, Auth, Storage)",
      "Row-level security",
      "Field-level encryption",
      "Next.js",
      "Google Cloud AI",
      "Firebase Cloud Messaging",
      "Terraform",
    ],
    media: {
      poster: "/work/suskii-errands/hero.webp",
      posterAlt:
        "A smiling delivery rider in a red jacket hands a bag of groceries to a customer at her gate at sunset in Lagos, his motorbike and delivery box beside him.",
      video: "/work/suskii-errands/hero.mp4",
      icon: "/work/suskii-errands/icon.webp",
      ogImage: "/work/suskii-errands/og.jpg",
      screens: [
        {
          src: "/work/suskii-errands/light-1-home.webp",
          alt: "Suskii Errands home screen with Ask Suskii, Suskii Meet and New request buttons above service categories.",
          caption: "Ask for anything",
        },
        {
          src: "/work/suskii-errands/dark-3-offers.webp",
          alt: "A shopping request in dark mode showing its progress from Published to Confirmed, the pickup, destination and price.",
          caption: "Every step visible",
        },
        {
          src: "/work/suskii-errands/light-2-new-request.webp",
          alt: "New request screen listing service categories such as errands, shopping, cleaning, repairs and tutoring.",
          caption: "20+ categories",
        },
        {
          src: "/work/suskii-errands/light-5-chat.webp",
          alt: "In-app chat between a customer and a provider who is on the way.",
          caption: "Chat in the app",
        },
        {
          src: "/work/suskii-errands/dark-6-provider-dashboard.webp",
          alt: "Provider dashboard in dark mode with trust tier, balance, online switch and today's earnings.",
          caption: "Provider mode",
        },
      ],
    },
    download: {
      store: "google-play",
      url: "https://play.google.com/store/apps/details?id=com.suskiierrands.app",
      qr: "/work/suskii-errands/play-qr.svg",
    },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

/** The project the home page and hero highlight lead with. */
export const featuredCaseStudy: CaseStudy | undefined = caseStudies[0];
