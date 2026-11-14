"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarClock,
  ChartColumn,
  Mail,
  RefreshCw,
  ScanSearch,
  type LucideIcon,
} from "lucide-react";
import {
  chromeExtension,
  chromeExtensionFeaturesId,
  chromeExtensionPublished,
  chromeExtensionSectionId,
  type ChromeFeatureIcon,
} from "@/lib/chrome-extension";
import { duration, easeOut, focusRing } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useLenis } from "@/hooks/use-lenis";
import { useReveal } from "@/hooks/use-reveal";
import { SectionLabel } from "@/components/section-label";
import { AddToChromeButton } from "@/components/chrome/add-to-chrome-button";

const featureIcons: Record<ChromeFeatureIcon, LucideIcon> = {
  scan: ScanSearch,
  chart: ChartColumn,
  calendar: CalendarClock,
  mail: Mail,
  sync: RefreshCw,
};

const steps = [
  { title: "Add Trace to Chrome", body: "Pin it to your toolbar for one-click access." },
  { title: "Sign in with Google", body: "Use the same Trace account as the app." },
  { title: "Connect Gmail", body: "Read-only. Add more inboxes whenever you like." },
] as const;

type ChromeExtensionSectionProps = {
  /** h1 on /chrome-extension, h2 on the homepage. */
  headingLevel?: "h1" | "h2";
};

/** Built from the homepage's own parts: ink cards, lilac accents, the lilac gradient card. */
export function ChromeExtensionSection({ headingLevel = "h2" }: ChromeExtensionSectionProps) {
  const introRef = useReveal<HTMLElement>();
  const featuresRef = useReveal<HTMLElement>();
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const Heading = headingLevel;

  const toFeatures = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(chromeExtensionFeaturesId);
    if (!target) return;
    event.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: -24 });
    else target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="flex flex-col gap-14 md:gap-20">
      <section
        ref={introRef}
        id={chromeExtensionSectionId}
        aria-labelledby="chrome-extension-heading"
        className="site-wrap scroll-mt-24"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div className="text-center lg:text-left" data-reveal>
            <SectionLabel>{chromeExtension.name}</SectionLabel>
            <Heading
              id="chrome-extension-heading"
              className="mx-auto mt-6 max-w-[16ch] text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:mx-0 lg:text-display"
            >
              {chromeExtension.heading}
            </Heading>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-fog lg:mx-0">
              {chromeExtension.description}
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <AddToChromeButton
                label="Install Extension"
                variant="lilac"
                className="h-14 px-7 text-[15px]"
                logoSize={22}
              />
              <MotionLink
                href={`#${chromeExtensionFeaturesId}`}
                onClick={toFeatures}
                className="h-14 px-7 text-[15px]"
              >
                Learn More
                <ArrowRight className="size-4" aria-hidden="true" />
              </MotionLink>
            </div>

            {!chromeExtensionPublished ? (
              <p className="mt-4 text-xs text-fog">
                Trace for Chrome is on its way to the Chrome Web Store.
              </p>
            ) : null}

            <ol className="mx-auto mt-8 max-w-md space-y-5 text-left lg:mx-0" aria-label="Get started">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-lilac/20 text-xs font-semibold text-lilac">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block text-[15px] leading-snug font-medium text-white">
                      {step.title}
                    </span>
                    <span className="mt-1 block text-sm text-fog">{step.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div data-reveal>
            <ExtensionPreview />
          </div>
        </div>
      </section>

      <section
        ref={featuresRef}
        id={chromeExtensionFeaturesId}
        aria-labelledby="chrome-features-heading"
        className="site-wrap scroll-mt-24"
      >
        <div className="flex flex-col items-center text-center" data-reveal>
          <SectionLabel>What it does</SectionLabel>
          <h2
            id="chrome-features-heading"
            className="mt-6 max-w-[20ch] text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl"
          >
            Trace, one click away in Chrome.
          </h2>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {chromeExtension.features.map((feature) => {
            const Icon = featureIcons[feature.icon];
            return (
              <li key={feature.title} data-reveal>
                <motion.article
                  whileHover={reduce ? undefined : { y: -8, scale: 1.02 }}
                  transition={{ duration: duration.fast, ease: easeOut }}
                  className="h-full rounded-card bg-ink-card px-6 py-8 sm:px-8"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-lilac/20 text-lilac">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fog">{feature.body}</p>
                </motion.article>
              </li>
            );
          })}
          <li data-reveal>
            <motion.div
              whileHover={reduce ? undefined : { y: -8, scale: 1.02 }}
              transition={{ duration: duration.fast, ease: easeOut }}
              className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-card px-6 py-8 sm:px-8"
            >
              <div className="absolute inset-0 bg-[#816fca]" aria-hidden="true" />
              <Image
                src="/assets/gradient-card.png"
                alt=""
                fill
                sizes="(min-width: 1024px) 360px, 100vw"
                className="object-cover"
              />
              <div className="relative z-10">
                <h3 className="text-xl font-semibold text-white">Stay in control</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  See what renews next before it charges you, without opening another app.
                </p>
              </div>
              <AddToChromeButton variant="white" className="relative z-10 h-12 w-full px-6 text-sm" />
            </motion.div>
          </li>
        </ul>
      </section>
    </div>
  );
}

