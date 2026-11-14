"use client";

import { SmoothScroll } from "@/components/smooth-scroll";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ChromeExtensionSection } from "@/components/chrome/chrome-extension-section";
import { CtaSection } from "@/components/cta-section";

export function ChromeExtensionPage() {
  return (
    <SmoothScroll>
      <div className="min-h-dvh bg-ink text-white selection:bg-lilac selection:text-ink">
        <Navbar />
        <main className="flex flex-col gap-14 pt-8 md:gap-20 md:pt-12">
          <ChromeExtensionSection headingLevel="h1" />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
