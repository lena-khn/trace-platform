import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";

export const metadata: Metadata = {
  title: "Trace — Subscription Tracker for iOS, Android and Chrome",
  description:
    "See every subscription, catch renewals before they hit, and keep the household on one plan. Trace finds subscriptions in your Gmail, on your phone and in Chrome.",
  keywords: [
    "subscription tracker",
    "Chrome subscription tracker",
    "Gmail subscription detection",
    "recurring payment tracker",
    "subscription manager",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Trace — Subscription Tracker for iOS, Android and Chrome",
    description:
      "One home for all your subscriptions. Trace finds subscriptions in your Gmail and keeps upcoming payments in view, on your phone and in Chrome.",
    url: "/",
    siteName: "Trace",
    type: "website",
  },
};

export default function Page() {
  return <HomePage />;
}
