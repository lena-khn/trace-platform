/**
 * Trace for Chrome. Every link and claim about the extension comes from here.
 *
 * Only list what the shipped extension does (Phase 1 in C:\trace\extension:
 * Trace sign-in, Gmail connection, monthly total, next 30 days, subscription list).
 * Phase 2 work, such as reviewing new detections, stays off the site until it ships.
 */

/**
 * Chrome Web Store listing, e.g. https://chromewebstore.google.com/detail/trace/<id>.
 * Set NEXT_PUBLIC_CHROME_WEB_STORE_URL once the extension is published. Until then,
 * every "Add to Chrome" button reads "Coming to Chrome" and scrolls to the section,
 * so no button points at a listing that doesn't exist.
 */
export const chromeWebStoreUrl = (process.env.NEXT_PUBLIC_CHROME_WEB_STORE_URL ?? "").trim();
export const chromeExtensionPublished = /^https:\/\/(chromewebstore\.google\.com|chrome\.google\.com)\//.test(
  chromeWebStoreUrl,
);

if (!chromeExtensionPublished && process.env.NODE_ENV !== "production" && typeof window === "undefined") {
  console.warn(
    "[Trace] NEXT_PUBLIC_CHROME_WEB_STORE_URL is not set: Add to Chrome buttons read \"Coming to Chrome\" until the Chrome Web Store listing URL is supplied.",
  );
}

export const chromeExtensionSectionId = "chrome-extension";
export const chromeExtensionFeaturesId = "chrome-extension-features";
/** Dedicated page for the extension (SEO landing page and the fallback for every CTA). */
export const chromeExtensionPagePath = "/chrome-extension";
export const chromeExtensionPageHref = `${chromeExtensionPagePath}#${chromeExtensionSectionId}`;

/** SEO copy for the extension, shared by the homepage and /chrome-extension. */
export const chromeExtensionSeo = {
  title: "Trace for Chrome — Subscription Tracker with Gmail Subscription Detection",
  description:
    "Trace for Chrome is a Chrome subscription tracker: it finds subscriptions in your Gmail and shows monthly spending, upcoming payments, and every recurring payment from your toolbar.",
  keywords: [
    "subscription tracker",
    "Chrome subscription tracker",
    "Chrome extension",
    "Gmail subscription detection",
    "recurring payment tracker",
    "subscription manager",
  ],
} as const;

export const chromeExtension = {
  name: "Trace for Chrome",
  heading: "Your Subscriptions, Right at Your Fingertips.",
  description:
    "Meet Trace for Chrome. Trace finds subscriptions in your Gmail, and the extension keeps your monthly spending, upcoming payments, and every subscription one click away, without switching between apps.",
  /** Shown under the preview: the screens are the real extension with sample data. */
  previewNote: "Real Trace for Chrome screens, shown with example data.",
  features: [
    {
      title: "Automatic subscription detection",
      body: "Trace reads billing emails in the Gmail accounts you connect and finds the subscriptions and recurring payments in them.",
      icon: "scan",
    },
    {
      title: "Monthly spending at a glance",
      body: "See what your subscriptions cost each month, from the toolbar popup or the side panel.",
      icon: "chart",
    },
    {
      title: "Upcoming payments",
      body: "A next-30-days total, and a subscription list sorted by the next charge, with each renewal date.",
      icon: "calendar",
    },
    {
      title: "Gmail integration",
      body: "Connect one or more Gmail accounts with read-only access. Trace can’t send, delete, or change your email.",
      icon: "mail",
    },
    {
      title: "One Trace account",
      body: "Sign in with Google to the same Trace account as the app. Your subscriptions come from the same place, so they stay in sync.",
      icon: "sync",
    },
  ],
} as const;

export type ChromeFeatureIcon = (typeof chromeExtension.features)[number]["icon"];