function MotionLink({
  href,
  onClick,
  className,
  children,
}: {
  href: string;
  onClick: React.MouseEventHandler<HTMLAnchorElement>;
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.a
      href={href}
      onClick={onClick}
      whileHover={reduce ? undefined : { scale: 1.045 }}
      whileTap={reduce ? undefined : { scale: 0.98 }}
      transition={{ duration: duration.fast, ease: easeOut }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-ink-card font-semibold text-white transition-colors duration-300 hover:bg-[#262626]",
        focusRing,
        className,
      )}
    >
      {children}
    </motion.a>
  );
}

/** Real popup and side panel in a browser window, on the lilac card used by the Features section. */
function ExtensionPreview() {
  return (
    <figure>
      <div className="relative overflow-hidden rounded-card px-5 pt-8 sm:px-8 sm:pt-10">
        <div className="absolute inset-0 bg-[#816fca]" aria-hidden="true" />
        <Image
          src="/assets/gradient-card.png"
          alt=""
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover"
        />

        <div className="relative z-10 mx-auto w-full max-w-[32rem]">
          <div className="overflow-hidden rounded-t-[1.25rem] bg-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
            {/* Window bar */}
            <div className="flex items-center gap-3 bg-ink-card px-4 py-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
              </div>
              <div className="h-7 flex-1 rounded-full bg-ink-soft" aria-hidden="true" />
              <span className="grid size-7 place-items-center rounded-full bg-lilac/20">
                <Image src="/assets/logo-mark.png" alt="" width={83} height={56} className="h-3 w-auto" />
              </span>
            </div>

            {/* Page with the side panel docked on the right and the toolbar popup open */}
            <div className="relative flex aspect-[5/4]">
              <div className="flex-1 bg-ink" aria-hidden="true" />
              <div className="w-[46%] overflow-hidden bg-black">
                <Image
                  src="/assets/extension/side-panel.png"
                  alt="Trace for Chrome side panel: monthly subscription spending, the next 30 days total, active subscriptions, connected inboxes, and the subscription list sorted by next charge"
                  width={760}
                  height={1520}
                  sizes="(min-width: 1024px) 240px, 46vw"
                  className="h-auto w-full"
                />
              </div>
              <div className="absolute top-4 right-[44%] w-[50%] max-w-[15rem] overflow-hidden rounded-2xl shadow-[0_24px_48px_-16px_rgba(0,0,0,0.9)]">
                <Image
                  src="/assets/extension/popup.png"
                  alt="Trace for Chrome toolbar popup: monthly subscription spending, active subscriptions, the next 30 days total, and an Open Trace button"
                  width={680}
                  height={640}
                  sizes="(min-width: 640px) 240px, 50vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-4 text-center text-xs text-fog">{chromeExtension.previewNote}</figcaption>
    </figure>
  );
}
