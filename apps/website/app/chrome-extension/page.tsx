import type { Metadata } from "next";
import { ChromeExtensionPage } from "@/components/chrome/chrome-extension-page";
import { chromeExtensionPagePath, chromeExtensionSeo } from "@/lib/chrome-extension";

export const metadata: Metadata = {
  title: chromeExtensionSeo.title,
  description: chromeExtensionSeo.description,
  keywords: [...chromeExtensionSeo.keywords],
  alternates: { canonical: chromeExtensionPagePath },
  openGraph: {
    title: chromeExtensionSeo.title,
    description: chromeExtensionSeo.description,
    url: chromeExtensionPagePath,
    siteName: "Trace",
    type: "website",
    images: [
      {
        url: "/assets/extension/side-panel.png",
        width: 760,
        height: 1520,
        alt: "Trace for Chrome side panel",
      },
    ],
  },
};

export default function Page() {
  return <ChromeExtensionPage />;
}
