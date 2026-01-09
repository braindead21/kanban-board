"use client";

// Purpose: Hide the Next.js Dev Toolbar (the floating "N" button) during development.
// Why a script instead of CSS?
// The toolbar is injected outside our React tree and often within a shadow root,
// so CSS overrides are unreliable. We use DOM queries + MutationObserver to
// detect and hide it whenever it appears.

import { useEffect } from "react";

function hideOnce(doc: Document | ShadowRoot) {
  // Try a few robust selectors; Next.js may tweak labels across versions.
  const candidates: (Document | ShadowRoot)[] = [doc];

  // Also search any shadow roots under the document for safety.
  const nodesWithShadow = Array.from(doc.querySelectorAll<HTMLElement>("*"));
  for (const n of nodesWithShadow) {
    // @ts-ignore - not all elements have shadowRoot
    if (n.shadowRoot) candidates.push(n.shadowRoot);
  }

  for (const root of candidates) {
    const byAria = root.querySelector(
      'button[aria-label*="Next.js" i], button[aria-label*="Dev" i]'
    ) as HTMLElement | null;
    if (byAria) {
      // Hide the button container to avoid layout shift
      const host = (byAria.closest("div") as HTMLElement) ?? byAria;
      host.style.display = "none";
      return true;
    }

    // Fallback: look for a fixed circular button with text "N"
    const buttons = Array.from(root.querySelectorAll("button")) as HTMLElement[];
    for (const b of buttons) {
      const txt = (b.textContent || "").trim();
      const styles = window.getComputedStyle(b);
      const isFixed = styles.position === "fixed" && (styles.left === "0px" || styles.left === "8px");
      if (txt === "N" && isFixed) {
        (b.closest("div") as HTMLElement | null)?.style && ((b.closest("div") as HTMLElement).style.display = "none");
        b.style.display = "none";
        return true;
      }
    }
  }
  return false;
}

export function HideNextToolbar() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    // Try immediately
    hideOnce(document);

    // Observe further DOM mutations as the dev toolbar often mounts later
    const obs = new MutationObserver(() => hideOnce(document));
    obs.observe(document.documentElement, { childList: true, subtree: true });
    return () => obs.disconnect();
  }, []);
  return null;
}
