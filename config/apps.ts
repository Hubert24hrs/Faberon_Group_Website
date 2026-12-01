// Apps published under the company's own name. Pages, the support and deletion
// pages, the privacy policy and the app-link files read from this list. While it is
// empty, every page still reads correctly at company level and the app-specific
// parts render nothing.

export type PublishedApp = {
  slug: string;
  name: string;
  shortDescription: string;
  ios?: {
    appStoreId?: string;
    bundleId?: string;
    /** Apple Developer Team ID, e.g. "ABCDE12345". */
    teamId?: string;
    storeUrl?: string;
    /**
     * Website paths that should open in the app (universal links), e.g. ["/apps/notes/*"].
     * Leave empty for none. Never use "/*": every link to the website would open the app.
     */
    linkPaths?: string[];
  };
  android?: {
    packageName?: string;
    /** SHA-256 signing certificate fingerprints, colon-separated hex. */
    sha256CertFingerprints?: string[];
    storeUrl?: string;
  };
  supportEmail?: string;
  /** Where deletion lives in the app, e.g. "Settings > Account > Delete account". */
  inAppDeletionPath?: string;
  hasSubscriptions: boolean;
  /** App-specific privacy notes, shown in the privacy policy under the app's name. */
  dataNotes?: string;
};

export const apps: PublishedApp[] = [
  {
    slug: "suskii-errands",
    name: "Suskii Errands",
    shortDescription: "Errands, shopping and deliveries by verified providers near you.",
    android: {
      packageName: "com.suskiierrands.app",
      storeUrl: "https://play.google.com/store/apps/details?id=com.suskiierrands.app",
    },
    // From the app: Settings > Delete account schedules deletion 30 days out.
    inAppDeletionPath: "Settings > Delete account",
    hasSubscriptions: false,
    // Matches the app's privacy manifest and store answers (Suskii_Errands_Mobile/docs/store).
    dataNotes:
      "Suskii Errands connects people who need errands done with verified providers nearby. To run it we process your name, email address, phone number and addresses; your precise location while you post or run an errand, for matching, live tracking and trip sharing; the photos and messages you add to errands and chats; your errand and payment records; and, for providers, a government ID number for identity checks. Crash reports, where enabled, carry no personal details. We don't use your data for advertising or tracking, and we don't sell it. In the app, Settings > Delete account schedules deletion 30 days later, and signing back in before then cancels it. You can also export your data from Settings.",
  },
];

/** The contents of /app-ads.txt. Null serves a 404. */
export const appAdsTxt: string | null = null;
