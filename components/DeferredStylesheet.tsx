"use client";

import { useLayoutEffect, useRef, useState } from "react";

/**
 * Non-blocking stylesheet download (media=print), flip to all as soon as
 * the file is ready — do not idle-delay (that late style+font apply steals LCP).
 *
 * CRITICAL: once activated, keep media in React state as "all". Leaving a
 * hard-coded media="print" prop lets later re-renders (soft-nav / back)
 * reset the live DOM to print and leave the page unstyled until a full reload.
 *
 * No <script> child — React client renders never execute those (console error).
 * Activation: link onLoad + useLayoutEffect + root beforeInteractive activator.
 */
function activateAllDeferred() {
  try {
    document.querySelectorAll("link[data-deferred-css]").forEach((node) => {
      if (node instanceof HTMLLinkElement) node.media = "all";
    });
  } catch {
    /* ignore */
  }
}

export default function DeferredStylesheet({ href }: { href: string }) {
  const linkRef = useRef<HTMLLinkElement | null>(null);
  const [media, setMedia] = useState<"print" | "all">("print");

  useLayoutEffect(() => {
    const activate = () => {
      setMedia("all");
      const l =
        linkRef.current ||
        document.querySelector(`link[data-deferred-css="${href}"]`);
      if (l instanceof HTMLLinkElement) l.media = "all";
      activateAllDeferred();
    };

    const l =
      linkRef.current ||
      document.querySelector(`link[data-deferred-css="${href}"]`);
    /* Remount / cached: sheet already there — do not stay on print. */
    if (l instanceof HTMLLinkElement && (l.sheet || l.media === "all")) {
      activate();
    } else if (l instanceof HTMLLinkElement) {
      l.addEventListener("load", activate, { once: true });
    }

    const onNav = () => activate();
    window.addEventListener("pageshow", onNav);
    window.addEventListener("popstate", onNav);
    window.addEventListener("tekcroft:nav", onNav);
    return () => {
      window.removeEventListener("pageshow", onNav);
      window.removeEventListener("popstate", onNav);
      window.removeEventListener("tekcroft:nav", onNav);
      if (l instanceof HTMLLinkElement) {
        l.removeEventListener("load", activate);
      }
    };
  }, [href]);

  return (
    <link
      ref={linkRef}
      rel="stylesheet"
      href={href}
      media={media}
      data-deferred-css={href}
      suppressHydrationWarning
      onLoad={() => {
        setMedia("all");
        if (linkRef.current) linkRef.current.media = "all";
        activateAllDeferred();
      }}
    />
  );
}
