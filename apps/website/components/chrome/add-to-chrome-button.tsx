"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { MagneticButton } from "@/components/magnetic-button";
import { useLenis } from "@/hooks/use-lenis";
import {
  chromeExtensionPageHref,
  chromeExtensionPublished,
  chromeExtensionSectionId,
  chromeWebStoreUrl,
} from "@/lib/chrome-extension";

type AddToChromeButtonProps = {
  /** Label used once the Chrome Web Store listing is set. */
  label?: string;
  variant?: "lilac" | "white" | "ink";
  className?: string;
  /** Logo size in px. */
  logoSize?: number;
  /** Runs before navigating, e.g. to close the mobile menu. */
  onNavigate?: () => void;
  /** Classes for the text, e.g. to show only the logo at some widths (the text stays for screen readers). */
  labelClassName?: string;
};

/**
 * "Add to Chrome" with the Chrome logo.
 *
 * Published (NEXT_PUBLIC_CHROME_WEB_STORE_URL set): opens the Chrome Web Store listing in a new tab.
 * Not published yet: reads "Coming to Chrome" and goes to the extension section on this page,
 * or to /chrome-extension from any other page, so it never points at a listing that doesn't exist.
 */
export function AddToChromeButton({
  label = "Add to Chrome",
  variant = "white",
  className,
  logoSize = 20,
  onNavigate,
  labelClassName,
}: AddToChromeButtonProps) {
  const lenis = useLenis();
  const reduce = useReducedMotion();

  const content = (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
      <Image
        src="/brand/chrome-logo.svg"
        alt=""
        width={logoSize}
        height={logoSize}
        className="shrink-0"
        style={{ width: logoSize, height: logoSize }}
      />
      <span className={labelClassName}>{chromeExtensionPublished ? label : "Coming to Chrome"}</span>
    </span>
  );

  if (chromeExtensionPublished) {
    return (
      <MagneticButton
        href={chromeWebStoreUrl}
        external
        variant={variant}
        className={className}
        onClick={() => onNavigate?.()}
      >
        {content}
        <span className="sr-only"> (opens the Chrome Web Store in a new tab)</span>
      </MagneticButton>
    );
  }

  return (
    <MagneticButton
      href={chromeExtensionPageHref}
      variant={variant}
      className={className}
      onClick={(event) => {
        const target = document.getElementById(chromeExtensionSectionId);
        onNavigate?.();
        if (!target) return; // another page: follow the link to /chrome-extension
        event.preventDefault();
        // Let a closing menu release the scroll lock first.
        window.setTimeout(() => {
          if (lenis) {
            lenis.start();
            lenis.scrollTo(target, { offset: -24 });
          } else {
            const top = target.getBoundingClientRect().top + window.scrollY - 24;
            window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
          }
        }, onNavigate ? 60 : 0);
      }}
    >
      {content}
    </MagneticButton>
  );
}
